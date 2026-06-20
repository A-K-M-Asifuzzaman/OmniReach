'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, MessageCircle, Mail, MessageSquare, Brain, TrendingUp,
  ShieldCheck, Lightbulb, Target, Copy, Check, RefreshCw, Zap,
  BarChart3, Users, AlertTriangle, ChevronRight, Loader2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { GradientButton } from '@/components/shared/GradientButton'

/* ── Types ──────────────────────────────────────────────────────── */
type Channel = 'whatsapp' | 'email' | 'sms'
type Tone = 'friendly' | 'professional' | 'urgent' | 'empathetic'
interface Variation { title: string; body: string }

/* ── Constants ──────────────────────────────────────────────────── */
const CHANNELS: Array<{ key: Channel; label: string; Icon: React.ElementType; color: string }> = [
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, color: '#25D366' },
  { key: 'email', label: 'Email', Icon: Mail, color: '#8b5cf6' },
  { key: 'sms', label: 'SMS', Icon: MessageSquare, color: '#f59e0b' },
]

const TONES: Array<{ key: Tone; label: string; emoji: string }> = [
  { key: 'friendly', label: 'Friendly', emoji: '😊' },
  { key: 'professional', label: 'Professional', emoji: '💼' },
  { key: 'urgent', label: 'Urgent', emoji: '⚡' },
  { key: 'empathetic', label: 'Empathetic', emoji: '💙' },
]

const PROMPT_STARTERS = [
  'Re-engage a customer who hasn\'t purchased in 3 months',
  'Announce a flash sale with 30% off all products',
  'Send order confirmation with tracking details',
  'Welcome a new subscriber to our loyalty program',
  'Follow up on an abandoned cart with an incentive',
  'Notify about a support ticket status update',
]

const AI_FEATURES = [
  {
    icon: Sparkles, color: '#8b5cf6', bg: 'bg-purple-500/10',
    title: 'Smart Compose',
    description: 'Generate on-brand messages from a single brief. Supports 3 variations per prompt.',
    stat: '2.4K messages', statLabel: 'composed this month',
    demo: true,
  },
  {
    icon: Brain, color: '#3b82f6', bg: 'bg-blue-500/10',
    title: 'Intent Classifier',
    description: 'Automatically detects customer intent — purchase, support, complaint, inquiry — from inbound messages.',
    stat: '18K messages', statLabel: 'classified this month',
    demo: false,
  },
  {
    icon: TrendingUp, color: '#10b981', bg: 'bg-green-500/10',
    title: 'Sentiment Analysis',
    description: 'Track customer sentiment trends across all channels. Spot unhappy customers before they churn.',
    stat: '94% accuracy', statLabel: 'on sentiment detection',
    demo: false,
  },
  {
    icon: Lightbulb, color: '#f59e0b', bg: 'bg-amber-500/10',
    title: 'Smart Replies',
    description: 'Suggests 3 context-aware reply options for every inbound message. One click to send.',
    stat: '68% adoption', statLabel: 'by agents this week',
    demo: false,
  },
  {
    icon: Target, color: '#d946ef', bg: 'bg-pink-500/10',
    title: 'Lead Scoring',
    description: 'AI scores every contact 0–100 based on behavior, engagement, and purchase signals.',
    stat: '12.8% uplift', statLabel: 'in conversion rate',
    demo: false,
  },
  {
    icon: AlertTriangle, color: '#ef4444', bg: 'bg-red-500/10',
    title: 'Churn Prediction',
    description: 'Flags at-risk customers 14 days before churn. Trigger re-engagement flows automatically.',
    stat: '23 contacts', statLabel: 'flagged this week',
    demo: false,
  },
]

