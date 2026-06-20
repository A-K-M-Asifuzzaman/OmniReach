import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { collection, addDoc, query, where, getDocs, limit, updateDoc, doc, serverTimestamp } from 'firebase/firestore'
import crypto from 'crypto'

/* ── Webhook verification (Meta calls this once when you register) ── */
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams
  const mode = params.get('hub.mode')
  const token = params.get('hub.verify_token')
  const challenge = params.get('hub.challenge')

  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 })
  }
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}

/* ── Inbound message handler ─────────────────────────────────────── */
export async function POST(req: NextRequest) {
  // Verify Meta signature
  const signature = req.headers.get('x-hub-signature-256')
  const rawBody = await req.text()

  if (process.env.FACEBOOK_APP_SECRET && signature) {
    const expected = 'sha256=' + crypto
      .createHmac('sha256', process.env.FACEBOOK_APP_SECRET)
      .update(rawBody)
      .digest('hex')
    if (signature !== expected) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }
  }

  const body = JSON.parse(rawBody)
  const entry = body.entry?.[0]
  const changes = entry?.changes?.[0]
  const value = changes?.value
  const messages = value?.messages as Array<{
    from: string
    id: string
    timestamp: string
    text?: { body: string }
    type: string
  }> | undefined

  if (!messages?.length) {
    return NextResponse.json({ status: 'no_messages' })
  }

  for (const msg of messages) {
    if (msg.type !== 'text' || !msg.text?.body) continue

    const from = msg.from // phone number (digits only)
    const text = msg.text.body
    const workspaceId = 'ws_1'

    // Find existing open conversation for this number
    const convQ = query(
      collection(db, 'conversations'),
      where('workspaceId', '==', workspaceId),
      where('channel', '==', 'whatsapp'),
      where('contactPhone', '==', from),
      where('status', '==', 'open'),
      limit(1),
    )
    const existing = await getDocs(convQ)

    let convId: string
    if (!existing.empty) {
      convId = existing.docs[0].id
      await updateDoc(doc(db, 'conversations', convId), {
        lastMessage: text,
        lastMessageAt: serverTimestamp(),
        unreadCount: (existing.docs[0].data().unreadCount ?? 0) + 1,
      })
    } else {
      // Create new conversation
      const newConv = await addDoc(collection(db, 'conversations'), {
        workspaceId,
        channel: 'whatsapp',
        contactPhone: from,
        contactName: value?.contacts?.[0]?.profile?.name ?? from,
        contactAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${from}`,
        status: 'open',
        lastMessage: text,
        lastMessageAt: serverTimestamp(),
        unreadCount: 1,
        tags: [],
      })
      convId = newConv.id
    }

    // Add message to subcollection
    await addDoc(collection(db, 'conversations', convId, 'messages'), {
      body: text,
      direction: 'inbound',
      status: 'delivered',
      waMessageId: msg.id,
      createdAt: serverTimestamp(),
    })
  }

  return NextResponse.json({ status: 'ok' })
}
