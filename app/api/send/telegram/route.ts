import { NextRequest, NextResponse } from 'next/server'
import { rateLimit } from '@/lib/utils/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (!rateLimit(`tg:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  if (!process.env.TELEGRAM_BOT_TOKEN) {
    return NextResponse.json({ error: 'TELEGRAM_BOT_TOKEN not configured' }, { status: 500 })
  }

  const { chatId, text } = await req.json() as { chatId: string | number; text: string }

  if (!chatId || !text) {
    return NextResponse.json({ error: 'chatId and text are required' }, { status: 400 })
  }

  const res = await fetch(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    }
  )

  const data = await res.json()
  if (!data.ok) {
    console.error('Telegram send error:', data)
    return NextResponse.json({ error: data.description ?? 'Send failed' }, { status: 400 })
  }

  return NextResponse.json({ messageId: data.result?.message_id })
}
