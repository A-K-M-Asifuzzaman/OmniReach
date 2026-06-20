'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Plus, MoreHorizontal, Play, Pause, Copy, Trash2, Zap,
  TrendingUp, CheckCircle, Clock,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from '@/components/shared/GradientButton'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { FlowCanvas, NODE_TYPE_CFG } from '@/components/automations/FlowCanvas'
import { mockAutomations } from '@/lib/mock/automations'
import type { Automation } from '@/types'

const TRIGGER_LABELS: Record<string, string> = {
  'contact.created': 'New Contact',
  'cart.abandoned': 'Cart Abandoned',
  'contact.inactive': 'No Activity',
  'keyword.received': 'Keyword Match',
  'message.received': 'Message Received',
  'order.created': 'Order Created',
  schedule: 'Scheduled',
}

function getTriggerLabel(automation: Automation) {
  const trigger = automation.nodes.find(n => n.type === 'trigger')
  if (!trigger) return 'Unknown trigger'
  const event = String(trigger.config.event ?? trigger.config.keywords ? 'keyword.received' : 'unknown')
  return TRIGGER_LABELS[event] ?? event
}

function formatRelativeDate(iso: string) {
  const d = new Date(iso)
  const diff = Date.now() - d.getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days}d ago`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function AutomationCard({ automation, index }: { automation: Automation; index: number }) {
  const [active, setActive] = useState(automation.status === 'active')
  const trigCfg = NODE_TYPE_CFG.trigger

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      className="rounded-xl border bg-card overflow-hidden card-top-highlight hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 group"
    >
      {/* Card header */}
      <div className="flex items-start justify-between gap-3 p-4 pb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg mt-0.5" style={{ background: `${trigCfg.color}15` }}>
            <trigCfg.Icon className="h-4 w-4" style={{ color: trigCfg.color }} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Link href={`/automations/${automation.id}`} className="text-sm font-bold hover:text-primary transition-colors truncate">
                {automation.name}
              </Link>
              <span className={cn(
                'shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide',
                active ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground',
              )}>
                {active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">{automation.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Toggle */}
          <button
            onClick={() => setActive(v => !v)}
            className={cn(
              'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none',
              active ? 'bg-green-500' : 'bg-muted',
            )}
          >
            <span className={cn(
              'pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200',
              active ? 'translate-x-4' : 'translate-x-0',
            )} />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<button aria-label="Automation options" />}
              className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem render={<Link href={`/automations/${automation.id}`} />} className="gap-2 text-xs cursor-pointer">
                <Play className="h-3.5 w-3.5" /> View / Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer">
                <Copy className="h-3.5 w-3.5" /> Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer text-destructive">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mini flow preview */}
      <div className="border-t border-border/40 bg-muted/10 px-2">
        <FlowCanvas nodes={automation.nodes} edges={automation.edges} interactive={false} />
      </div>

      {/* Stats footer */}
      <div className="flex items-center gap-4 border-t border-border/40 px-4 py-2.5">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Zap className="h-3 w-3 text-purple-400" />
          <span className="font-semibold text-foreground">{automation.executionCount.toLocaleString()}</span>
          <span>runs</span>
        </div>
        {automation.executionCount > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <CheckCircle className="h-3 w-3 text-green-400" />
            <span className="font-semibold text-foreground">{automation.successRate}%</span>
            <span>success</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
          <Clock className="h-3 w-3" />
          <span>Updated {formatRelativeDate(automation.updatedAt)}</span>
        </div>
        <div className="text-[10px] text-muted-foreground">
          Trigger: <span className="font-medium text-foreground">{getTriggerLabel(automation)}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function AutomationsPage() {
  const stats = {
    total: mockAutomations.length,
    active: mockAutomations.filter(a => a.status === 'active').length,
    totalRuns: mockAutomations.reduce((s, a) => s + a.executionCount, 0),
    avgSuccess: Math.round(
      mockAutomations.filter(a => a.executionCount > 0).reduce((s, a) => s + a.successRate, 0) /
      mockAutomations.filter(a => a.executionCount > 0).length
    ),
  }

  const summaryCards = [
    { label: 'Total', value: stats.total, icon: Zap, color: '#8b5cf6' },
    { label: 'Active', value: stats.active, icon: Play, color: '#10b981' },
    { label: 'Total Runs', value: stats.totalRuns.toLocaleString(), icon: TrendingUp, color: '#f59e0b' },
    { label: 'Avg Success', value: `${stats.avgSuccess}%`, icon: CheckCircle, color: '#22d3ee' },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Automations</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {stats.active} active · {stats.total} total workflows
          </p>
        </div>
        <Link href="/automations/new">
          <GradientButton className="h-9">
            <Plus className="h-4 w-4" /> New Automation
          </GradientButton>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {summaryCards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} className="rounded-xl border bg-card p-4 card-top-highlight">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg mb-3" style={{ background: `${card.color}15` }}>
                <Icon className="h-4 w-4" style={{ color: card.color }} />
              </div>
              <p className="text-xl font-bold">{card.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{card.label}</p>
            </div>
          )
        })}
      </div>

      {/* Automation cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {mockAutomations.map((automation, i) => (
          <AutomationCard key={automation.id} automation={automation} index={i} />
        ))}
      </div>
    </div>
  )
}
