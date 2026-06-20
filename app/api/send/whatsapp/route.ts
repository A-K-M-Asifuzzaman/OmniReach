import { NextRequest, NextResponse } from 'next/server'
import { rateLimit } from '@/lib/utils/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (!rateLimit(`wa:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const { to, text } = await req.json() as { to: string; text: string }

  if (!to || !text) {
    return NextResponse.json({ error: 'to and text are required' }, { status: 400 })
  }

  const phone = to.replace(/\D/g, '') // strip non-digits

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: phone,
        type: 'text',
        text: { preview_url: false, body: text },
      }),
    }
  )

  const data = await res.json()
  if (!res.ok) {
    console.error('WhatsApp send error:', data)
    return NextResponse.json({ error: data.error?.message ?? 'Send failed' }, { status: res.status })
  }

  return NextResponse.json({ messageId: data.messages?.[0]?.id })
}
