'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import {
  Send, CheckCircle, Eye, MousePointer, DollarSign,
  TrendingUp, TrendingDown, Download, MessageCircle,
  Mail, MessageSquare, Globe, Camera, Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockAnalyticsWeekly, mockAnalyticsMonthly } from '@/lib/mock/analytics'

/* ── Static deterministic data ──────────────────────────────────── */
const CHANNEL_STATS = [
  { key: 'whatsapp', label: 'WhatsApp', Icon: MessageCircle, color: '#25D366',
    sent: 68420, deliveryRate: 97.2, openRate: 52.8, clickRate: 18.4, revenue: 28400 },
  { key: 'email', label: 'Email', Icon: Mail, color: '#8b5cf6',
    sent: 42108, deliveryRate: 91.4, openRate: 38.6, clickRate: 12.1, revenue: 14200 },
  { key: 'sms', label: 'SMS', Icon: MessageSquare, color: '#f59e0b',
    sent: 14304, deliveryRate: 98.8, openRate: 22.4, clickRate: 8.7, revenue: 5600 },
]

const TOP_CAMPAIGNS = [
  { name: 'Summer Flash Sale', channel: 'whatsapp', sent: 12840, openRate: 61.2, clickRate: 24.8, revenue: 18200, trend: 'up' },
  { name: 'June Newsletter', channel: 'email', sent: 9640, openRate: 44.5, clickRate: 16.3, revenue: 6800, trend: 'up' },
  { name: 'Cart Abandonment', channel: 'whatsapp', sent: 5210, openRate: 58.9, clickRate: 31.2, revenue: 9400, trend: 'up' },
  { name: 'Flash SMS Promo', channel: 'sms', sent: 8900, openRate: 28.4, clickRate: 11.6, revenue: 3200, trend: 'down' },
  { name: 'VIP Early Access', channel: 'email', sent: 2100, openRate: 72.1, clickRate: 38.9, revenue: 7600, trend: 'up' },
]

const FUNNEL_STEPS = [
  { label: 'Sent', value: 124832, color: '#8b5cf6' },
  { label: 'Delivered', value: 118591, color: '#6366f1' },
  { label: 'Opened', value: 52420, color: '#3b82f6' },
  { label: 'Clicked', value: 18347, color: '#10b981' },
  { label: 'Converted', value: 4218, color: '#f59e0b' },
]

// Deterministic heatmap — seed based on day/hour pattern
const DAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HEAT_HOURS = [0, 3, 6, 9, 12, 15, 18, 21]
const HEATMAP: number[][] = DAYS_SHORT.map((_, d) =>
  HEAT_HOURS.map((h) => {
    const weekday = d < 5 ? 1 : 0.45
    const peak = (h >= 9 && h <= 18) ? 1 : (h >= 6 && h <= 21) ? 0.55 : 0.15
    const seed = ((d * 8 + HEAT_HOURS.indexOf(h)) * 1103515245 + 12345) & 0x7fffffff
    const jitter = (seed % 100) / 250
    return Math.min(1, peak * weekday + jitter)
  })
)

/* ── Helpers ─────────────────────────────────────────────────────── */
const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366' },
  email: { Icon: Mail, color: '#8b5cf6' },
  sms: { Icon: MessageSquare, color: '#f59e0b' },
  facebook: { Icon: Globe, color: '#1877f2' },
  instagram: { Icon: Camera, color: '#e1306c' },
}

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return n.toString()
}