const RECENT_ACTIVITY = [
  { icon: Sparkles, color: '#8b5cf6', action: 'Smart Compose', detail: 'Generated 3 WhatsApp variations for "Summer Flash Sale"', time: '2 min ago' },
  { icon: Brain, color: '#3b82f6', action: 'Intent Classifier', detail: 'Classified 142 inbound messages → 89 purchase, 31 support, 22 other', time: '8 min ago' },
  { icon: AlertTriangle, color: '#ef4444', action: 'Churn Alert', detail: 'Carlos Mendez flagged as high-churn risk (score: 87%)', time: '1 hr ago' },
  { icon: TrendingUp, color: '#10b981', action: 'Sentiment Shift', detail: 'Overall sentiment improved +12% vs last 7 days', time: '3 hr ago' },
  { icon: Target, color: '#d946ef', action: 'Lead Scored', detail: 'James O\'Brien: 72/100 — high purchase intent detected', time: '5 hr ago' },
  { icon: Lightbulb, color: '#f59e0b', action: 'Smart Reply', detail: 'Reply used by Agent Sara for ticket #TKT-391', time: '6 hr ago' },
]

/* ── Copy button ─────────────────────────────────────────────────── */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={copy} className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" title="Copy">
      {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  )
}

/* ── Variation card ──────────────────────────────────────────────── */
function VariationCard({ v, index, channel }: { v: Variation; index: number; channel: Channel }) {
  const ch = CHANNELS.find(c => c.key === channel)!
  const Icon = ch.Icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="rounded-xl border bg-card p-4 space-y-3 card-top-highlight"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: `${ch.color}18` }}>
            <Icon className="h-3.5 w-3.5" style={{ color: ch.color }} />
          </div>
          <span className="text-xs font-semibold">{v.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <CopyButton text={v.body} />
          <button
            onClick={() => toast.success('Added to draft campaign')}
            className="flex h-7 items-center gap-1 rounded-md bg-primary/10 px-2 text-[10px] font-semibold text-primary hover:bg-primary/20 transition-colors"
          >
            <Zap className="h-3 w-3" /> Use
          </button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">{v.body}</p>
    </motion.div>
  )
}

