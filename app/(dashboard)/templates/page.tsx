'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Plus, Search, MoreHorizontal, MessageCircle, Mail, MessageSquare,
  Globe, Camera, Copy, Trash2, Edit2, Eye, CheckCircle, Clock, XCircle,
  FileText, Zap, X, BarChart2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from '@/components/shared/GradientButton'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTemplates } from '@/lib/hooks/useTemplates'
import { toast } from 'sonner'
import type { Template } from '@/types'

const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
}

const STATUS_CFG: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  approved: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10', label: 'Approved' },
  pending: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10', label: 'Pending' },
  rejected: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10', label: 'Rejected' },
  draft: { icon: FileText, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Draft' },
}

const CATEGORIES = ['All', 'Transactional', 'Marketing', 'Promotional', 'Ecommerce', 'Support', 'Onboarding']

function renderBodyPreview(body: string, maxLen = 120) {
  const trimmed = body.slice(0, maxLen) + (body.length > maxLen ? '…' : '')
  return trimmed.replace(/{{[^}]+}}/g, m => `[${m.slice(2, -2)}]`)
}

function TemplateCard({ tmpl, index, onDelete }: { tmpl: Template; index: number; onDelete: () => void }) {
  const ch = CHANNEL_CFG[tmpl.channel] ?? CHANNEL_CFG.whatsapp
  const st = STATUS_CFG[tmpl.status] ?? STATUS_CFG.draft
  const ChIcon = ch.Icon
  const StIcon = st.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.22 }}
      className="flex flex-col rounded-xl border bg-card overflow-hidden card-top-highlight hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 px-4 pt-4 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${ch.color}15` }}>
            <ChIcon className="h-4 w-4" style={{ color: ch.color }} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">{tmpl.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{ch.label}</span>
              <span className="text-muted-foreground/30">·</span>
              <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{tmpl.category}</span>
            </div>
          </div>
        </div>
        <div className={cn('flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5', st.bg)}>
          <StIcon className={cn('h-3 w-3', st.color)} />
          <span className={cn('text-[9px] font-bold', st.color)}>{st.label}</span>
        </div>
      </div>

      {/* Body preview */}
      <div className="flex-1 px-4 pb-3">
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
          {renderBodyPreview(tmpl.body)}
        </p>
      </div>

      {/* Variables */}
      {tmpl.variables.length > 0 && (
        <div className="flex flex-wrap gap-1 px-4 pb-3">
          {tmpl.variables.slice(0, 4).map(v => (
            <span key={v} className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold text-primary">
              {`{{${v}}}`}
            </span>
          ))}
          {tmpl.variables.length > 4 && (
            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground">
              +{tmpl.variables.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border/40 px-4 py-2.5">
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-1">
            <BarChart2 className="h-3 w-3" />
            <span>{tmpl.usageCount.toLocaleString()} uses</span>
          </div>
          <span>{new Date(tmpl.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => toast.info(`Preview: ${tmpl.name}`)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            title="Preview"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
          <Link href={`/templates/new?edit=${tmpl.id}`}>
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" title="Edit">
              <Edit2 className="h-3.5 w-3.5" />
            </button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger render={<button aria-label="More" />} className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
              <MoreHorizontal className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer">
                <Copy className="h-3.5 w-3.5" /> Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 text-xs cursor-pointer">
                <Zap className="h-3.5 w-3.5" /> Use in Campaign
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onDelete} className="gap-2 text-xs cursor-pointer text-destructive">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.div>
  )
}

export default function TemplatesPage() {
  const { templates, remove } = useTemplates()
  const [search, setSearch] = useState('')
  const [channelFilter, setChannelFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const totalUses = templates.reduce((s, t) => s + t.usageCount, 0)

  const stats = [
    { label: 'Total Templates', value: templates.length.toString(), icon: FileText, color: '#8b5cf6' },
    { label: 'Approved', value: templates.filter(t => t.status === 'approved').length.toString(), icon: CheckCircle, color: '#10b981' },
    { label: 'Pending Review', value: templates.filter(t => t.status === 'pending').length.toString(), icon: Clock, color: '#f59e0b' },
    { label: 'Total Uses', value: totalUses.toLocaleString(), icon: BarChart2, color: '#3b82f6' },
  ]

  const channelTabs = [
    { key: 'all', label: 'All', count: templates.length },
    { key: 'whatsapp', label: 'WhatsApp', count: templates.filter(t => t.channel === 'whatsapp').length },
    { key: 'email', label: 'Email', count: templates.filter(t => t.channel === 'email').length },
    { key: 'sms', label: 'SMS', count: templates.filter(t => t.channel === 'sms').length },
  ]

  const filtered = useMemo(() => {
    let list = [...templates]
    if (search) list = list.filter(t =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.body.toLowerCase().includes(search.toLowerCase())
    )
    if (channelFilter !== 'all') list = list.filter(t => t.channel === channelFilter)
    if (categoryFilter !== 'All') list = list.filter(t => t.category === categoryFilter)
    return list
  }, [search, channelFilter, categoryFilter])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Templates</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {templates.length} templates · {totalUses.toLocaleString()} total uses
          </p>
        </div>
        <Link href="/templates/new">
          <GradientButton className="h-9">
            <Plus className="h-4 w-4" /> New Template
          </GradientButton>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="rounded-xl border bg-card p-4 card-top-highlight">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg mb-2" style={{ background: `${s.color}15` }}>
                <Icon className="h-3.5 w-3.5" style={{ color: s.color }} />
              </div>
              <p className="text-lg font-bold">{s.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          )
        })}
      </div>

      {/* Channel tabs + search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-xl border bg-card p-1">
          {channelTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setChannelFilter(tab.key)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                channelFilter === tab.key ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
              <span className={cn('rounded-full px-1.5 py-0.5 text-[9px] font-bold', channelFilter === tab.key ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground')}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 focus-within:border-primary/60 transition-colors sm:w-56">
          <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <input
            placeholder="Search templates…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/60"
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-muted-foreground hover:text-foreground">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={cn(
              'rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
              categoryFilter === cat
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
          No templates match your filters
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((tmpl, i) => (
            <TemplateCard key={tmpl.id} tmpl={tmpl} index={i} onDelete={() => { remove(tmpl.id); toast.success('Template deleted') }} />
          ))}
        </div>
      )}
    </div>
  )
}
