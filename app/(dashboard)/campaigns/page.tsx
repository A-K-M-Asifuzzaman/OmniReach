'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Plus, Search, MoreHorizontal, Play, Pause, Copy, Trash2, Eye,
  MessageCircle, Mail, MessageSquare, Globe, Camera, Send,
  TrendingUp, Users, CheckCheck, MousePointer, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from '@/components/shared/GradientButton'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCampaigns } from '@/lib/hooks/useCampaigns'
import type { Campaign, CampaignStatus } from '@/types'

const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  whatsapp_official: { Icon: MessageCircle, color: '#128c7e', label: 'WA Official' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
  telegram: { Icon: Send, color: '#0088cc', label: 'Telegram' },
}

const STATUS_CFG: Record<CampaignStatus, { label: string; cls: string; dot?: boolean }> = {
  draft: { label: 'Draft', cls: 'bg-muted text-muted-foreground' },
  scheduled: { label: 'Scheduled', cls: 'bg-blue-500/10 text-blue-400' },
  running: { label: 'Running', cls: 'bg-green-500/10 text-green-500', dot: true },
  completed: { label: 'Completed', cls: 'bg-purple-500/10 text-purple-400' },
  paused: { label: 'Paused', cls: 'bg-amber-500/10 text-amber-500' },
  failed: { label: 'Failed', cls: 'bg-red-500/10 text-red-400' },
}

const STATUS_TABS: { id: CampaignStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'running', label: 'Running' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'completed', label: 'Completed' },
  { id: 'paused', label: 'Paused' },
  { id: 'draft', label: 'Draft' },
]

function pct(n: number, d: number) {
  if (!d) return '—'
  return `${((n / d) * 100).toFixed(1)}%`
}

function formatDate(iso?: string) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function ChannelPills({ channels }: { channels: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {channels.map(ch => {
        const cfg = CHANNEL_CFG[ch]
        if (!cfg) return null
        const Icon = cfg.Icon
        return (
          <span
            key={ch}
            className="flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold border"
            style={{ color: cfg.color, borderColor: `${cfg.color}40`, background: `${cfg.color}12` }}
          >
            <Icon className="h-2.5 w-2.5" />{cfg.label}
          </span>
        )
      })}
    </div>
  )
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  const cfg = STATUS_CFG[status]
  return (
    <span className={cn('flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold capitalize', cfg.cls)}>
      {cfg.dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
        </span>
      )}
      {cfg.label}
    </span>
  )
}

function CampaignRow({ campaign, i, onDelete }: { campaign: Campaign; i: number; onDelete: () => void }) {
  const deliveredPct = pct(campaign.delivered ?? 0, campaign.sent ?? 0)
  const openPct = pct(campaign.opened ?? 0, campaign.delivered ?? 0)
  const ctrPct = pct(campaign.clicked ?? 0, campaign.delivered ?? 0)
  const progress = campaign.audienceSize > 0 ? ((campaign.sent ?? 0) / campaign.audienceSize) * 100 : 0

  return (
    <motion.tr
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.04, duration: 0.2 }}
      className="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors group"
    >
      <td className="py-4 pl-5 pr-3">
        <div className="space-y-1.5">
          <Link href={`/campaigns/${campaign.id}`} className="text-sm font-semibold hover:text-primary transition-colors line-clamp-1">
            {campaign.name}
          </Link>
          <ChannelPills channels={campaign.channels} />
          {campaign.status === 'running' && campaign.audienceSize > 0 && (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-1 overflow-hidden rounded-full bg-border/40">
                <div
                  className="h-full rounded-full brand-gradient transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground shrink-0">{progress.toFixed(0)}%</span>
            </div>
          )}
        </div>
      </td>
      <td className="py-4 px-3">
        <StatusBadge status={campaign.status} />
      </td>
      <td className="py-4 px-3 text-sm tabular-nums text-muted-foreground">
        {campaign.audienceSize.toLocaleString()}
      </td>
      <td className="py-4 px-3">
        {campaign.sent > 0 ? (
          <div>
            <p className="text-sm font-medium tabular-nums">{campaign.sent.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">{deliveredPct} delivered</p>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">—</span>
        )}
      </td>
      <td className="hidden lg:table-cell py-4 px-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3 text-purple-400" />
            <span className="font-medium">{openPct}</span>
            <span className="text-muted-foreground">open</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <MousePointer className="h-3 w-3 text-green-400" />
            <span className="font-medium">{ctrPct}</span>
            <span className="text-muted-foreground">CTR</span>
          </div>
        </div>
      </td>
      <td className="hidden xl:table-cell py-4 px-3 text-sm text-muted-foreground">
        {formatDate(campaign.scheduledAt ?? campaign.createdAt)}
      </td>
      <td className="hidden lg:table-cell py-4 px-3 text-sm font-medium tabular-nums">
        {campaign.cost > 0 ? `$${campaign.cost.toFixed(2)}` : '—'}
      </td>
      <td className="py-4 pl-3 pr-5">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<button aria-label="Campaign actions" />}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
          >
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem render={<Link href={`/campaigns/${campaign.id}`} />} className="gap-2 text-xs cursor-pointer">
              <Eye className="h-3.5 w-3.5" /> View details
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 text-xs cursor-pointer">
              <Copy className="h-3.5 w-3.5" /> Duplicate
            </DropdownMenuItem>
            {campaign.status === 'running' && (
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer text-amber-500">
                <Pause className="h-3.5 w-3.5" /> Pause
              </DropdownMenuItem>
            )}
            {campaign.status === 'paused' && (
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer text-green-500">
                <Play className="h-3.5 w-3.5" /> Resume
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onDelete} className="gap-2 text-xs cursor-pointer text-destructive">
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </td>
    </motion.tr>
  )
}

