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
  className?: string
}

export function StatCard({ title, value, prefix = '', suffix = '', subtitle, icon: Icon, iconColor = '#8b5cf6', trend, status, className }: StatCardProps) {
  const numVal = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0
  const animated = useCountUp(numVal)
  const displayNum = typeof value === 'number'
    ? animated.toLocaleString()
    : value

  return (
    <div className={cn(
      'group relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-200',
      'hover:-translate-y-0.5 hover:shadow-xl card-top-highlight',
      className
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
