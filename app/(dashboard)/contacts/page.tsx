'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Search, Upload, Download, MoreHorizontal, MessageCircle,
  Trash2, Tag, Mail, MessageSquare, Globe, Camera, Send,
  Users, TrendingUp, UserCheck, DollarSign, ChevronUp, ChevronDown,
  X, Filter,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from '@/components/shared/GradientButton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useContacts } from '@/lib/hooks/useContacts'
import { mockSegments } from '@/lib/mock/contacts'
import type { Contact } from '@/types'

const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366' },
  email: { Icon: Mail, color: '#8b5cf6' },
  sms: { Icon: MessageSquare, color: '#f59e0b' },
  facebook: { Icon: Globe, color: '#1877f2' },
  instagram: { Icon: Camera, color: '#e1306c' },
  telegram: { Icon: Send, color: '#0088cc' },
}

const TAG_COLORS: Record<string, string> = {
  vip: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
  'repeat-buyer': 'bg-green-500/10 text-green-500 border-green-500/30',
  newsletter: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
  lead: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  churned: 'bg-red-500/10 text-red-400 border-red-400/30',
  'at-risk': 'bg-orange-500/10 text-orange-500 border-orange-500/30',
}

type SortKey = 'name' | 'totalValue' | 'lastActivityAt'
type SortDir = 'asc' | 'desc'

function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 30) return `${days}d ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function SortIcon({ col, sortBy, dir }: { col: SortKey; sortBy: SortKey; dir: SortDir }) {
  if (col !== sortBy) return <ChevronUp className="h-3 w-3 text-muted-foreground/30" />
  return dir === 'asc' ? <ChevronUp className="h-3 w-3 text-primary" /> : <ChevronDown className="h-3 w-3 text-primary" />
}

function ContactRow({
  contact, selected, onToggle, onDelete,
}: { contact: Contact; selected: boolean; onToggle: () => void; onDelete: () => void }) {
  const initials = contact.name.split(' ').map(n => n[0]).join('')

  return (
    <tr className={cn('border-b border-border/40 last:border-0 transition-colors group', selected ? 'bg-primary/5' : 'hover:bg-accent/30')}>
      <td className="py-3 pl-4 pr-2">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="h-3.5 w-3.5 rounded border-border accent-primary cursor-pointer"
        />
      </td>
      <td className="py-3 px-3">
        <Link href={`/contacts/${contact.id}`} className="flex items-center gap-3 group/link">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback className="text-xs brand-gradient text-white font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold group-hover/link:text-primary transition-colors truncate">{contact.name}</p>
            <p className="text-[11px] text-muted-foreground truncate">{contact.email}</p>
          </div>
        </Link>
      </td>
      <td className="hidden sm:table-cell py-3 px-3">
        <div className="flex flex-wrap gap-1">
          {contact.tags.map(tag => (
            <span key={tag} className={cn('rounded-full border px-1.5 py-0.5 text-[9px] font-semibold capitalize', TAG_COLORS[tag] ?? 'bg-muted text-muted-foreground border-border')}>
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className="hidden md:table-cell py-3 px-3">
        <div className="flex items-center gap-1.5">
          {contact.channels.slice(0, 3).map(ch => {
            const cfg = CHANNEL_CFG[ch]
            if (!cfg) return null
            const Icon = cfg.Icon
            return (
              <div key={ch} className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: `${cfg.color}18` }}>
                <Icon className="h-3 w-3" style={{ color: cfg.color }} />
              </div>
            )
          })}
        </div>
      </td>
      <td className="hidden lg:table-cell py-3 px-3 text-sm font-semibold tabular-nums">
        ${contact.totalValue?.toLocaleString() ?? 0}
      </td>
      <td className="hidden lg:table-cell py-3 px-3 text-xs text-muted-foreground">
        {contact.lastActivityAt ? formatRelative(contact.lastActivityAt) : '—'}
      </td>
      <td className="hidden sm:table-cell py-3 px-3">
        <span className={cn(
          'rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide',
          contact.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground',
        )}>
          {contact.status}
        </span>
      </td>
      <td className="py-3 pl-3 pr-4">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/inbox`}>
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors" title="Message">
              <MessageCircle className="h-3.5 w-3.5" />
            </button>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger render={<button />} className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
              <MoreHorizontal className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem render={<Link href={`/contacts/${contact.id}`} />} className="text-xs gap-2 cursor-pointer">View profile</DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                <Tag className="h-3.5 w-3.5" /> Add tag
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                <Mail className="h-3.5 w-3.5" /> Send campaign
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onDelete} className="text-xs gap-2 cursor-pointer text-destructive">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}