function heatColor(v: number) {
  if (v > 0.75) return 'bg-purple-500 opacity-90'
  if (v > 0.5) return 'bg-purple-400 opacity-70'
  if (v > 0.3) return 'bg-purple-300 opacity-50'
  if (v > 0.15) return 'bg-purple-200 opacity-40'
  return 'bg-muted opacity-30'
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string
}) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border bg-card shadow-xl px-3 py-2.5 text-xs space-y-1">
      <p className="font-bold text-[11px] text-muted-foreground mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full shrink-0" style={{ background: p.color }} />
          <span className="text-muted-foreground">{p.name}</span>
          <span className="ml-auto font-bold">{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Stat tile ───────────────────────────────────────────────────── */
function StatTile({ label, value, sub, delta, icon: Icon, color, index }: {
  label: string; value: string; sub?: string; delta: string; positive: boolean
  icon: React.ElementType; color: string; index: number
}) {
  const isUp = delta.startsWith('+')
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl border bg-card p-4 card-top-highlight"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${color}15` }}>
          <Icon className="h-4 w-4" style={{ color }} />
        </div>
        <span className={cn('flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold',
          isUp ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-400'
        )}>
          {isUp ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
          {delta}
        </span>
      </div>
      <p className="text-xl font-bold tabular-nums">{value}</p>
      {sub && <p className="text-[10px] text-muted-foreground">{sub}</p>}
      <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
    </motion.div>
  )
}

/* ── Page ────────────────────────────────────────────────────────── */
export default function AnalyticsPage() {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d')

  const chartData = useMemo(() => {
    if (range === '7d') return mockAnalyticsWeekly
    if (range === '30d') return mockAnalyticsMonthly
    // 90d: repeat monthly 3× with slightly different totals
    return [
      ...mockAnalyticsMonthly.map(d => ({ ...d, date: `Apr ${d.date.split(' ')[1]}` })),
      ...mockAnalyticsMonthly.map(d => ({ ...d, date: `May ${d.date.split(' ')[1]}` })),
      ...mockAnalyticsMonthly,
    ]
  }, [range])

  // Aggregate totals from chart data
  const totals = useMemo(() => chartData.reduce(
    (acc, d) => ({
      sent: acc.sent + d.sent,
      delivered: acc.delivered + d.delivered,
      opened: acc.opened + d.opened,
      clicked: acc.clicked + d.clicked,
    }),
    { sent: 0, delivered: 0, opened: 0, clicked: 0 }
  ), [chartData])

  const statTiles = [
    { label: 'Total Sent', value: fmt(totals.sent), icon: Send, color: '#8b5cf6', delta: '+8.2%', positive: true },
    { label: 'Delivery Rate', value: `${((totals.delivered / totals.sent) * 100).toFixed(1)}%`, sub: `${fmt(totals.delivered)} delivered`, icon: CheckCircle, color: '#10b981', delta: '+1.3%', positive: true },
    { label: 'Open Rate', value: `${((totals.opened / totals.delivered) * 100).toFixed(1)}%`, sub: `${fmt(totals.opened)} opened`, icon: Eye, color: '#3b82f6', delta: '+5.7%', positive: true },
    { label: 'Click Rate', value: `${((totals.clicked / totals.opened) * 100).toFixed(1)}%`, sub: `${fmt(totals.clicked)} clicked`, icon: MousePointer, color: '#f59e0b', delta: '+12.1%', positive: true },
    { label: 'Revenue', value: '$48.2K', sub: 'attributed to campaigns', icon: DollarSign, color: '#d946ef', delta: '+22.4%', positive: true },
  ]

  const RANGE_OPTIONS = ['7d', '30d', '90d'] as const

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Performance across all channels and campaigns</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Range switcher */}
          <div className="flex items-center gap-0.5 rounded-xl border bg-card p-1">
            {RANGE_OPTIONS.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                  range === r ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {r}
              </button>
            ))}
          </div>
          <button className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {statTiles.map((s, i) => (
          <StatTile key={s.label} {...s} index={i} />
        ))}
      </div>

      {/* Message volume chart */}
      <div className="rounded-xl border bg-card p-5 card-top-highlight">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold">Message volume</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">Sent · Delivered · Opened · Clicked</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280} debounce={1}>
          <AreaChart data={chartData} margin={{ top: 0, right: 4, left: -10, bottom: 0 }}>
            <defs>
              {[
                { id: 'gradSent', color: '#8b5cf6' },
                { id: 'gradDelivered', color: '#3b82f6' },
                { id: 'gradOpened', color: '#10b981' },
                { id: 'gradClicked', color: '#f59e0b' },
              ].map(g => (
                <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={g.color} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={g.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} tickFormatter={v => fmt(v)} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 16 }} />
            <Area type="monotone" dataKey="sent" name="Sent" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradSent)" dot={false} />
            <Area type="monotone" dataKey="delivered" name="Delivered" stroke="#3b82f6" strokeWidth={2} fill="url(#gradDelivered)" dot={false} />
            <Area type="monotone" dataKey="opened" name="Opened" stroke="#10b981" strokeWidth={2} fill="url(#gradOpened)" dot={false} />
            <Area type="monotone" dataKey="clicked" name="Clicked" stroke="#f59e0b" strokeWidth={2} fill="url(#gradClicked)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Channel breakdown + Funnel */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Channel performance */}
        <div className="lg:col-span-3 rounded-xl border bg-card overflow-hidden card-top-highlight">
          <div className="border-b px-5 py-4">
            <h2 className="text-sm font-bold">Channel performance</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">Delivery · Open · Click rates by channel</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/20">
                  {[
                    { label: 'Channel', cls: '' },
                    { label: 'Sent', cls: 'hidden sm:table-cell' },
                    { label: 'Delivery', cls: 'hidden sm:table-cell' },
                    { label: 'Open Rate', cls: 'hidden md:table-cell' },
                    { label: 'Click Rate', cls: 'hidden md:table-cell' },
                    { label: 'Revenue', cls: '' },
                  ].map(h => (
                    <th key={h.label} className={cn('py-2.5 px-4 text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground', h.cls)}>{h.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHANNEL_STATS.map(ch => {
                  const Icon = ch.Icon
                  return (
                    <tr key={ch.key} className="border-b border-border/40 last:border-0 hover:bg-accent/20 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md" style={{ background: `${ch.color}18` }}>
                            <Icon className="h-3.5 w-3.5" style={{ color: ch.color }} />
                          </div>
                          <span className="text-xs font-semibold">{ch.label}</span>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell py-3 px-4 text-xs font-semibold tabular-nums">{ch.sent.toLocaleString()}</td>
                      <td className="hidden sm:table-cell py-3 px-4">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="font-semibold">{ch.deliveryRate}%</span>
                          </div>
                          <div className="h-1 w-24 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${ch.deliveryRate}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell py-3 px-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-semibold">{ch.openRate}%</span>
                          <div className="h-1 w-24 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${ch.openRate}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell py-3 px-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-semibold">{ch.clickRate}%</span>
                          <div className="h-1 w-24 rounded-full bg-muted overflow-hidden">
                            <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${ch.clickRate * 3}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs font-bold" style={{ color: ch.color }}>
                        ${ch.revenue.toLocaleString()}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delivery funnel */}
        <div className="lg:col-span-2 rounded-xl border bg-card p-5 card-top-highlight">
          <h2 className="text-sm font-bold mb-1">Delivery funnel</h2>
          <p className="text-[11px] text-muted-foreground mb-4">Aggregated across all channels · {range}</p>
          <div className="space-y-3">
            {FUNNEL_STEPS.map((step, i) => {
              const pct = ((step.value / FUNNEL_STEPS[0].value) * 100).toFixed(1)
              const stepPct = i === 0 ? '100%' : `${(step.value / FUNNEL_STEPS[i - 1].value * 100).toFixed(1)}% of prev`
              return (
                <div key={step.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold">{step.label}</span>
                    <div className="text-right">
                      <span className="text-xs font-bold tabular-nums">{step.value.toLocaleString()}</span>
                      {i > 0 && <span className="ml-2 text-[9px] text-muted-foreground">{stepPct}</span>}
                    </div>
                  </div>
                  <div className="h-6 rounded-lg bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-lg flex items-center px-2"
                      style={{ background: step.color }}
                    >
                      <span className="text-[9px] font-bold text-white">{pct}%</span>
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Top campaigns + Send-time heatmap */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        {/* Top campaigns */}
        <div className="xl:col-span-3 rounded-xl border bg-card overflow-hidden card-top-highlight">
          <div className="border-b px-5 py-4">
            <h2 className="text-sm font-bold">Top campaigns</h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">Ranked by revenue attributed</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/20">
                  {[
                    { label: 'Campaign', cls: '' },
                    { label: 'Channel', cls: 'hidden sm:table-cell' },
                    { label: 'Sent', cls: 'hidden md:table-cell' },
                    { label: 'Open %', cls: 'hidden sm:table-cell' },
                    { label: 'Click %', cls: 'hidden md:table-cell' },
                    { label: 'Revenue', cls: '' },
                  ].map(h => (
                    <th key={h.label} className={cn('py-2.5 px-4 text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground', h.cls)}>{h.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOP_CAMPAIGNS.map((c, i) => {
                  const ch = CHANNEL_CFG[c.channel]
                  const Icon = ch?.Icon ?? MessageCircle
                  return (
                    <tr key={i} className="border-b border-border/40 last:border-0 hover:bg-accent/20 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {c.trend === 'up'
                            ? <TrendingUp className="h-3.5 w-3.5 text-green-500 shrink-0" />
                            : <TrendingDown className="h-3.5 w-3.5 text-red-400 shrink-0" />
                          }
                          <span className="text-xs font-semibold truncate max-w-36">{c.name}</span>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell py-3 px-4">
                        <div className="flex h-5 w-5 items-center justify-center rounded-md" style={{ background: `${ch?.color ?? '#8b5cf6'}18` }}>
                          <Icon className="h-3 w-3" style={{ color: ch?.color ?? '#8b5cf6' }} />
                        </div>
                      </td>
                      <td className="hidden md:table-cell py-3 px-4 text-xs tabular-nums">{c.sent.toLocaleString()}</td>
                      <td className="hidden sm:table-cell py-3 px-4">
                        <span className={cn('text-xs font-semibold', c.openRate > 50 ? 'text-green-500' : c.openRate > 35 ? 'text-blue-400' : 'text-muted-foreground')}>
                          {c.openRate}%
                        </span>
                      </td>
                      <td className="hidden md:table-cell py-3 px-4">
                        <span className={cn('text-xs font-semibold', c.clickRate > 25 ? 'text-green-500' : 'text-muted-foreground')}>
                          {c.clickRate}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs font-bold text-purple-400">${c.revenue.toLocaleString()}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Send-time heatmap */}
        <div className="xl:col-span-2 rounded-xl border bg-card p-5 card-top-highlight">
          <h2 className="text-sm font-bold mb-1">Best send times</h2>
          <p className="text-[11px] text-muted-foreground mb-4">Engagement rate by day & hour</p>

          {/* Hour labels */}
          <div className="flex items-center gap-px mb-1 pl-8">
            {HEAT_HOURS.map(h => (
              <div key={h} className="flex-1 text-center text-[8px] text-muted-foreground font-medium">
                {h === 0 ? '12a' : h < 12 ? `${h}a` : h === 12 ? '12p' : `${h - 12}p`}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="space-y-px">
            {DAYS_SHORT.map((day, d) => (
              <div key={day} className="flex items-center gap-px">
                <div className="w-8 shrink-0 text-[9px] font-semibold text-muted-foreground">{day}</div>
                {HEAT_HOURS.map((_, h) => {
                  const val = HEATMAP[d][h]
                  return (
                    <div
                      key={h}
                      title={`${day} ${HEAT_HOURS[h]}:00 — ${Math.round(val * 100)}% engagement`}
                      className={cn('flex-1 aspect-square rounded-sm cursor-default transition-all hover:scale-110', heatColor(val))}
                    />
                  )
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[9px] text-muted-foreground">Low</span>
            <div className="flex gap-px flex-1 mx-2">
              {[0.05, 0.2, 0.35, 0.55, 0.75, 0.9].map((v, i) => (
                <div key={i} className={cn('flex-1 h-2 rounded-sm', heatColor(v))} />
              ))}
            </div>
            <span className="text-[9px] text-muted-foreground">High</span>
          </div>

          {/* Top time callout */}
          <div className="mt-4 rounded-xl border border-purple-500/20 bg-purple-500/5 p-3">
            <p className="text-[10px] font-bold text-purple-400 mb-0.5">Optimal send window</p>
            <p className="text-xs font-semibold">Tue – Thu · 9am – 12pm</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Avg 54% higher engagement vs other times</p>
          </div>
        </div>
      </div>
    </div>
  )
}
