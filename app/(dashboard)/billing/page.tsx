'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check, Zap, Crown, Building2, CreditCard, Download, ExternalLink,
  MessageCircle, Users, Brain, UserCheck, AlertTriangle, ChevronRight,
  Shield, RefreshCw, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from '@/components/shared/GradientButton'
import { toast } from 'sonner'

/* ── Mock data ───────────────────────────────────────────────────── */
const CURRENT_PLAN = 'growth'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    monthlyPrice: 49,
    annualPrice: 39,
    description: 'Perfect for small businesses getting started with multi-channel messaging.',
    color: '#6b7280',
    features: [
      '10,000 messages / month',
      '1,000 contacts',
      '1 agent seat',
      '2 channels',
      'Basic templates',
      'Email support',
    ],
    limits: { messages: 10000, contacts: 1000, agents: 1, aiCredits: 500 },
  },
  {
    id: 'growth',
    name: 'Growth',
    icon: Crown,
    monthlyPrice: 149,
    annualPrice: 119,
    description: 'For growing teams that need automation and AI-powered messaging at scale.',
    color: '#8b5cf6',
    popular: true,
    features: [
      '50,000 messages / month',
      '10,000 contacts',
      '3 agent seats',
      'All channels',
      'AI Composer + Smart Replies',
      'Advanced automations',
      'Priority support',
      'Analytics dashboard',
    ],
    limits: { messages: 50000, contacts: 10000, agents: 3, aiCredits: 5000 },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    monthlyPrice: 499,
    annualPrice: 399,
    description: 'Unlimited scale with dedicated support, custom integrations, and SLA.',
    color: '#f59e0b',
    features: [
      'Unlimited messages',
      '50,000 contacts',
      'Unlimited agent seats',
      'All channels + custom',
      'Full AI suite',
      'Custom automations',
      'Dedicated account manager',
      '99.9% uptime SLA',
      'Custom integrations',
      'SSO / SAML',
    ],
    limits: { messages: Infinity, contacts: 50000, agents: Infinity, aiCredits: Infinity },
  },
]

const USAGE = {
  messages: { used: 36420, limit: 50000 },
  contacts: { used: 8340, limit: 10000 },
  aiCredits: { used: 2180, limit: 5000 },
  agents: { used: 3, limit: 3 },
}

const INVOICES = [
  { id: 'inv_001', date: '2024-06-01', desc: 'Growth Plan · June 2024', amount: 149, status: 'paid' },
  { id: 'inv_002', date: '2024-05-01', desc: 'Growth Plan · May 2024', amount: 149, status: 'paid' },
  { id: 'inv_003', date: '2024-04-01', desc: 'Growth Plan · April 2024', amount: 149, status: 'paid' },
  { id: 'inv_004', date: '2024-03-01', desc: 'Growth Plan · March 2024', amount: 149, status: 'paid' },
  { id: 'inv_005', date: '2024-02-01', desc: 'Starter Plan · February 2024', amount: 49, status: 'paid' },
]

/* ── Usage meter ─────────────────────────────────────────────────── */
function UsageMeter({ label, used, limit, icon: Icon, color }: {
  label: string; used: number; limit: number
  icon: React.ElementType; color: string
}) {
  const pct = limit === Infinity ? 0 : Math.min(100, (used / limit) * 100)
  const isWarning = pct > 80
  const isCritical = pct > 95

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: `${color}18` }}>
            <Icon className="h-3.5 w-3.5" style={{ color }} />
          </div>
          <span className="text-xs font-semibold">{label}</span>
        </div>
        <div className="text-right">
          <span className={cn('text-xs font-bold tabular-nums', isCritical ? 'text-red-400' : isWarning ? 'text-amber-500' : 'text-foreground')}>
            {used.toLocaleString()}
          </span>
          <span className="text-xs text-muted-foreground">
            {' / '}{limit === Infinity ? '∞' : limit.toLocaleString()}
          </span>
        </div>
      </div>
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn('h-full rounded-full transition-colors', isCritical ? 'bg-red-500' : isWarning ? 'bg-amber-500' : '')}
          style={!isCritical && !isWarning ? { background: color } : {}}
        />
      </div>
      {isWarning && (
        <p className={cn('text-[10px] flex items-center gap-1', isCritical ? 'text-red-400' : 'text-amber-500')}>
          <AlertTriangle className="h-3 w-3" />
          {isCritical ? 'Limit almost reached — upgrade to avoid disruption' : `${(100 - pct).toFixed(0)}% remaining`}
        </p>
      )}
    </div>
  )
}

