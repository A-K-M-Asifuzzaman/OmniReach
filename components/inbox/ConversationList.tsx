'use client'

import { useState } from 'react'
import { Search, Filter, MessageCircle, Mail, Globe, Camera, MessageSquare, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { mockConversations } from '@/lib/mock/conversations'
import type { Conversation } from '@/types'

const CHANNEL_CONFIG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
  telegram: { Icon: Send, color: '#0088cc', label: 'Telegram' },
}

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'pending', label: 'Pending' },
  { id: 'closed', label: 'Closed' },
] as const

function formatTime(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000)
  if (diffDays === 0) return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  if (diffDays === 1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function ConvItem({
  conv, selected, onClick,
}: { conv: Conversation; selected: boolean; onClick: () => void }) {
  const ch = CHANNEL_CONFIG[conv.channel] ?? CHANNEL_CONFIG.whatsapp
  const Icon = ch.Icon
  const initials = conv.contact?.name?.split(' ').map(n => n[0]).join('') ?? 'U'

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors border-b border-border/40 last:border-0',
        selected ? 'bg-primary/8 border-l-2 border-l-primary' : 'hover:bg-accent/50',
      )}
    >
      <div className="relative shrink-0">
        <Avatar className="h-10 w-10">
          <AvatarImage src={conv.contact?.avatar} />
          <AvatarFallback className="text-xs brand-gradient text-white font-bold">{initials}</AvatarFallback>
        </Avatar>
        <div
          className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background"
          style={{ background: ch.color }}
        >
          <Icon className="h-2 w-2 text-white" />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1">
          <p className={cn('truncate text-sm', conv.unreadCount > 0 ? 'font-bold' : 'font-medium')}>
            {conv.contact?.name}
          </p>
          <span className="shrink-0 text-[10px] text-muted-foreground">{formatTime(conv.lastMessageAt)}</span>
        </div>
        <div className="flex items-center justify-between gap-1 mt-0.5">
          <p className={cn('truncate text-xs', conv.unreadCount > 0 ? 'text-foreground/80' : 'text-muted-foreground')}>
            {conv.lastMessage}
          </p>
          {conv.unreadCount > 0 && (
            <span className="flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full brand-gradient px-1.5 text-[10px] font-bold text-white leading-none">
              {conv.unreadCount}
            </span>
          )}
        </div>
        {conv.tags && conv.tags.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {conv.tags.slice(0, 2).map(tag => (
              <span key={tag} className="rounded px-1.5 py-0.5 text-[9px] font-medium bg-primary/8 text-primary/80 border border-primary/20">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}

interface ConversationListProps {
  selectedId: string | null
  onSelect: (id: string) => void
}

export function ConversationList({ selectedId, onSelect }: ConversationListProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [channelFilter, setChannelFilter] = useState<string>('all')

  const totalUnread = mockConversations.reduce((s, c) => s + c.unreadCount, 0)

  const filtered = mockConversations.filter(c => {
    const matchSearch = !search ||
      c.contact?.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    const matchChannel = channelFilter === 'all' || c.channel === channelFilter
    return matchSearch && matchStatus && matchChannel
  })

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <div className="shrink-0 border-b px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold">Inbox</h2>
          {totalUnread > 0 && (
            <Badge className="h-5 px-1.5 text-[10px] brand-gradient border-0 text-white">
              {totalUnread} unread
            </Badge>
          )}
        </div>
        {/* Search */}
        <label className="flex items-center gap-2 rounded-lg border bg-muted/30 px-2.5 py-1.5 focus-within:border-primary/60 transition-colors">
          <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <input
            placeholder="Search conversations…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/60"
          />
        </label>
      </div>

      {/* Status filter tabs */}
      <div className="shrink-0 border-b">
        <div className="flex">
          {STATUS_TABS.map(tab => {
            const count = tab.id === 'all'
              ? mockConversations.length
              : mockConversations.filter(c => c.status === tab.id).length
            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={cn(
                  'flex-1 py-2 text-[11px] font-medium transition-colors relative',
                  statusFilter === tab.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tab.label}
                {count > 0 && (
                  <span className="ml-1 text-[9px] text-muted-foreground/60">({count})</span>
                )}
                {statusFilter === tab.id && (
                  <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 rounded-full brand-gradient" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Channel filter icons */}
      <div className="shrink-0 flex items-center gap-1 border-b px-3 py-2 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => setChannelFilter('all')}
          className={cn(
            'flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-all shrink-0',
            channelFilter === 'all' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent',
          )}
        >
          <Filter className="h-3 w-3" />
          All
        </button>
        {Object.entries(CHANNEL_CONFIG).map(([id, ch]) => {
          const Icon = ch.Icon
          return (
            <button
              key={id}
              onClick={() => setChannelFilter(channelFilter === id ? 'all' : id)}
              className={cn(
                'flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-all shrink-0',
                channelFilter === id ? 'text-white' : 'text-muted-foreground hover:bg-accent',
              )}
              style={channelFilter === id ? { background: ch.color } : undefined}
            >
              <Icon className="h-3 w-3" />
              {ch.label}
            </button>
          )
        })}
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-center px-4">
            <p className="text-sm text-muted-foreground">No conversations found</p>
          </div>
        ) : (
          filtered.map(conv => (
            <ConvItem
              key={conv.id}
              conv={conv}
              selected={selectedId === conv.id}
              onClick={() => onSelect(conv.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}
