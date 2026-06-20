'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { StatusDot } from './StatusDot'

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0)
  const raf = useRef<number>(0)

  useEffect(() => {
    const start = performance.now()
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.round(eased * target))
      if (progress < 1) raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf.current)
  }, [target, duration])

  return count
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null
  const max = Math.max(...data), min = Math.min(...data)
  const range = max - min || 1
  const w = 72, h = 20
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * h * 0.85 - 1.5,
  }))
  const d = pts.map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')
  const area = `${d} L${w} ${h} L0 ${h}Z`
  const gid = `sg${color.replace(/[^a-z0-9]/gi, '')}`
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

interface StatCardProps {
  title: string
  value: number | string
  prefix?: string
  suffix?: string
  subtitle?: string
  icon: LucideIcon
  iconColor?: string
  trend?: number
  status?: 'online' | 'offline' | 'connected' | 'disconnected'
  sparkline?: number[]
  className?: string
}

export function StatCard({
  title, value, prefix = '', suffix = '', subtitle,
  icon: Icon, iconColor = '#8b5cf6', trend, status, sparkline, className,
}: StatCardProps) {
  const numVal = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0
  const animated = useCountUp(numVal)
  const displayNum = typeof value === 'number' ? animated.toLocaleString() : value

  return (
    <div className={cn(
      'group relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-200',
      'hover:-translate-y-0.5 hover:shadow-xl card-top-highlight',
      className,
    )}>
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-15"
        style={{ background: iconColor }}
      />

      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ring-border/50"
          style={{ background: `${iconColor}18` }}
        >
          <Icon className="h-5 w-5" style={{ color: iconColor }} />
        </div>
        <div className="flex items-center gap-2">
          {status && <StatusDot status={status} pulse={status === 'online' || status === 'connected'} />}
          {trend !== undefined && (
            <span className={cn('flex items-center gap-0.5 text-[11px] font-semibold', trend >= 0 ? 'text-green-500' : 'text-red-400')}>
              {trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(trend)}%
            </span>
          )}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
          {prefix}{displayNum}{suffix}
        </p>
        {subtitle && <p className="mt-1 text-[11px] text-muted-foreground">{subtitle}</p>}
      </div>

      {sparkline && (
        <div className="mt-3 flex justify-end opacity-70 group-hover:opacity-100 transition-opacity">
          <Sparkline data={sparkline} color={iconColor} />
        </div>
      )}
    </div>
  )
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-xl border bg-card p-5 animate-pulse">
      <div className="h-10 w-10 rounded-lg bg-muted" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-20 rounded bg-muted" />
        <div className="h-7 w-28 rounded bg-muted" />
        <div className="h-3 w-16 rounded bg-muted" />
      </div>
    </div>
  )
}
