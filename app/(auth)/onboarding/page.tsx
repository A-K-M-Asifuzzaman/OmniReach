'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check, ChevronRight, Loader2, MessageCircle, Mail, MessageSquare,
  Globe, Send, Camera, Phone, Plus, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GradientButton } from '@/components/shared/GradientButton'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

const workspaceSchema = z.object({
  name: z.string().min(2, 'At least 2 characters'),
  industry: z.string().min(1, 'Select an industry'),
  size: z.string().min(1, 'Select team size'),
})
type WsForm = z.infer<typeof workspaceSchema>

const channels = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: '#25D366', popular: true },
  { id: 'email', label: 'Email Marketing', icon: Mail, color: '#8b5cf6', popular: true },
  { id: 'sms', label: 'Bulk SMS', icon: MessageSquare, color: '#f59e0b', popular: false },
  { id: 'facebook', label: 'Facebook', icon: Globe, color: '#1877f2', popular: false },
  { id: 'instagram', label: 'Instagram', icon: Camera, color: '#e1306c', popular: true },
  { id: 'telegram', label: 'Telegram', icon: Send, color: '#0088cc', popular: false },
  { id: 'webchat', label: 'Website Chat', icon: Globe, color: '#10b981', popular: false },
  { id: 'pbx', label: 'Cloud PBX', icon: Phone, color: '#6366f1', popular: false },
]

const industries = ['E-commerce', 'Healthcare', 'Education', 'Finance', 'Real Estate', 'Hospitality', 'Retail', 'Technology', 'Other']
const teamSizes = ['Just me', '2–10', '11–50', '51–200', '200+']
const STEPS = ['Workspace', 'Channels', 'Team']

const slideVariants = {
  enter: { opacity: 0, x: 32 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -32 },
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [selectedChannels, setSelectedChannels] = useState(['whatsapp', 'email'])
  const [emails, setEmails] = useState([''])
  const [completing, setCompleting] = useState(false)

  const form = useForm<WsForm>({ resolver: zodResolver(workspaceSchema) })

  const toggleChannel = (id: string) =>
    setSelectedChannels(p => p.includes(id) ? p.filter(c => c !== id) : [...p, id])

  const nextFromStep1 = form.handleSubmit(() => setStep(1))

  const nextFromStep2 = () => {
    if (!selectedChannels.length) { toast.error('Select at least one channel'); return }
    setStep(2)
  }

  const complete = async () => {
    setCompleting(true)
    await new Promise(r => setTimeout(r, 1200))
    document.cookie = `omnireach_onboarded=1; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`
    toast.success('Workspace ready! Welcome to OmniReach 🎉')
    router.push('/dashboard')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      {/* Header */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient shadow-md shadow-purple-500/20">
          <span className="text-xs font-black text-white">OR</span>
        </div>
        <span className="font-bold text-[17px] brand-gradient-text tracking-tight">OmniReach</span>
      </div>
      <div className="absolute top-6 right-6"><ThemeToggle /></div>

      <div className="w-full max-w-lg">
        {/* Step indicator */}
        <div className="mb-8 flex items-center gap-1">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-1">
              <div className={cn(
                'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-200',
                i < step ? 'brand-gradient text-white shadow-sm' :
                i === step ? 'border-2 border-primary text-primary bg-primary/5' :
                'border-2 border-border text-muted-foreground',
              )}>
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <span className={cn('text-xs font-medium', i === step ? 'text-foreground' : 'text-muted-foreground')}>
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div className={cn('mx-1 h-px w-8 transition-colors', i < step ? 'bg-primary' : 'bg-border')} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1 — Workspace */}
          {step === 0 && (
            <motion.div key="s0" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }} className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold">Set up your workspace</h1>
                <p className="mt-1 text-sm text-muted-foreground">Tell us about your business so we can personalise OmniReach for you.</p>
              </div>
              <form onSubmit={nextFromStep1} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Workspace name</Label>
                  <Input placeholder="Acme Corp" {...form.register('name')} />
                  {form.formState.errors.name && <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label>Industry</Label>
                  <select {...form.register('industry')} className="flex h-9 w-full rounded-md border bg-background px-3 py-1 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Select an industry…</option>
                    {industries.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                  {form.formState.errors.industry && <p className="text-xs text-destructive">{form.formState.errors.industry.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label>Team size</Label>
                  <div className="grid grid-cols-5 gap-2">
                    {teamSizes.map(s => (
                      <label key={s} className="cursor-pointer">
                        <input type="radio" value={s} {...form.register('size')} className="peer sr-only" />
                        <div className="flex items-center justify-center rounded-lg border bg-card px-2 py-2 text-xs font-medium text-center transition-all peer-checked:border-primary peer-checked:bg-primary/8 peer-checked:text-primary hover:border-primary/40 cursor-pointer">
                          {s}
                        </div>
                      </label>
                    ))}
                  </div>
                  {form.formState.errors.size && <p className="text-xs text-destructive">{form.formState.errors.size.message}</p>}
                </div>
                <GradientButton type="submit" className="w-full">
                  Continue <ChevronRight className="h-4 w-4" />
                </GradientButton>
              </form>
            </motion.div>
          )}

          {/* Step 2 — Channels */}
          {step === 1 && (
            <motion.div key="s1" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }} className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold">Choose your channels</h1>
                <p className="mt-1 text-sm text-muted-foreground">Select the channels you want to activate. You can connect more later.</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {channels.map(ch => {
                  const Icon = ch.icon
                  const active = selectedChannels.includes(ch.id)
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => toggleChannel(ch.id)}
                      className={cn(
                        'relative flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-150',
                        active ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40 hover:bg-accent/20',
                      )}
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${ch.color}20` }}>
                        <Icon className="h-4 w-4" style={{ color: ch.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium">{ch.label}</p>
                        {ch.popular && <p className="text-[10px] text-muted-foreground">Popular</p>}
                      </div>
                      {active && (
                        <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary">
                          <Check className="h-2.5 w-2.5 text-primary-foreground" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
              <div className="flex gap-2.5">
                <button type="button" onClick={() => setStep(0)} className="flex-1 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-accent transition-colors">
                  Back
                </button>
                <GradientButton className="flex-1" onClick={nextFromStep2}>
                  Continue <ChevronRight className="h-4 w-4" />
                </GradientButton>
              </div>
            </motion.div>
          )}

          {/* Step 3 — Team */}
          {step === 2 && (
            <motion.div key="s2" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }} className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold">Invite your team</h1>
                <p className="mt-1 text-sm text-muted-foreground">Collaborate with teammates. You can skip this and invite later.</p>
              </div>
              <div className="space-y-2">
                {emails.map((email, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="teammate@company.com"
                      value={email}
                      onChange={e => { const n = [...emails]; n[i] = e.target.value; setEmails(n) }}
                    />
                    {emails.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setEmails(p => p.filter((_, j) => j !== i))}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setEmails(p => [...p, ''])}
                  className="flex w-full items-center gap-2 rounded-lg border border-dashed px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <Plus className="h-4 w-4" /> Add another teammate
                </button>
              </div>
              <div className="flex gap-2.5">
                <button type="button" onClick={() => setStep(1)} className="flex-1 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-accent transition-colors">
                  Back
                </button>
                <GradientButton className="flex-1" onClick={complete} disabled={completing}>
                  {completing && <Loader2 className="h-4 w-4 animate-spin" />}
                  {completing ? 'Setting up…' : 'Launch workspace 🚀'}
                </GradientButton>
              </div>
              <button
                type="button"
                onClick={complete}
                disabled={completing}
                className="block w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
              >
                Skip for now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
