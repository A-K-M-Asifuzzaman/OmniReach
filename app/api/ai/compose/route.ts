import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'
import { rateLimit } from '@/lib/utils/rateLimit'

const SYSTEM = `You are OmniReach AI, a marketing message composer for a SaaS platform.
Generate exactly 3 distinct message variations based on the user's brief.
Format your response as a JSON array with exactly 3 objects: [{"title": "Variation 1", "body": "..."}, ...]
Keep each message concise and appropriate for the channel. Use {{variable}} syntax for personalisation tokens (e.g. {{name}}, {{brand}}).
Never include commentary outside the JSON array.`

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (!rateLimit(`ai:${ip}`, 20, 60_000)) {
    return NextResponse.json({ error: 'Too many requests — try again in a minute' }, { status: 429 })
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'OPENAI_API_KEY not configured' }, { status: 500 })
  }

  try {
    const { prompt, channel, tone } = await req.json() as {
      prompt: string
      channel: string
      tone: string
    }

    if (!prompt?.trim()) {
      return NextResponse.json({ error: 'Prompt required' }, { status: 400 })
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const userMsg = `Channel: ${channel}\nTone: ${tone}\nBrief: ${prompt}`

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      max_tokens: 1024,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: userMsg },
      ],
    })

    const raw = completion.choices[0]?.message?.content ?? ''
    const jsonMatch = raw.match(/\[[\s\S]*\]/)
    if (!jsonMatch) throw new Error('Could not parse AI response')

    const variations = JSON.parse(jsonMatch[0]) as Array<{ title: string; body: string }>
    const tokensUsed = completion.usage
      ? completion.usage.prompt_tokens + completion.usage.completion_tokens
      : 0

    return NextResponse.json({ variations, tokensUsed })
  } catch (err) {
    console.error('AI compose error:', err)
    return NextResponse.json({ error: 'AI generation failed' }, { status: 500 })
  }
}
