'use client'

import { useState, useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { cn } from '@/lib/utils'
import { SectionCard } from '@/components/shared/SectionCard'
import { mockAnalyticsWeekly, mockAnalyticsMonthly } from '@/lib/mock/analytics'
import type { AnalyticsDataPoint } from '@/types'

const RANGES = ['7d', '30d', '90d'] as const
type Range = typeof RANGES[number]

const series = [
  { key: 'sent', label: 'Sent', color: '#8b5cf6', gradId: 'gSent' },
  { key: 'delivered', label: 'Delivered', color: '#10b981', gradId: 'gDelivered' },
  { key: 'failed', label: 'Failed', color: '#ef4444', gradId: 'gFailed' },
]

function make90d(): AnalyticsDataPoint[] {
  return Array.from({ length: 90 }, (_, i) => {
    const d = new Date(2024, 3, 1)
    d.setDate(d.getDate() + i)
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sent: Math.floor(280 + Math.random() * 600),
      delivered: Math.floor(260 + Math.random() * 580),
      opened: Math.floor(140 + Math.random() * 320),
      clicked: Math.floor(40 + Math.random() * 130),
      failed: Math.floor(5 + Math.random() * 22),
      cancelled: 0,
    }
  })
}

const mock90d = make90d()

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ dataKey: string; name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border bg-popover/95 p-3 shadow-2xl backdrop-blur-md text-xs min-w-36">
      <p className="font-semibold text-foreground mb-2">{label}</p>
      {payload.map(entry => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 py-0.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full shrink-0" style={{ background: entry.color }} />
            <span className="text-muted-foreground">{entry.name}</span>
          </div>
          <span className="font-semibold tabular-nums">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

export function ActivityChart() {
  const [range, setRange] = useState<Range>('7d')

  const data = useMemo(() => {
    if (range === '7d') return mockAnalyticsWeekly
    if (range === '30d') return mockAnalyticsMonthly
    return mock90d
  }, [range])

  const total = data.reduce((s, d) => s + d.sent, 0)

  return (
    <SectionCard
      title="Messaging Activity"
      description={`${total.toLocaleString()} messages in selected period`}
      action={
        <div className="flex rounded-lg border bg-muted/30 p-0.5 gap-0.5">
          {RANGES.map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                'px-2.5 py-1 text-xs font-medium rounded-md transition-all duration-150',
                range === r
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      <div className="mt-1">
        {/* Legend */}
        <div className="mb-3 flex flex-wrap gap-4">
          {series.map(s => (
            <div key={s.key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color, opacity: 0.8 }} />
              {s.label}
            </div>
          ))}
        </div>

        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%" debounce={1}>
            <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                {series.map(s => (
                  <linearGradient key={s.gradId} id={s.gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={s.color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: 'currentColor', className: 'text-muted-foreground' }}
                tickLine={false}
                axisLine={false}
                interval={range === '7d' ? 0 : range === '30d' ? 4 : 9}
              />
              <YAxis
                tick={{ fontSize: 10, fill: 'currentColor', className: 'text-muted-foreground' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'oklch(0.5 0 0 / 20%)' }} />
              {series.map(s => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={2}
                  fill={`url(#${s.gradId})`}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0, fill: s.color }}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </SectionCard>
  )
}
