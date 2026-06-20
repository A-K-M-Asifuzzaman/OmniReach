'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  ArrowLeft, ArrowRight, Check, Loader2,
  MessageCircle, Mail, MessageSquare, Globe, Camera, Send,
  Megaphone, Repeat2, Zap, Clock, CalendarDays,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GradientButton } from '@/components/shared/GradientButton'
import { mockTemplates } from '@/lib/mock/templates'
import { mockSegments } from '@/lib/mock/contacts'

const STEPS = ['Details', 'Channel', 'Audience', 'Message', 'Schedule']

const CHANNEL_OPTIONS = [
  { id: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, color: '#25D366', desc: 'Highest open rates' },
  { id: 'email', label: 'Email', Icon: Mail, color: '#8b5cf6', desc: 'Best for newsletters' },
  { id: 'sms', label: 'Bulk SMS', Icon: MessageSquare, color: '#f59e0b', desc: 'Instant delivery' },
  { id: 'facebook', label: 'Facebook', Icon: Globe, color: '#1877f2', desc: 'Social engagement' },
  { id: 'instagram', label: 'Instagram', Icon: Camera, color: '#e1306c', desc: 'Visual campaigns' },
  { id: 'telegram', label: 'Telegram', Icon: Send, color: '#0088cc', desc: 'Community reach' },
]

const CAMPAIGN_TYPES = [
  { id: 'broadcast', label: 'Broadcast', Icon: Megaphone, desc: 'Send once to a segment' },
  { id: 'drip', label: 'Drip', Icon: Repeat2, desc: 'Automated message series' },
  { id: 'triggered', label: 'Triggered', Icon: Zap, desc: 'Event-based messages' },
]

const AUDIENCE_OPTIONS = [
  { id: 'all', label: 'All Contacts', count: 12840 },
  ...mockSegments.map(s => ({ id: s.id, label: s.name, count: s.contactCount })),
]

const slide = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

interface WizardState {
  name: string
  type: string
  channel: string
  audienceId: string
  templateId: string
  message: string
  scheduleType: 'now' | 'later'
  scheduleDate: string
  scheduleTime: string
}

