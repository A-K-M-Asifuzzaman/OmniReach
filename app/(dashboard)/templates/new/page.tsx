'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  ArrowLeft, ArrowRight, Check, MessageCircle, Mail, MessageSquare,
  Globe, Camera, Plus, X, Type, Image, Send, Zap, Eye,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GradientButton } from '@/components/shared/GradientButton'

/* ── Types ──────────────────────────────────────────────────────── */
type Channel = 'whatsapp' | 'email' | 'sms' | 'facebook' | 'instagram'
type Category = 'Transactional' | 'Marketing' | 'Promotional' | 'Ecommerce' | 'Support' | 'Onboarding'
type HeaderType = 'none' | 'text' | 'image'
type ButtonType = 'quick_reply' | 'cta'
interface BtnItem { id: string; type: ButtonType; text: string; url?: string }

/* ── Constants ──────────────────────────────────────────────────── */
const CHANNELS: Array<{ key: Channel; label: string; Icon: React.ElementType; color: string; description: string }> = [
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, color: '#25D366', description: 'Business messaging + media' },
  { key: 'email', label: 'Email', Icon: Mail, color: '#8b5cf6', description: 'Rich HTML campaigns' },
  { key: 'sms', label: 'SMS', Icon: MessageSquare, color: '#f59e0b', description: 'Short text messages' },
  { key: 'facebook', label: 'Facebook', Icon: Globe, color: '#1877f2', description: 'Messenger templates' },
  { key: 'instagram', label: 'Instagram', Icon: Camera, color: '#e1306c', description: 'DM templates' },
]

const CATEGORIES: Category[] = ['Transactional', 'Marketing', 'Promotional', 'Ecommerce', 'Support', 'Onboarding']
const LANGUAGES = ['English (en)', 'Arabic (ar)', 'French (fr)', 'Spanish (es)', 'Hindi (hi)', 'Portuguese (pt)']
const COMMON_VARS = ['name', 'brand', 'order_id', 'amount', 'link', 'date', 'product', 'code']
const STEPS = ['Setup', 'Content', 'Review']

