'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { RefreshCw, Plus } from 'lucide-react'
import { useAppStore } from '@/lib/store/app'
import { GradientButton } from '@/components/shared/GradientButton'

function getGreeting(h: number) {
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

interface GreetingHeaderProps {
  onRefresh?: () => void
}

export function GreetingHeader({ onRefresh }: GreetingHeaderProps) {
  const { user } = useAppStore()
  const [time, setTime] = useState<Date | null>(null)

  useEffect(() => {
    setTime(new Date())
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const firstName = user?.name?.split(' ')[0] ?? 'there'
  const h = time?.getHours() ?? new Date().getHours()

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-xs font-semibold text-green-500">Live</span>
          {time && (
            <span className="text-xs text-muted-foreground">
              {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              {' · '}
              {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          )}
        </div>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
          {getGreeting(h)},{' '}
          <span className="brand-gradient-text">{firstName}</span>{' '}
          <span>👋</span>
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening across your channels today.
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onRefresh}
          className="flex h-8 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
        <Link href="/campaigns">
          <GradientButton className="h-8 px-3 text-xs">
            <Plus className="h-3.5 w-3.5" />
            New Campaign
          </GradientButton>
        </Link>
      </div>
    </div>
  )
}