/* ── AI Composer ─────────────────────────────────────────────────── */
function AiComposer() {
  const [channel, setChannel] = useState<Channel>('whatsapp')
  const [tone, setTone] = useState<Tone>('friendly')
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [variations, setVariations] = useState<Variation[] | null>(null)
  const [tokensUsed, setTokensUsed] = useState<number | null>(null)

  const generate = async () => {
    if (!prompt.trim() || loading) return
    setLoading(true)
    setVariations(null)
    try {
      const res = await fetch('/api/ai/compose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, channel, tone }),
      })
      const data = await res.json() as { variations?: Variation[]; error?: string; tokensUsed?: number }
      if (!res.ok || data.error) throw new Error(data.error ?? 'Generation failed')
      setVariations(data.variations ?? [])
      setTokensUsed(data.tokensUsed ?? null)
    } catch (err) {
      toast.error('AI generation failed', {
        description: 'Check that ANTHROPIC_API_KEY is set in .env.local',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border bg-card overflow-hidden card-top-highlight">
      {/* Header */}
      <div className="flex items-center gap-3 border-b bg-gradient-to-r from-purple-500/5 to-pink-500/5 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl brand-gradient shadow-lg">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-sm font-bold">AI Message Composer</h2>
          <p className="text-[11px] text-muted-foreground">Describe your goal — AI generates 3 on-brand variations</p>
        </div>
        {tokensUsed && (
          <div className="ml-auto flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[10px] text-muted-foreground">
            <Zap className="h-3 w-3" /> {tokensUsed.toLocaleString()} tokens
          </div>
        )}
      </div>

      <div className="p-5 space-y-5">
        {/* Channel + tone */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Channel</p>
            <div className="flex gap-2">
              {CHANNELS.map(ch => {
                const Icon = ch.Icon
                return (
                  <button
                    key={ch.key}
                    onClick={() => setChannel(ch.key)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all',
                      channel === ch.key ? 'border-transparent text-white shadow-sm' : 'hover:border-primary/30',
                    )}
                    style={channel === ch.key ? { background: ch.color } : {}}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {ch.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Tone</p>
            <div className="flex flex-wrap gap-1.5">
              {TONES.map(t => (
                <button
                  key={t.key}
                  onClick={() => setTone(t.key)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all',
                    tone === t.key ? 'border-primary bg-primary/10 text-primary' : 'hover:border-primary/30',
                  )}
                >
                  {t.emoji} {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Prompt */}
        <div className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Your brief</p>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') generate() }}
            placeholder="e.g. Write a re-engagement message for a customer who hasn't purchased in 3 months..."
            rows={3}
            className="w-full resize-none rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:border-primary/60 transition-colors placeholder:text-muted-foreground/50 leading-relaxed"
          />
          {/* Starter prompts */}
          <div className="flex flex-wrap gap-1.5">
            {PROMPT_STARTERS.slice(0, 3).map(s => (
              <button
                key={s}
                onClick={() => setPrompt(s)}
                className="rounded-full border border-dashed px-2.5 py-0.5 text-[10px] text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors truncate max-w-[200px]"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-muted-foreground">⌘ + Enter to generate</p>
          <GradientButton onClick={generate} disabled={!prompt.trim() || loading} className="h-9 px-5">
            {loading
              ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating…</>
              : <><Sparkles className="h-4 w-4" /> Generate variations</>
            }
          </GradientButton>
        </div>

        {/* Loading shimmer */}
        {loading && (
          <div className="grid gap-3 sm:grid-cols-3">
            {[0, 1, 2].map(i => (
              <div key={i} className="rounded-xl border bg-muted/30 p-4 space-y-3 animate-pulse">
                <div className="h-3 w-24 rounded-full bg-muted" />
                <div className="space-y-2">
                  <div className="h-2.5 rounded-full bg-muted" />
                  <div className="h-2.5 w-4/5 rounded-full bg-muted" />
                  <div className="h-2.5 w-3/5 rounded-full bg-muted" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {variations && !loading && (
          <div className="grid gap-3 sm:grid-cols-3">
            {variations.map((v, i) => (
              <VariationCard key={i} v={v} index={i} channel={channel} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Page ────────────────────────────────────────────────────────── */
export default function AiPage() {
  const stats = [
    { label: 'Messages Generated', value: '2,419', icon: Sparkles, color: '#8b5cf6', delta: '+18%' },
    { label: 'Intents Classified', value: '18,302', icon: Brain, color: '#3b82f6', delta: '+34%' },
    { label: 'Churn Alerts', value: '23', icon: AlertTriangle, color: '#ef4444', delta: 'this week' },
    { label: 'Tokens Used', value: '1.2M', icon: Zap, color: '#f59e0b', delta: '~$0.18 cost' },
  ]

  return (
    <div className="space-y-8">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-2xl border bg-card p-6 card-top-highlight">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 pointer-events-none" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl brand-gradient shadow-lg">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest brand-gradient-text">AI Layer</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">OmniReach Intelligence</h1>
            <p className="mt-1 text-sm text-muted-foreground max-w-md">
              AI-powered tools that compose messages, classify intent, predict churn, and score leads — all in real time.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border bg-background/50 px-3 py-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold">All AI services operational</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border bg-card p-4 card-top-highlight"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg mb-3" style={{ background: `${s.color}15` }}>
                <Icon className="h-4 w-4" style={{ color: s.color }} />
              </div>
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
              <p className="text-[10px] font-semibold mt-1" style={{ color: s.color }}>{s.delta}</p>
            </motion.div>
          )
        })}
      </div>

      {/* AI Composer — main feature */}
      <AiComposer />

      {/* Feature cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold">AI capabilities</h2>
          <span className="text-xs text-muted-foreground">Powered by GPT-4o mini</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {AI_FEATURES.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group rounded-xl border bg-card p-5 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 card-top-highlight"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', feat.bg)}>
                    <Icon className="h-4.5 w-4.5" style={{ color: feat.color }} />
                  </div>
                  {feat.demo && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">LIVE ABOVE ↑</span>
                  )}
                </div>
                <h3 className="text-sm font-bold mb-1">{feat.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{feat.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold" style={{ color: feat.color }}>{feat.stat}</p>
                    <p className="text-[10px] text-muted-foreground">{feat.statLabel}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Recent AI activity */}
      <div className="rounded-xl border bg-card overflow-hidden card-top-highlight">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="text-sm font-bold">Recent AI activity</h2>
          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
        <div className="divide-y divide-border/40">
          {RECENT_ACTIVITY.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="flex items-start gap-3 px-5 py-3 hover:bg-accent/20 transition-colors">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg mt-0.5" style={{ background: `${item.color}15` }}>
                  <Icon className="h-3.5 w-3.5" style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold">{item.action}</p>
                    <span className="text-[10px] text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
