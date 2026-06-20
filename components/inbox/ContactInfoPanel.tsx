'use client'

import Link from 'next/link'
import {
  Mail, Phone, Globe, DollarSign, Calendar, Tag,
  MessageCircle, Camera, FileText, X, ExternalLink,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Conversation } from '@/types'

const TAG_COLORS: Record<string, string> = {
  vip: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
  'repeat-buyer': 'bg-green-500/10 text-green-500 border-green-500/30',
  newsletter: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
  lead: 'bg-purple-500/10 text-purple-500 border-purple-500/30',
  sales: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30',
  churned: 'bg-red-500/10 text-red-400 border-red-400/30',
}

const CHANNEL_ICONS: Record<string, React.ElementType> = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: Camera,
}
const CHANNEL_COLORS: Record<string, string> = {
  whatsapp: '#25D366',
  email: '#8b5cf6',
  instagram: '#e1306c',
}

function InfoRow({ icon: Icon, label, value, mono }: {
  icon: React.ElementType; label: string; value: string; mono?: boolean
}) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted/50">
        <Icon className="h-3 w-3 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</p>
        <p className={cn('text-xs font-medium truncate mt-0.5', mono && 'font-mono')}>{value}</p>
      </div>
    </div>
  )
}

interface ContactInfoPanelProps {
  conversation: Conversation | undefined
  onClose?: () => void
}

export function ContactInfoPanel({ conversation, onClose }: ContactInfoPanelProps) {
  if (!conversation?.contact) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="text-xs text-muted-foreground">Select a conversation to view contact info</p>
      </div>
    )
  }

  const { contact } = conversation
  const initials = contact.name?.split(' ').map(n => n[0]).join('') ?? 'U'

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="flex h-full flex-col overflow-hidden bg-background">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b px-4 py-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Contact Info</h3>
        {onClose && (
          <button onClick={onClose} className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent transition-colors">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Avatar + name */}
        <div className="flex flex-col items-center gap-3 border-b px-4 py-5">
          <Avatar className="h-16 w-16 ring-2 ring-primary/20">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback className="text-lg brand-gradient text-white font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <p className="font-bold text-sm">{contact.name}</p>
            <p className={cn(
              'mt-1 text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 inline-block',
              contact.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground',
            )}>
              {contact.status}
            </p>
          </div>
          <Link href={`/contacts/${contact.id}`} className="flex items-center gap-1 text-xs text-primary hover:underline">
            View full profile <ExternalLink className="h-3 w-3" />
          </Link>
        </div>

        {/* LTV highlight */}
        <div className="border-b px-4 py-3">
          <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-purple-500/5 to-pink-500/5 border border-primary/20 px-3 py-2.5">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Lifetime Value</p>
              <p className="text-lg font-bold tabular-nums">${contact.totalValue?.toLocaleString()}</p>
            </div>
            <DollarSign className="h-6 w-6 text-primary/40" />
          </div>
        </div>

        {/* Details */}
        <div className="border-b px-4 py-4 space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Details</p>
          {contact.email && <InfoRow icon={Mail} label="Email" value={contact.email} />}
          {contact.phone && <InfoRow icon={Phone} label="Phone" value={contact.phone} mono />}
          {contact.createdAt && <InfoRow icon={Calendar} label="Member since" value={formatDate(contact.createdAt)} />}
          {contact.lastActivityAt && <InfoRow icon={Globe} label="Last active" value={formatDate(contact.lastActivityAt)} />}
        </div>

        {/* Tags */}
        {contact.tags && contact.tags.length > 0 && (
          <div className="border-b px-4 py-4 space-y-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1">
              <Tag className="h-3 w-3" /> Tags
            </p>
            <div className="flex flex-wrap gap-1.5">
              {contact.tags.map(tag => (
                <span key={tag} className={cn('rounded-full border px-2.5 py-0.5 text-[10px] font-semibold capitalize', TAG_COLORS[tag] ?? 'bg-muted text-muted-foreground border-border')}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Active channels */}
        {contact.channels && contact.channels.length > 0 && (
          <div className="border-b px-4 py-4 space-y-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Active channels</p>
            <div className="flex flex-wrap gap-2">
              {contact.channels.map(ch => {
                const Icon = CHANNEL_ICONS[ch] ?? Globe
                const color = CHANNEL_COLORS[ch] ?? '#6b7280'
                return (
                  <div
                    key={ch}
                    className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium capitalize"
                    style={{ color, borderColor: `${color}40`, background: `${color}10` }}
                  >
                    <Icon className="h-3 w-3" />
                    {ch}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Notes */}
        {contact.notes && (
          <div className="border-b px-4 py-4 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1">
              <FileText className="h-3 w-3" /> Notes
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed bg-muted/30 rounded-lg p-2.5">
              {contact.notes}
            </p>
          </div>
        )}

        {/* Quick actions */}
        <div className="px-4 py-4 space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Quick Actions</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Add to Campaign', href: '/campaigns' },
              { label: 'Add to Segment', href: '/contacts' },
              { label: 'Create Ticket', href: '/inbox' },
              { label: 'View Orders', href: '/ecommerce' },
            ].map(action => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center justify-center rounded-lg border bg-muted/20 px-2 py-2 text-[10px] font-medium text-center hover:bg-accent hover:border-primary/30 transition-colors leading-tight"
              >
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