export default function ContactsPage() {
  const { contacts, loading, remove } = useContacts()
  const [search, setSearch] = useState('')
  const [segmentId, setSegmentId] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<SortKey>('lastActivityAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)

  const totalLTV = contacts.reduce((s, c) => s + (c.totalValue ?? 0), 0)

  const stats = [
    { label: 'Total Contacts', value: contacts.length.toLocaleString(), icon: Users, color: '#8b5cf6' },
    { label: 'Active', value: contacts.filter(c => c.status === 'active').length.toString(), icon: UserCheck, color: '#10b981' },
    { label: 'Segments', value: mockSegments.length.toString(), icon: Filter, color: '#3b82f6' },
    { label: 'Total LTV', value: `$${totalLTV.toLocaleString()}`, icon: DollarSign, color: '#f59e0b' },
  ]

  const handleSort = (key: SortKey) => {
    if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(key); setSortDir('asc') }
  }

  const filtered = useMemo(() => {
    let list = [...contacts]
    if (search) list = list.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.phone?.includes(search)
    )
    if (segmentId !== 'all') list = list.filter(c => c.segments?.includes(segmentId))
    if (statusFilter !== 'all') list = list.filter(c => c.status === statusFilter)
    list.sort((a, b) => {
      let av: number | string = 0, bv: number | string = 0
      if (sortBy === 'name') { av = a.name; bv = b.name }
      else if (sortBy === 'totalValue') { av = a.totalValue ?? 0; bv = b.totalValue ?? 0 }
      else if (sortBy === 'lastActivityAt') { av = a.lastActivityAt ?? ''; bv = b.lastActivityAt ?? '' }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [search, segmentId, statusFilter, sortBy, sortDir])

  const allSelected = filtered.length > 0 && filtered.every(c => selected.has(c.id))
  const toggleAll = () => {
    if (allSelected) setSelected(new Set())
    else setSelected(new Set(filtered.map(c => c.id)))
  }
  const toggleOne = (id: string) => {
    setSelected(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  const bulkAction = async (label: string) => {
    if (label === 'Delete') {
      await Promise.all([...selected].map(id => remove(id)))
      toast.success(`Deleted ${selected.size} contacts`)
    } else {
      toast.success(`${label} applied to ${selected.size} contacts`)
    }
    setSelected(new Set())
  }

  const handleDelete = async (id: string) => {
    await remove(id)
    toast.success('Contact deleted')
    setSelected(prev => { const n = new Set(prev); n.delete(id); return n })
  }

  const TH = ({ col, label, className }: { col?: SortKey; label: string; className?: string }) => (
    <th
      onClick={col ? () => handleSort(col) : undefined}
      className={cn(
        'py-3 text-left text-[10px] font-semibold uppercase tracking-wide text-muted-foreground select-none',
        col && 'cursor-pointer hover:text-foreground transition-colors',
        className,
      )}
    >
      <div className="flex items-center gap-1">
        {label}
        {col && <SortIcon col={col} sortBy={sortBy} dir={sortDir} />}
      </div>
    </th>
  )

  return (
    <div className="flex gap-5 h-full">
      {/* Segments sidebar */}
      <div className="hidden lg:flex w-52 shrink-0 flex-col gap-1 pt-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2 mb-1">Segments</p>
        <button
          onClick={() => setSegmentId('all')}
          className={cn('flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors', segmentId === 'all' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}
        >
          <div className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> All Contacts</div>
          <span className="text-[10px] font-bold">{contacts.length.toLocaleString()}</span>
        </button>
        {mockSegments.map(seg => (
          <button
            key={seg.id}
            onClick={() => setSegmentId(seg.id)}
            className={cn('flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors', segmentId === seg.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground')}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="h-2 w-2 shrink-0 rounded-full brand-gradient" />
              <span className="truncate">{seg.name}</span>
            </div>
            <span className="shrink-0 text-[10px] font-bold ml-1">{seg.contactCount}</span>
          </button>
        ))}
        <div className="h-px bg-border/40 my-2" />
        <button className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-primary hover:bg-primary/5 transition-colors font-medium">
          <Plus className="h-3.5 w-3.5" /> New Segment
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 min-w-0 space-y-5">
        {/* Page header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Contacts</h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {contacts.length.toLocaleString()} contacts · {mockSegments.length} segments
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toast.info('Import CSV coming soon')} className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors">
              <Upload className="h-3.5 w-3.5" /> Import
            </button>
            <button onClick={() => toast.success('Exporting contacts…')} className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors">
              <Download className="h-3.5 w-3.5" /> Export
            </button>
            <GradientButton className="h-8 px-3 text-xs">
              <Plus className="h-3.5 w-3.5" /> Add Contact
            </GradientButton>
          </div>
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

        {/* Table card */}
        <div className="rounded-xl border bg-card overflow-hidden card-top-highlight">
          {/* Toolbar */}
          <div className="flex flex-col gap-2 border-b px-4 py-3 sm:flex-row sm:items-center">
            <label className="flex flex-1 items-center gap-2 rounded-lg border bg-background px-2.5 py-1.5 focus-within:border-primary/60 transition-colors sm:max-w-64">
              <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <input
                placeholder="Search contacts…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/60"
              />
              {search && (
                <button onClick={() => setSearch('')} className="text-muted-foreground hover:text-foreground shrink-0">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>

            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="h-8 rounded-lg border bg-background px-2.5 text-xs outline-none focus:border-primary/60 transition-colors"
              >
                <option value="all">All status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="blocked">Blocked</option>
              </select>
              <span className="text-xs text-muted-foreground">{filtered.length} contacts</span>
            </div>
          </div>

          {/* Bulk actions */}
          <AnimatePresence>
            {selected.size > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-3 border-b bg-primary/5 px-4 py-2.5">
                  <span className="text-xs font-semibold text-primary">{selected.size} selected</span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { label: 'Send Campaign', icon: Mail },
                      { label: 'Add Tag', icon: Tag },
                      { label: 'Export', icon: Download },
                    ].map(a => {
                      const Icon = a.icon
                      return (
                        <button key={a.label} onClick={() => bulkAction(a.label)} className="flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 text-xs font-medium hover:bg-accent transition-colors">
                          <Icon className="h-3 w-3" /> {a.label}
                        </button>
                      )
                    })}
                    <button onClick={() => bulkAction('Delete')} className="flex items-center gap-1.5 rounded-md bg-destructive/10 border border-destructive/20 px-2 py-1 text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors">
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                  <button onClick={() => setSelected(new Set())} className="ml-auto text-muted-foreground hover:text-foreground transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/20">
                  <th className="py-3 pl-4 pr-2">
                    <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-3.5 w-3.5 rounded border-border accent-primary cursor-pointer" />
                  </th>
                  <TH col="name" label="Contact" className="pl-3 pr-3" />
                  <TH label="Tags" className="hidden sm:table-cell px-3" />
                  <TH label="Channels" className="hidden md:table-cell px-3" />
                  <TH col="totalValue" label="LTV" className="hidden lg:table-cell px-3" />
                  <TH col="lastActivityAt" label="Last Active" className="hidden lg:table-cell px-3" />
                  <TH label="Status" className="hidden sm:table-cell px-3" />
                  <th className="py-3 pl-3 pr-4" />
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} className="py-16 text-center text-sm text-muted-foreground">No contacts match your search</td></tr>
                ) : (
                  filtered.map(contact => (
                    <ContactRow
                      key={contact.id}
                      contact={contact}
                      selected={selected.has(contact.id)}
                      onToggle={() => toggleOne(contact.id)}
                      onDelete={() => handleDelete(contact.id)}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t px-4 py-3">
            <p className="text-xs text-muted-foreground">
              {loading ? 'Loading…' : `Showing ${filtered.length} of ${contacts.length} contacts`}
            </p>
            <p className="text-xs text-muted-foreground">Page 1 of 1</p>
          </div>
        </div>
      </div>
    </div>
  )
}
