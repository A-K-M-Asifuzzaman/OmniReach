import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { collection, addDoc, query, where, getDocs, limit, updateDoc, doc, serverTimestamp } from 'firebase/firestore'

export async function POST(req: NextRequest) {
  const update = await req.json()
  const message = update.message

  if (!message?.text) {
    return NextResponse.json({ ok: true })
  }

  const chatId = String(message.chat.id)
  const text = message.text as string
  const senderName = [message.from?.first_name, message.from?.last_name].filter(Boolean).join(' ')
    || message.from?.username
    || chatId
  const workspaceId = 'ws_1'

  // Find existing open conversation
  const convQ = query(
    collection(db, 'conversations'),
    where('workspaceId', '==', workspaceId),
    where('channel', '==', 'telegram'),
    where('telegramChatId', '==', chatId),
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
    const newConv = await addDoc(collection(db, 'conversations'), {
      workspaceId,
      channel: 'telegram',
      telegramChatId: chatId,
      contactName: senderName,
      contactAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${chatId}`,
      status: 'open',
      lastMessage: text,
      lastMessageAt: serverTimestamp(),
      unreadCount: 1,
      tags: [],
    })
    convId = newConv.id
  }

  await addDoc(collection(db, 'conversations', convId, 'messages'), {
    body: text,
    direction: 'inbound',
    status: 'delivered',
    telegramMessageId: message.message_id,
    createdAt: serverTimestamp(),
  })

  return NextResponse.json({ ok: true })
}
