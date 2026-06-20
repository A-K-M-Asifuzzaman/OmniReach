'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { SectionCard } from '@/components/shared/SectionCard'
import { mockChannelMix, mockDashboardStats } from '@/lib/mock/analytics'

function CustomTooltip({ active, payload }: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { color: string } }>
}) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  return (
    <div className="rounded-lg border bg-popover/95 px-3 py-2 shadow-xl text-xs backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: p.payload.color }} />
        <span className="font-medium">{p.name}</span>
        <span className="text-muted-foreground ml-2">{p.value}%</span>
      </div>
    </div>
  )
}

export function ChannelMixChart() {
  const totalMessages = mockDashboardStats.messagesSent

  return (
    <SectionCard title="Channel Mix" description="Today's message distribution">
      <div className="relative h-44 w-full">
        <ResponsiveContainer width="100%" height="100%" debounce={1}>
          <PieChart>
            <Pie
              data={mockChannelMix}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
              startAngle={90}
              endAngle={-270}
            >
              {mockChannelMix.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xl font-bold tabular-nums">{totalMessages.toLocaleString()}</p>
          <p className="text-[10px] text-muted-foreground">messages</p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 space-y-1.5">
        {mockChannelMix.map(item => (
          <div key={item.name} className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: item.color }} />
            <span className="flex-1 text-xs text-muted-foreground">{item.name}</span>
            <div className="flex items-center gap-2">
              <div className="h-1 w-16 overflow-hidden rounded-full bg-border/40">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${item.value}%`, background: item.color }}
                />
              </div>
              <span className="text-xs font-semibold tabular-nums w-7 text-right">{item.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}