/* ── Preview helpers ──────────────────────────────────────────────── */
function renderPreview(text: string) {
  const parts = text.split(/({{[^}]+}})/g)
  return parts.map((part, i) => {
    if (/^{{.*}}$/.test(part)) {
      return (
        <span key={i} className="inline-block rounded bg-emerald-400/20 px-1 text-emerald-300 text-[10px] font-semibold">
          {part.slice(2, -2)}
        </span>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function extractVars(text: string): string[] {
  const matches = text.match(/{{([^}]+)}}/g) ?? []
  return [...new Set(matches.map(m => m.slice(2, -2)))]
}

/* ── Phone preview ──────────────────────────────────────────────── */
function WhatsAppPreview({ header, body, footer, buttons }: {
  header: string; body: string; footer: string; buttons: BtnItem[]
}) {
  return (
    <div className="mx-auto h-[480px] w-56 rounded-[28px] border-[6px] border-foreground/25 bg-[#111b21] shadow-2xl overflow-hidden flex flex-col">
      {/* Status bar */}
      <div className="flex h-6 shrink-0 items-center justify-between bg-[#202c33] px-3">
        <span className="text-[8px] text-white/60">9:41</span>
        <div className="flex gap-0.5">
          {[12, 9, 6].map((h, i) => (
            <div key={i} className="w-1 rounded-sm bg-white/50" style={{ height: h }} />
          ))}
        </div>
      </div>
      {/* Chat header */}
      <div className="flex shrink-0 items-center gap-2 bg-[#202c33] px-2 py-1.5">
        <div className="h-7 w-7 shrink-0 rounded-full brand-gradient" />
        <div>
          <p className="text-[10px] font-bold text-white leading-none">OmniReach</p>
          <p className="text-[8px] text-white/50">Business Account</p>
        </div>
      </div>
      {/* Chat body */}
      <div className="flex-1 overflow-y-auto bg-[#0b141a] p-2 space-y-2" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)', backgroundSize: '20px 20px' }}>
        <div className="max-w-[90%] rounded-lg rounded-tl-none bg-[#202c33] px-2.5 py-2 shadow">
          {header && (
            <p className="text-[10px] font-bold text-white mb-1">{header}</p>
          )}
          <p className="text-[10px] text-white/90 leading-relaxed whitespace-pre-wrap">
            {body ? renderPreview(body) : <span className="text-white/30">Your message will appear here…</span>}
          </p>
          {footer && (
            <p className="text-[9px] text-white/40 mt-1.5">{footer}</p>
          )}
          <p className="text-right text-[8px] text-white/30 mt-1">now ✓✓</p>
        </div>
        {buttons.length > 0 && (
          <div className="max-w-[90%] space-y-1">
            {buttons.map(btn => (
              <div key={btn.id} className="rounded-lg bg-[#202c33] px-2.5 py-1.5 text-center">
                <p className="text-[10px] font-semibold text-[#53bdeb]">{btn.text || 'Button'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Input */}
      <div className="flex shrink-0 items-center gap-1.5 bg-[#202c33] p-2">
        <div className="flex h-7 flex-1 items-center rounded-full bg-[#2a3942] px-2.5">
          <span className="text-[9px] text-white/30">Type a message</span>
        </div>
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full brand-gradient">
          <Send className="h-3 w-3 text-white" />
        </div>
      </div>
    </div>
  )
}

function EmailPreview({ header, body, footer }: { header: string; body: string; footer: string }) {
  return (
    <div className="mx-auto w-64 rounded-2xl border bg-card shadow-2xl overflow-hidden">
      <div className="flex items-center gap-1.5 border-b bg-muted/30 px-3 py-2">
        {['#ef4444', '#f59e0b', '#22c55e'].map((c, i) => (
          <div key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
        ))}
      </div>
      <div className="p-4 space-y-3 text-[10px]">
        <div className="space-y-1 border-b pb-3">
          <div className="flex gap-2 text-muted-foreground"><span className="font-semibold w-8">To:</span><span>{'{{name}}'}</span></div>
          <div className="flex gap-2 text-muted-foreground"><span className="font-semibold w-8">From:</span><span>noreply@omnireach.io</span></div>
          <div className="flex gap-2 text-muted-foreground"><span className="font-semibold w-8">Sub:</span><span className="font-semibold text-foreground truncate">{header || 'Subject line…'}</span></div>
        </div>
        <div className="min-h-24 leading-relaxed whitespace-pre-wrap">
          {body ? renderPreview(body) : <span className="text-muted-foreground">Email body will appear here…</span>}
        </div>
        {footer && <p className="border-t pt-2 text-muted-foreground">{footer}</p>}
      </div>
    </div>
  )
}

function SmsPreview({ body }: { body: string }) {
  return (
    <div className="mx-auto h-80 w-56 rounded-[28px] border-[6px] border-foreground/25 bg-background shadow-2xl overflow-hidden flex flex-col">
      <div className="flex h-6 shrink-0 items-center justify-between bg-muted/50 px-3">
        <span className="text-[8px] text-muted-foreground">9:41</span>
        <span className="text-[8px] text-muted-foreground">OmniReach</span>
      </div>
      <div className="flex-1 p-3 space-y-2">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3 py-2">
          <p className="text-[10px] leading-relaxed whitespace-pre-wrap">
            {body ? renderPreview(body) : <span className="text-muted-foreground">SMS message here…</span>}
          </p>
        </div>
        <p className="text-[8px] text-muted-foreground">Delivered</p>
      </div>
    </div>
  )
}

/* ── Step 1 — Setup ──────────────────────────────────────────────── */
function StepSetup({ data, onChange }: {
  data: { name: string; channel: Channel; category: Category; language: string }
  onChange: (patch: Partial<typeof data>) => void
}) {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <Label className="text-xs font-semibold">Template name *</Label>
        <Input
          value={data.name}
          onChange={e => onChange({ name: e.target.value })}
          placeholder="e.g. Order Confirmation"
          className="mt-1.5 h-9 text-sm"
        />
      </div>

      <div>
        <Label className="text-xs font-semibold">Channel *</Label>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map(ch => {
            const Icon = ch.Icon
            const active = data.channel === ch.key
            return (
              <button
                key={ch.key}
                onClick={() => onChange({ channel: ch.key })}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all',
                  active ? 'border-primary bg-primary/5 shadow-sm' : 'hover:border-primary/30 hover:bg-accent/30',
                )}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${ch.color}18` }}>
                  <Icon className="h-4 w-4" style={{ color: ch.color }} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold">{ch.label}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{ch.description}</p>
                </div>
                {active && <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-primary" />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-semibold">Category *</Label>
          <select
            value={data.category}
            onChange={e => onChange({ category: e.target.value as Category })}
            className="mt-1.5 flex h-9 w-full rounded-md border bg-background px-2.5 py-1 text-sm outline-none focus:border-primary/60 transition-colors"
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <Label className="text-xs font-semibold">Language *</Label>
          <select
            value={data.language}
            onChange={e => onChange({ language: e.target.value })}
            className="mt-1.5 flex h-9 w-full rounded-md border bg-background px-2.5 py-1 text-sm outline-none focus:border-primary/60 transition-colors"
          >
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>
    </div>
  )
}

/* ── Step 2 — Content ────────────────────────────────────────────── */
function StepContent({ data, channel, onChange }: {
  data: { header: string; headerType: HeaderType; body: string; footer: string; buttons: BtnItem[] }
  channel: Channel
  onChange: (patch: Partial<typeof data>) => void
}) {
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  const insertVar = (varName: string) => {
    const ta = bodyRef.current
    if (!ta) return
    const start = ta.selectionStart
    const end = ta.selectionEnd
    const insert = `{{${varName}}}`
    const newBody = data.body.slice(0, start) + insert + data.body.slice(end)
    onChange({ body: newBody })
    setTimeout(() => {
      ta.setSelectionRange(start + insert.length, start + insert.length)
      ta.focus()
    }, 0)
  }

  const addButton = () => {
    if (data.buttons.length >= 3) return
    onChange({ buttons: [...data.buttons, { id: `btn_${Date.now()}`, type: 'quick_reply', text: '' }] })
  }

  const updateBtn = (id: string, patch: Partial<BtnItem>) => {
    onChange({ buttons: data.buttons.map(b => b.id === id ? { ...b, ...patch } : b) })
  }

  const removeBtn = (id: string) => {
    onChange({ buttons: data.buttons.filter(b => b.id !== id) })
  }

  const vars = extractVars(data.body)

  return (
    <div className="flex gap-6">
      {/* Editor */}
      <div className="flex-1 min-w-0 space-y-5">
        {/* Header */}
        {channel !== 'sms' && (
          <div>
            <Label className="text-xs font-semibold">Header <span className="text-muted-foreground font-normal">(optional)</span></Label>
            <div className="mt-2 flex gap-2">
              {(['none', 'text', 'image'] as HeaderType[]).map(t => (
                <button
                  key={t}
                  onClick={() => onChange({ headerType: t })}
                  className={cn('flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium capitalize transition-colors', data.headerType === t ? 'border-primary bg-primary/5 text-primary' : 'hover:bg-accent hover:border-primary/30')}
                >
                  {t === 'none' && <X className="h-3 w-3" />}
                  {t === 'text' && <Type className="h-3 w-3" />}
                  {t === 'image' && <Image className="h-3 w-3" />}
                  {t}
                </button>
              ))}
            </div>
            {data.headerType === 'text' && (
              <Input
                value={data.header}
                onChange={e => onChange({ header: e.target.value })}
                placeholder="Header text…"
                className="mt-2 h-8 text-xs"
                maxLength={60}
              />
            )}
            {data.headerType === 'image' && (
              <div className="mt-2 flex h-16 items-center justify-center rounded-lg border-2 border-dashed text-xs text-muted-foreground hover:bg-accent/20 cursor-pointer transition-colors">
                <Image className="mr-2 h-4 w-4" /> Click to upload image
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <Label className="text-xs font-semibold">Message body *</Label>
            <span className="text-[10px] text-muted-foreground">{data.body.length}/1024</span>
          </div>
          <textarea
            ref={bodyRef}
            value={data.body}
            onChange={e => onChange({ body: e.target.value })}
            placeholder="Hi {{name}}, your order #{{order_id}} has been confirmed! 🎉"
            rows={6}
            maxLength={1024}
            className="w-full resize-none rounded-xl border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary/60 transition-colors placeholder:text-muted-foreground/60 leading-relaxed"
          />
          {/* Quick-insert variables */}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="text-[10px] text-muted-foreground self-center">Insert:</span>
            {COMMON_VARS.map(v => (
              <button
                key={v}
                onClick={() => insertVar(v)}
                className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                {`{{${v}}}`}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        {channel !== 'sms' && (
          <div>
            <Label className="text-xs font-semibold">Footer <span className="text-muted-foreground font-normal">(optional)</span></Label>
            <Input
              value={data.footer}
              onChange={e => onChange({ footer: e.target.value })}
              placeholder="Unsubscribe · Privacy Policy"
              className="mt-1.5 h-8 text-xs"
              maxLength={60}
            />
          </div>
        )}

        {/* Buttons (WhatsApp only) */}
        {channel === 'whatsapp' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-xs font-semibold">Buttons <span className="text-muted-foreground font-normal">(up to 3)</span></Label>
              {data.buttons.length < 3 && (
                <button onClick={addButton} className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Plus className="h-3 w-3" /> Add button
                </button>
              )}
            </div>
            <div className="space-y-2">
              {data.buttons.map(btn => (
                <div key={btn.id} className="flex items-center gap-2">
                  <select
                    value={btn.type}
                    onChange={e => updateBtn(btn.id, { type: e.target.value as ButtonType })}
                    className="h-8 rounded-lg border bg-background px-2 text-xs outline-none focus:border-primary/60"
                  >
                    <option value="quick_reply">Quick Reply</option>
                    <option value="cta">Call to Action</option>
                  </select>
                  <Input
                    value={btn.text}
                    onChange={e => updateBtn(btn.id, { text: e.target.value })}
                    placeholder="Button text…"
                    className="flex-1 h-8 text-xs"
                    maxLength={25}
                  />
                  {btn.type === 'cta' && (
                    <Input
                      value={btn.url ?? ''}
                      onChange={e => updateBtn(btn.id, { url: e.target.value })}
                      placeholder="https://…"
                      className="flex-1 h-8 text-xs"
                    />
                  )}
                  <button onClick={() => removeBtn(btn.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detected variables */}
        {vars.length > 0 && (
          <div className="rounded-xl border bg-muted/20 p-3">
            <p className="text-xs font-semibold mb-2">Detected variables</p>
            <div className="flex flex-wrap gap-1.5">
              {vars.map(v => (
                <span key={v} className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">
                  {`{{${v}}}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview panel */}
      <div className="hidden lg:flex w-68 shrink-0 flex-col items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Eye className="h-3.5 w-3.5" /> Live preview
        </div>
        {channel === 'whatsapp' || channel === 'facebook' || channel === 'instagram'
          ? <WhatsAppPreview header={data.header} body={data.body} footer={data.footer} buttons={data.buttons} />
          : channel === 'email'
            ? <EmailPreview header={data.header} body={data.body} footer={data.footer} />
            : <SmsPreview body={data.body} />
        }
      </div>
    </div>
  )
}

/* ── Step 3 — Review ─────────────────────────────────────────────── */
function StepReview({ setup, content, channel, onSubmit, saving }: {
  setup: { name: string; category: string; language: string }
  content: { header: string; body: string; footer: string; buttons: BtnItem[] }
  channel: Channel
  onSubmit: () => void
  saving: boolean
}) {
  const ch = CHANNELS.find(c => c.key === channel)!
  const Icon = ch.Icon
  const vars = extractVars(content.body)
  const isWhatsApp = channel === 'whatsapp'

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div className="rounded-xl border bg-card p-5 space-y-4">
        <h3 className="text-sm font-bold">Template summary</h3>
        {[
          { label: 'Name', value: setup.name },
          { label: 'Channel', value: ch.label },
          { label: 'Category', value: setup.category },
          { label: 'Language', value: setup.language },
          { label: 'Variables', value: vars.length ? vars.map(v => `{{${v}}}`).join(', ') : 'None' },
          { label: 'Buttons', value: content.buttons.length ? content.buttons.map(b => b.text || 'Untitled').join(', ') : 'None' },
        ].map(row => (
          <div key={row.label} className="flex gap-4">
            <span className="text-xs text-muted-foreground w-20 shrink-0">{row.label}</span>
            <span className="text-xs font-medium flex-1">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-5 space-y-2">
        <h3 className="text-sm font-bold">Message preview</h3>
        {content.header && <p className="text-xs font-bold">{content.header}</p>}
        <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">{content.body || '(No body)'}</p>
        {content.footer && <p className="text-xs text-muted-foreground border-t pt-2">{content.footer}</p>}
        {content.buttons.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t">
            {content.buttons.map(b => (
              <span key={b.id} className="rounded-lg border px-2.5 py-1 text-xs font-medium text-primary">{b.text || 'Button'}</span>
            ))}
          </div>
        )}
      </div>

      {isWhatsApp && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <p className="text-xs font-semibold text-amber-500 mb-1">WhatsApp approval required</p>
          <p className="text-[11px] text-muted-foreground">This template will be submitted to WhatsApp for review. Approval typically takes 1–2 business days.</p>
        </div>
      )}

      <GradientButton onClick={onSubmit} disabled={saving} className="w-full h-10">
        {saving ? 'Submitting…' : isWhatsApp ? 'Submit for approval' : 'Save & activate template'}
      </GradientButton>
    </div>
  )
}

/* ── Main page ───────────────────────────────────────────────────── */
export default function NewTemplatePage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)

  const [setup, setSetup] = useState({ name: '', channel: 'whatsapp' as Channel, category: 'Transactional' as Category, language: 'English (en)' })
  const [content, setContent] = useState({ header: '', headerType: 'none' as HeaderType, body: '', footer: '', buttons: [] as BtnItem[] })

  const canNext = () => {
    if (step === 0) return setup.name.trim().length > 0
    if (step === 1) return content.body.trim().length > 0
    return true
  }

  const handleSubmit = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success('Template saved!', {
      description: setup.channel === 'whatsapp' ? `"${setup.name}" submitted for WhatsApp approval.` : `"${setup.name}" is now active.`,
    })
    router.push('/templates')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/templates" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold">New Template</h1>
          <p className="text-xs text-muted-foreground">{setup.name || 'Untitled template'}</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-0 max-w-md">
        {STEPS.map((label, i) => {
          const done = i < step
          const active = i === step
          return (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => i < step && setStep(i)}>
                <div className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold border-2 transition-all',
                  done ? 'border-primary bg-primary text-primary-foreground' : active ? 'border-primary text-primary' : 'border-border text-muted-foreground',
                )}>
                  {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </div>
                <span className={cn('text-xs font-semibold hidden sm:block', active ? 'text-foreground' : 'text-muted-foreground')}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && <div className="mx-3 h-px flex-1 bg-border" />}
            </div>
          )
        })}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {step === 0 && (
            <StepSetup data={setup} onChange={patch => setSetup(prev => ({ ...prev, ...patch }))} />
          )}
          {step === 1 && (
            <StepContent
              data={content}
              channel={setup.channel}
              onChange={patch => setContent(prev => ({ ...prev, ...patch }))}
            />
          )}
          {step === 2 && (
            <StepReview
              setup={setup}
              content={content}
              channel={setup.channel}
              onSubmit={handleSubmit}
              saving={saving}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Nav */}
      {step < 2 && (
        <div className="flex items-center justify-between pt-2 border-t">
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="flex h-9 items-center gap-1.5 rounded-lg border px-4 text-sm font-medium hover:bg-accent transition-colors disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <button
            onClick={() => setStep(s => s + 1)}
            disabled={!canNext()}
            className={cn(
              'flex h-9 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-all',
              canNext() ? 'brand-gradient text-white shadow-md hover:opacity-90' : 'border bg-muted text-muted-foreground opacity-50 cursor-not-allowed',
            )}
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