export default function CampaignsPage() {
  const { campaigns, remove } = useCampaigns()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | 'all'>('all')

  const stats = {
    total: campaigns.length,
    running: campaigns.filter(c => c.status === 'running').length,
    scheduled: campaigns.filter(c => c.status === 'scheduled').length,
    completed: campaigns.filter(c => c.status === 'completed').length,
    totalSent: campaigns.reduce((s, c) => s + (c.sent ?? 0), 0),
  }

  const filtered = campaigns.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    return matchSearch && matchStatus
  })

  const summaryCards = [
    { label: 'Total Campaigns', value: stats.total, icon: Zap, color: '#8b5cf6' },
    { label: 'Running', value: stats.running, icon: Play, color: '#10b981' },
    { label: 'Scheduled', value: stats.scheduled, icon: Send, color: '#3b82f6' },
    { label: 'Completed', value: stats.completed, icon: CheckCheck, color: '#d946ef' },
    { label: 'Messages Sent', value: stats.totalSent.toLocaleString(), icon: Users, color: '#f59e0b' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Campaigns</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {stats.total} campaigns · {stats.running} running · {stats.scheduled} scheduled
          </p>
        </div>
        <Link href="/campaigns/new">
          <GradientButton className="h-9">
            <Plus className="h-4 w-4" /> New Campaign
          </GradientButton>
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {summaryCards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} className="rounded-xl border bg-card p-4 card-top-highlight">
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${card.color}15` }}>
                  <Icon className="h-4 w-4" style={{ color: card.color }} />
                </div>
              </div>
              <p className="text-xl font-bold tabular-nums">{card.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{card.label}</p>
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div className="rounded-xl border bg-card overflow-hidden card-top-highlight">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex flex-1 overflow-x-auto gap-0.5 scrollbar-thin">
            {STATUS_TABS.map(tab => {
              const count = tab.id === 'all'
                ? campaigns.length
                : campaigns.filter(c => c.status === tab.id).length
              return (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={cn(
                    'relative shrink-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors',
                    statusFilter === tab.id
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent',
                  )}
                >
                  {tab.label}
                  {count > 0 && (
                    <span className="ml-1 text-[9px] text-muted-foreground/60">({count})</span>
                  )}
                </button>
              )
            })}
          </div>
          <label className="flex shrink-0 items-center gap-2 rounded-lg border bg-background px-2.5 py-1.5 sm:w-52">
            <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <input
              placeholder="Search campaigns…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/60"
            />
          </label>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/20">
                {['Campaign', 'Status', 'Audience', 'Sent', 'Performance', 'Date', 'Cost', ''].map(h => (
                  <th
                    key={h}
                    className={cn(
                      'py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground',
                      h === 'Campaign' ? 'pl-5 pr-3' : h === '' ? 'pl-3 pr-5' : 'px-3',
                      h === 'Performance' && 'hidden lg:table-cell',
                      h === 'Date' && 'hidden xl:table-cell',
                      h === 'Cost' && 'hidden lg:table-cell',
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sm text-muted-foreground">
                    No campaigns match your filters
                  </td>
                </tr>
              ) : (
                filtered.map((campaign, i) => (
                  <CampaignRow key={campaign.id} campaign={campaign} i={i} onDelete={() => remove(campaign.id)} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
