'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { Campaign } from '@/types'

function generateDeliveryData(campaign: Campaign) {
  if (campaign.status === 'draft' || campaign.status === 'scheduled') return []
  const total = campaign.sent ?? 0
  const hours = campaign.status === 'completed' ? 8 : 4
  return Array.from({ length: hours }, (_, i) => {
    const pct = Math.min((i + 1) / hours, 1)
    const eased = 1 - Math.pow(1 - pct, 2)
    return {
      time: `${(i + 1) * (24 / hours)}:00`,
      sent: Math.round(eased * total),
      delivered: Math.round(eased * (campaign.delivered ?? 0)),
      opened: Math.round(eased * (campaign.opened ?? 0)),
    }
  })
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border bg-popover/95 p-3 shadow-xl text-xs backdrop-blur-sm min-w-36">
      <p className="font-semibold mb-2">{label}</p>
      {payload.map(e => (
        <div key={e.name} className="flex items-center justify-between gap-4 py-0.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
            <span className="text-muted-foreground capitalize">{e.name}</span>
          </div>
          <span className="font-semibold tabular-nums">{e.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

const SERIES = [
  { key: 'sent', label: 'Sent', color: '#8b5cf6', gradId: 'delSent' },
  { key: 'delivered', label: 'Delivered', color: '#10b981', gradId: 'delDelivered' },
  { key: 'opened', label: 'Opened', color: '#f59e0b', gradId: 'delOpened' },
]

export function CampaignDeliveryChart({ campaign }: { campaign: Campaign }) {
  const data = generateDeliveryData(campaign)

  if (!data.length) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
        No delivery data yet
      </div>
    )
  }

  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%" debounce={1}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            {SERIES.map(s => (
              <linearGradient key={s.gradId} id={s.gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={s.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border/40" />
          <XAxis dataKey="time" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)} />
          <Tooltip content={<CustomTooltip />} />
          {SERIES.map(s => (
            <Area
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.label}
              stroke={s.color}
              strokeWidth={2}
              fill={`url(#${s.gradId})`}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