export default function NewCampaignPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [launching, setLaunching] = useState(false)
  const [state, setState] = useState<WizardState>({
    name: '',
    type: 'broadcast',
    channel: '',
    audienceId: 'all',
    templateId: '',
    message: '',
    scheduleType: 'now',
    scheduleDate: '',
    scheduleTime: '',
  })

  const set = (k: keyof WizardState, v: string) => setState(prev => ({ ...prev, [k]: v }))

  const canNext = () => {
    if (step === 0) return state.name.trim().length >= 3
    if (step === 1) return !!state.channel
    if (step === 2) return !!state.audienceId
    if (step === 3) return !!(state.templateId || state.message.trim())
    return true
  }

  const next = () => { if (canNext()) setStep(s => Math.min(s + 1, STEPS.length - 1)) }
  const back = () => setStep(s => Math.max(s - 1, 0))

  const launch = async () => {
    setLaunching(true)
    await new Promise(r => setTimeout(r, 1500))
    toast.success('Campaign launched! 🚀', { description: `"${state.name}" is now ${state.scheduleType === 'now' ? 'running' : 'scheduled'}.` })
    router.push('/campaigns')
  }

  const channelTemplates = state.channel
    ? mockTemplates.filter(t => t.channel === state.channel)
    : []

  const selectedAudience = AUDIENCE_OPTIONS.find(a => a.id === state.audienceId)
  const selectedTemplate = mockTemplates.find(t => t.id === state.templateId)
  const selectedChannel = CHANNEL_OPTIONS.find(c => c.id === state.channel)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/campaigns" className="flex h-8 w-8 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">New Campaign</h1>
          <p className="text-xs text-muted-foreground">Step {step + 1} of {STEPS.length}</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-0 overflow-x-auto scrollbar-thin pb-1">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center shrink-0">
            <button
              onClick={() => i < step && setStep(i)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-all',
                i === step ? 'text-primary bg-primary/8' :
                i < step ? 'text-green-500 cursor-pointer hover:bg-green-500/8' :
                'text-muted-foreground cursor-default',
              )}
            >
              <div className={cn(
                'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                i < step ? 'brand-gradient text-white' :
                i === step ? 'border-2 border-primary text-primary' :
                'border border-border text-muted-foreground',
              )}>
                {i < step ? <Check className="h-2.5 w-2.5" /> : i + 1}
              </div>
              {label}
            </button>
            {i < STEPS.length - 1 && (
              <div className={cn('w-6 h-px mx-1 shrink-0 transition-colors', i < step ? 'bg-green-400' : 'bg-border')} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="rounded-xl border bg-card overflow-hidden card-top-highlight">
        <AnimatePresence mode="wait">
          {/* Step 0 — Details */}
          {step === 0 && (
            <motion.div key="s0" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold">Campaign details</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Give your campaign a name and choose its type.</p>
              </div>
              <div className="space-y-1.5">
                <Label>Campaign name *</Label>
                <Input
                  placeholder="e.g. Summer Sale 2024 Blast"
                  value={state.name}
                  onChange={e => set('name', e.target.value)}
                  autoFocus
                />
                <p className="text-[10px] text-muted-foreground">{state.name.length}/80 characters</p>
              </div>
              <div className="space-y-2">
                <Label>Campaign type</Label>
                <div className="grid grid-cols-3 gap-3">
                  {CAMPAIGN_TYPES.map(t => {
                    const Icon = t.Icon
                    const active = state.type === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => set('type', t.id)}
                        className={cn(
                          'flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all',
                          active ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent/30',
                        )}
                      >
                        <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', active ? 'brand-gradient' : 'bg-muted')}>
                          <Icon className={cn('h-4.5 w-4.5', active ? 'text-white' : 'text-muted-foreground')} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold">{t.label}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{t.desc}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 1 — Channel */}
          {step === 1 && (
            <motion.div key="s1" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold">Choose channel</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Select the channel to send this campaign through.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CHANNEL_OPTIONS.map(ch => {
                  const Icon = ch.Icon
                  const active = state.channel === ch.id
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => { set('channel', ch.id); set('templateId', '') }}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all',
                        active ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent/20',
                      )}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: `${ch.color}18` }}>
                        <Icon className="h-5 w-5" style={{ color: ch.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">{ch.label}</p>
                        <p className="text-[10px] text-muted-foreground">{ch.desc}</p>
                      </div>
                      {active && (
                        <div className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Step 2 — Audience */}
          {step === 2 && (
            <motion.div key="s2" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold">Select audience</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Choose who will receive this campaign.</p>
              </div>
              <div className="space-y-2">
                {AUDIENCE_OPTIONS.map(a => {
                  const active = state.audienceId === a.id
                  return (
                    <label key={a.id} className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-all',
                      active ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent/20',
                    )}>
                      <input type="radio" name="audience" value={a.id} checked={active} onChange={() => set('audienceId', a.id)} className="sr-only" />
                      <div className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors', active ? 'border-primary bg-primary' : 'border-border')}>
                        {active && <Check className="h-2.5 w-2.5 text-primary-foreground" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{a.label}</p>
                        <p className="text-[10px] text-muted-foreground">{a.count.toLocaleString()} contacts</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Step 3 — Message */}
          {step === 3 && (
            <motion.div key="s3" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold">Compose message</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Pick an approved template or write a custom message.</p>
              </div>
              {channelTemplates.length > 0 && (
                <div className="space-y-2">
                  <Label>Templates for {selectedChannel?.label}</Label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {channelTemplates.map(t => {
                      const active = state.templateId === t.id
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => { set('templateId', active ? '' : t.id); set('message', '') }}
                          className={cn(
                            'rounded-xl border p-3.5 text-left transition-all',
                            active ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent/20',
                          )}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <p className="text-xs font-bold">{t.name}</p>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="rounded px-1.5 py-0.5 text-[9px] font-medium bg-muted text-muted-foreground">{t.category}</span>
                              {active && <Check className="h-3.5 w-3.5 text-primary" />}
                            </div>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">{t.body}</p>
                        </button>
                      )
                    })}
                  </div>
                  <div className="flex items-center gap-3 py-1">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs text-muted-foreground">or write custom</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                </div>
              )}
              <div className="space-y-1.5">
                <Label>Custom message {!channelTemplates.length && '*'}</Label>
                <textarea
                  value={state.message}
                  onChange={e => { set('message', e.target.value); set('templateId', '') }}
                  placeholder="Hi {{name}}, we have an exclusive offer for you..."
                  rows={4}
                  className="w-full resize-none rounded-lg border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/60 transition-colors"
                />
                <p className="text-[10px] text-muted-foreground">Use {'{{name}}'}, {'{{brand}}'} etc. for personalization variables.</p>
              </div>
            </motion.div>
          )}

          {/* Step 4 — Schedule + Review */}
          {step === 4 && (
            <motion.div key="s4" variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold">Schedule & review</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Choose when to send, then review and launch.</p>
              </div>

              {/* Schedule */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'now', label: 'Send now', Icon: Zap, desc: 'Start immediately' },
                  { id: 'later', label: 'Schedule', Icon: CalendarDays, desc: 'Pick date & time' },
                ].map(opt => {
                  const Icon = opt.Icon
                  const active = state.scheduleType === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => set('scheduleType', opt.id as 'now' | 'later')}
                      className={cn(
                        'flex flex-col items-start gap-2 rounded-xl border p-4 transition-all',
                        active ? 'border-primary bg-primary/5' : 'hover:border-primary/40 hover:bg-accent/20',
                      )}
                    >
                      <Icon className={cn('h-5 w-5', active ? 'text-primary' : 'text-muted-foreground')} />
                      <div>
                        <p className="text-sm font-semibold">{opt.label}</p>
                        <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {state.scheduleType === 'later' && (
                <div className="flex gap-3">
                  <div className="flex-1 space-y-1.5">
                    <Label>Date</Label>
                    <Input type="date" value={state.scheduleDate} onChange={e => set('scheduleDate', e.target.value)} />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <Label>Time</Label>
                    <Input type="time" value={state.scheduleTime} onChange={e => set('scheduleTime', e.target.value)} />
                  </div>
                </div>
              )}

              {/* Review summary */}
              <div className="rounded-xl border bg-muted/20 p-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Review summary</p>
                {[
                  { label: 'Campaign name', value: state.name },
                  { label: 'Type', value: CAMPAIGN_TYPES.find(t => t.id === state.type)?.label ?? '—' },
                  { label: 'Channel', value: CHANNEL_OPTIONS.find(c => c.id === state.channel)?.label ?? '—' },
                  { label: 'Audience', value: `${selectedAudience?.label} (${selectedAudience?.count.toLocaleString()} contacts)` },
                  { label: 'Message', value: selectedTemplate ? `Template: ${selectedTemplate.name}` : state.message ? 'Custom message' : '—' },
                  { label: 'Send at', value: state.scheduleType === 'now' ? 'Immediately after launch' : `${state.scheduleDate} at ${state.scheduleTime}` },
                ].map(row => (
                  <div key={row.label} className="flex items-start justify-between gap-4 text-xs">
                    <span className="text-muted-foreground shrink-0">{row.label}</span>
                    <span className="font-medium text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between border-t bg-muted/10 px-6 py-4">
          <button
            onClick={back}
            disabled={step === 0}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <GradientButton onClick={next} disabled={!canNext()} className="h-8 px-4 text-xs">
              Next <ArrowRight className="h-3.5 w-3.5" />
            </GradientButton>
          ) : (
            <GradientButton onClick={launch} disabled={launching} className="h-8 px-5 text-xs">
              {launching && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {launching ? 'Launching…' : state.scheduleType === 'now' ? '🚀 Launch Campaign' : '📅 Schedule Campaign'}
            </GradientButton>
          )}
        </div>
      </div>
    </div>
  )
}
