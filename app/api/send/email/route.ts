import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { rateLimit } from '@/lib/utils/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (!rateLimit(`email:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  }

  const { to, subject, html, text, from } = await req.json() as {
    to: string
    subject: string
    html?: string
    text?: string
    from?: string
  }

  if (!to || !subject || (!html && !text)) {
    return NextResponse.json({ error: 'to, subject, and html or text are required' }, { status: 400 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await resend.emails.send({
    from: from ?? 'OmniReach <onboarding@resend.dev>',
    to,
    subject,
    ...(html ? { html } : { text: text! }),
  })

  if (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ messageId: data?.id })
}