/* ── Plan card ───────────────────────────────────────────────────── */
function PlanCard({ plan, annual, isCurrent, onSelect }: {
  plan: typeof PLANS[0]
  annual: boolean
  isCurrent: boolean
  onSelect: () => void
}) {
  const Icon = plan.icon
  const price = annual ? plan.annualPrice : plan.monthlyPrice
  const savings = plan.monthlyPrice * 12 - plan.annualPrice * 12

  return (
    <div className={cn(
      'relative flex flex-col rounded-2xl border p-6 transition-all',
      isCurrent ? 'border-primary shadow-lg shadow-primary/10' : 'hover:border-primary/30 hover:shadow-md',
      plan.popular && !isCurrent ? 'border-primary/40' : '',
    )}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full brand-gradient px-3 py-0.5 text-[10px] font-bold text-white shadow-md">
            MOST POPULAR
          </span>
        </div>
      )}
      {isCurrent && (
        <div className="absolute -top-3 right-4">
          <span className="rounded-full bg-green-500 px-3 py-0.5 text-[10px] font-bold text-white shadow-md">
            CURRENT PLAN
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${plan.color}18` }}>
          <Icon className="h-5 w-5" style={{ color: plan.color }} />
        </div>
        <div>
          <h3 className="text-base font-bold">{plan.name}</h3>
          <p className="text-[11px] text-muted-foreground">{plan.description.slice(0, 40)}…</p>
        </div>
      </div>

      <div className="mb-5">
        <div className="flex items-end gap-1">
          <span className="text-3xl font-bold">${price}</span>
          <span className="text-sm text-muted-foreground mb-1">/mo</span>
        </div>
        {annual && savings > 0 && (
          <p className="text-[10px] text-green-500 font-semibold mt-0.5">Save ${savings}/yr with annual</p>
        )}
      </div>

      <ul className="space-y-2 flex-1 mb-6">
        {plan.features.map(f => (
          <li key={f} className="flex items-center gap-2 text-xs">
            <Check className="h-3.5 w-3.5 shrink-0 text-green-500" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {isCurrent ? (
        <button disabled className="flex h-9 w-full items-center justify-center rounded-xl border text-xs font-semibold text-muted-foreground bg-muted/50 cursor-default">
          Current plan
        </button>
      ) : plan.id === 'enterprise' ? (
        <button onClick={onSelect} className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold hover:bg-accent transition-colors">
          Contact sales <ChevronRight className="h-3.5 w-3.5" />
        </button>
      ) : (
        <GradientButton onClick={onSelect} className="h-9 w-full text-xs">
          {plan.monthlyPrice < 149 ? 'Downgrade' : 'Upgrade'} to {plan.name}
        </GradientButton>
      )}
    </div>
  )
}

/* ── Page ────────────────────────────────────────────────────────── */
export default function BillingPage() {
  const [annual, setAnnual] = useState(false)
  const currentPlan = PLANS.find(p => p.id === CURRENT_PLAN)!

  const handlePlanSelect = (plan: typeof PLANS[0]) => {
    if (plan.id === 'enterprise') {
      toast.info('Our sales team will reach out within 24 hours.')
    } else {
      toast.success(`Switching to ${plan.name} plan…`, {
        description: 'Your billing will be prorated automatically.',
      })
    }
  }

  const nextBilling = new Date('2024-07-01').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Billing & Plans</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Manage your subscription, usage, and payment details</p>
      </div>

      {/* Current plan summary */}
      <div className="relative overflow-hidden rounded-2xl border bg-card card-top-highlight">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/8 via-transparent to-pink-500/5 pointer-events-none" />
        <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl brand-gradient shadow-lg">
              <Crown className="h-7 w-7 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold">{currentPlan.name} Plan</h2>
                <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-500">ACTIVE</span>
              </div>
              <p className="text-sm text-muted-foreground">${currentPlan.monthlyPrice}/month · Renews {nextBilling}</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <Shield className="h-3 w-3 text-green-500" />
                <span>Secured by Stripe · Next invoice $149.00</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => toast.info('Manage subscription via Stripe portal')}
              className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Manage
            </button>
            <button
              onClick={() => toast.error('Are you sure? Your automations will be paused.')}
              className="flex h-8 items-center gap-1.5 rounded-lg border border-destructive/30 px-3 text-xs font-medium text-destructive hover:bg-destructive/5 transition-colors"
            >
              <X className="h-3.5 w-3.5" /> Cancel plan
            </button>
          </div>
        </div>

        {/* Usage meters */}
        <div className="border-t bg-muted/20 px-6 py-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-4">Current usage · resets Jul 1</p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <UsageMeter label="Messages" used={USAGE.messages.used} limit={USAGE.messages.limit} icon={MessageCircle} color="#8b5cf6" />
            <UsageMeter label="Contacts" used={USAGE.contacts.used} limit={USAGE.contacts.limit} icon={Users} color="#3b82f6" />
            <UsageMeter label="AI Credits" used={USAGE.aiCredits.used} limit={USAGE.aiCredits.limit} icon={Brain} color="#d946ef" />
            <UsageMeter label="Agent seats" used={USAGE.agents.used} limit={USAGE.agents.limit} icon={UserCheck} color="#10b981" />
          </div>
        </div>
      </div>

      {/* Plan comparison */}
      <div>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold">Change plan</h2>
            <p className="text-xs text-muted-foreground">Upgrades take effect immediately · downgrades at next cycle</p>
          </div>
          {/* Annual toggle */}
          <div className="flex items-center gap-2.5 rounded-xl border bg-card p-1">
            <button
              onClick={() => setAnnual(false)}
              className={cn('rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors', !annual ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn('flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors', annual ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}
            >
              Annual
              <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] font-bold', annual ? 'bg-white/20 text-white' : 'bg-green-500/10 text-green-500')}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <PlanCard
                plan={plan}
                annual={annual}
                isCurrent={plan.id === CURRENT_PLAN}
                onSelect={() => handlePlanSelect(plan)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment + Invoices */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Payment method */}
        <div className="lg:col-span-2 rounded-xl border bg-card p-5 card-top-highlight space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">Payment method</h2>
            <button
              onClick={() => toast.info('Redirecting to Stripe to update card…')}
              className="text-xs text-primary hover:underline"
            >
              Update
            </button>
          </div>

          {/* Card display */}
          <div className="relative h-32 rounded-2xl brand-gradient p-5 overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-white/5 -translate-y-8 translate-x-8" />
            <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-white/5 translate-y-8 -translate-x-8" />
            <div className="relative flex flex-col h-full justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white/80 tracking-widest">VISA</span>
                <CreditCard className="h-5 w-5 text-white/60" />
              </div>
              <div>
                <p className="text-sm font-mono font-bold text-white tracking-widest">•••• •••• •••• 4242</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] text-white/60">EXPIRES 09/27</p>
                  <p className="text-[10px] text-white/60">ASIF Z.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { label: 'Card type', value: 'Visa ending in 4242' },
              { label: 'Expires', value: 'September 2027' },
              { label: 'Billing email', value: 'zasif855@gmail.com' },
              { label: 'Billing country', value: 'United States' },
            ].map(row => (
              <div key={row.label} className="flex justify-between text-xs">
                <span className="text-muted-foreground">{row.label}</span>
                <span className="font-medium">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/5 px-3 py-2">
            <Shield className="h-3.5 w-3.5 text-green-500 shrink-0" />
            <p className="text-[10px] text-muted-foreground">Payments processed securely via <span className="font-semibold text-foreground">Stripe</span></p>
          </div>
        </div>

        {/* Invoice history */}
        <div className="lg:col-span-3 rounded-xl border bg-card overflow-hidden card-top-highlight">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-sm font-bold">Invoice history</h2>
            <button
              onClick={() => toast.success('Downloading all invoices…')}
              className="flex items-center gap-1.5 text-xs text-primary hover:underline"
            >
              <Download className="h-3.5 w-3.5" /> Download all
            </button>
          </div>
          <div className="divide-y divide-border/40">
            {INVOICES.map(inv => (
              <div key={inv.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-accent/20 transition-colors">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{inv.desc}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(inv.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="text-sm font-bold">${inv.amount}</p>
                  <span className={cn(
                    'rounded-full px-2 py-0.5 text-[9px] font-bold uppercase',
                    inv.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500',
                  )}>
                    {inv.status}
                  </span>
                  <button
                    onClick={() => toast.success(`Downloading ${inv.id}.pdf…`)}
                    className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                    title="Download PDF"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t px-5 py-3">
            <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <ExternalLink className="h-3.5 w-3.5" /> View all invoices in Stripe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
