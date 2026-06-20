import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft, MessageCircle, Mail, MessageSquare, Globe, Camera, Send,
  Edit3, UserMinus, DollarSign, ShoppingBag, Calendar, Phone, AtSign,
  Tag, Clock, Package, Ticket, Zap, FileText, Plus,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { SectionCard } from '@/components/shared/SectionCard'
import { mockContacts, mockSegments } from '@/lib/mock/contacts'

const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
  telegram: { Icon: Send, color: '#0088cc', label: 'Telegram' },
}

const TAG_COLORS: Record<string, string> = {
  vip: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
  'repeat-buyer': 'bg-green-500/10 text-green-500 border-green-500/30',
  newsletter: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
  lead: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  churned: 'bg-red-500/10 text-red-400 border-red-400/30',
  'at-risk': 'bg-orange-500/10 text-orange-500 border-orange-500/30',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function formatShort(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

type TimelineEvent = {
  id: string
  type: 'message' | 'campaign' | 'order' | 'ticket' | 'note' | 'automation' | 'created'
  title: string
  description?: string
  date: string
  icon: React.ElementType
  iconColor: string
  iconBg: string
}

function generateTimeline(contactId: string, totalValue: number, channels: string[], createdAt: string): TimelineEvent[] {
  const events: TimelineEvent[] = []
  const now = new Date('2024-06-20T00:00:00Z').getTime()

  if (totalValue > 0) {
    events.push({
      id: 'ev1', type: 'order', icon: Package, iconColor: '#f59e0b', iconBg: 'bg-amber-500/10',
      title: 'Order placed', description: `Order #${Math.floor(Math.random() * 10000) + 1000} · $${Math.floor(totalValue * 0.6).toLocaleString()} via WhatsApp`,
      date: new Date(now - 2 * 86400000).toISOString(),
    })
  }

  if (channels.includes('whatsapp') || channels.includes('email')) {
    events.push({
      id: 'ev2', type: 'campaign', icon: Zap, iconColor: '#8b5cf6', iconBg: 'bg-purple-500/10',
      title: 'Campaign delivered', description: 'Summer Sale — WhatsApp · Opened, clicked',
      date: new Date(now - 3 * 86400000).toISOString(),
    })
  }

  events.push({
    id: 'ev3', type: 'message', icon: MessageCircle, iconColor: '#25D366', iconBg: 'bg-green-500/10',
    title: 'Message received', description: `"When will my order arrive?" via ${channels[0] ?? 'WhatsApp'}`,
    date: new Date(now - 3 * 86400000 - 3600000).toISOString(),
  })

  if (totalValue > 1000) {
    events.push({
      id: 'ev4', type: 'order', icon: Package, iconColor: '#f59e0b', iconBg: 'bg-amber-500/10',
      title: 'Order placed', description: `Order #${Math.floor(Math.random() * 10000) + 1000} · $${Math.floor(totalValue * 0.4).toLocaleString()} via Email`,
      date: new Date(now - 15 * 86400000).toISOString(),
    })
  }

  events.push({
    id: 'ev5', type: 'automation', icon: Zap, iconColor: '#d946ef', iconBg: 'bg-pink-500/10',
    title: 'Automation triggered', description: 'Welcome Flow — Step 1: WhatsApp greeting sent',
    date: new Date(now - 30 * 86400000).toISOString(),
  })

  events.push({
    id: 'ev6', type: 'ticket', icon: Ticket, iconColor: '#3b82f6', iconBg: 'bg-blue-500/10',
    title: 'Support ticket created', description: '#TKT-342 · "Need help with my account" · Resolved',
    date: new Date(now - 45 * 86400000).toISOString(),
  })

  events.push({
    id: 'ev7', type: 'created', icon: FileText, iconColor: '#6b7280', iconBg: 'bg-muted',
    title: 'Contact created',
    date: createdAt,
  })

  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export default function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const contact = mockContacts.find(c => c.id === id)
  if (!contact) notFound()

  const initials = contact.name.split(' ').map(n => n[0]).join('')
  const segments = mockSegments.filter(s => contact.segments?.includes(s.id))
  const timeline = generateTimeline(contact.id, contact.totalValue ?? 0, contact.channels, contact.createdAt)

  const metrics = [
    { label: 'Total LTV', value: `$${(contact.totalValue ?? 0).toLocaleString()}`, icon: DollarSign, color: '#8b5cf6' },
    { label: 'Orders', value: contact.totalValue ? Math.max(1, Math.floor((contact.totalValue ?? 0) / 600)).toString() : '0', icon: ShoppingBag, color: '#f59e0b' },
    { label: 'Messages', value: Math.floor(Math.random() * 40 + 5).toString(), icon: MessageCircle, color: '#25D366' },
    { label: 'Since', value: new Date(contact.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), icon: Calendar, color: '#3b82f6' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/contacts" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/contacts" className="hover:text-foreground transition-colors">Contacts</Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{contact.name}</span>
        </div>
      </div>

      {/* Hero card */}
      <div className="rounded-xl border bg-card overflow-hidden card-top-highlight">
        {/* Purple stripe */}
        <div className="h-20 brand-gradient opacity-20" />
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:gap-5">
          <Avatar className="-mt-10 h-20 w-20 border-4 border-card shrink-0 shadow-lg">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback className="text-2xl font-bold brand-gradient text-white">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold">{contact.name}</h1>
                <span className={cn(
                  'rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide',
                  contact.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground',
                )}>
                  {contact.status}
                </span>
                {contact.tags.map(tag => (
                  <span key={tag} className={cn('rounded-full border px-1.5 py-0.5 text-[9px] font-semibold capitalize', TAG_COLORS[tag] ?? 'bg-muted text-muted-foreground border-border')}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{contact.email}</p>
              <p className="text-xs text-muted-foreground">{contact.phone}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/inbox">
                <button className="flex h-8 items-center gap-1.5 rounded-lg brand-gradient px-3 text-xs font-semibold text-white hover:opacity-90 transition-opacity shadow-sm">
                  <MessageCircle className="h-3.5 w-3.5" /> Message
                </button>
              </Link>
              <Link href="/campaigns/new">
                <button className="flex h-8 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-accent transition-colors">
                  <Zap className="h-3.5 w-3.5 text-purple-400" /> Campaign
                </button>
              </Link>
              <button className="flex h-8 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-accent transition-colors">
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </button>
              <button className="flex h-8 items-center gap-1.5 rounded-lg border border-destructive/30 bg-card px-3 text-xs font-medium text-destructive hover:bg-destructive/5 transition-colors">
                <UserMinus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map(m => {
          const Icon = m.icon
          return (
            <div key={m.label} className="rounded-xl border bg-card p-4 card-top-highlight">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg mb-2" style={{ background: `${m.color}15` }}>
                <Icon className="h-3.5 w-3.5" style={{ color: m.color }} />
              </div>
              <p className="text-lg font-bold">{m.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{m.label}</p>
            </div>
          )
        })}
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Contact details */}
        <div className="space-y-4 lg:col-span-1">
          <SectionCard title="Contact details">
            <div className="space-y-3">
              {[
                { icon: AtSign, label: 'Email', value: contact.email },
                { icon: Phone, label: 'Phone', value: contact.phone ?? '—' },
                { icon: Calendar, label: 'Created', value: formatDate(contact.createdAt) },
                { icon: Clock, label: 'Last active', value: contact.lastActivityAt ? formatDate(contact.lastActivityAt) : '—' },
              ].map(row => {
                const Icon = row.icon
                return (
                  <div key={row.label} className="flex items-start gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{row.label}</p>
                      <p className="text-xs font-medium truncate mt-0.5">{row.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </SectionCard>

          {/* Channels */}
          <SectionCard title="Active channels">
            <div className="space-y-2">
              {contact.channels.map(ch => {
                const cfg = CHANNEL_CFG[ch]
                if (!cfg) return null
                const Icon = cfg.Icon
                return (
                  <div key={ch} className="flex items-center gap-2.5 rounded-lg border bg-muted/20 p-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: `${cfg.color}15` }}>
                      <Icon className="h-4 w-4" style={{ color: cfg.color }} />
                    </div>
                    <p className="text-xs font-semibold">{cfg.label}</p>
                    <span className="ml-auto rounded-full bg-green-500/10 px-1.5 py-0.5 text-[9px] font-bold text-green-500">Active</span>
                  </div>
                )
              })}
            </div>
          </SectionCard>

          {/* Segments */}
          <SectionCard title="Segments" action={
            <button className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
              <Plus className="h-3.5 w-3.5" />
            </button>
          }>
            {segments.length === 0 ? (
              <p className="text-xs text-muted-foreground">Not in any segment</p>
            ) : (
              <div className="space-y-1.5">
                {segments.map(seg => (
                  <div key={seg.id} className="flex items-center gap-2 rounded-lg border px-2.5 py-2">
                    <div className="h-2 w-2 shrink-0 rounded-full brand-gradient" />
                    <p className="text-xs font-medium truncate">{seg.name}</p>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>

          {/* Notes */}
          <SectionCard title="Notes" action={<button className="text-xs text-primary hover:underline">Edit</button>}>
            {contact.notes ? (
              <p className="text-xs text-muted-foreground leading-relaxed">{contact.notes}</p>
            ) : (
              <p className="text-xs text-muted-foreground">No notes yet. Click Edit to add one.</p>
            )}
          </SectionCard>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-2">
          <SectionCard
            title="Activity timeline"
            description={`${timeline.length} events`}
          >
            <div className="relative space-y-0">
              {timeline.map((event, i) => {
                const Icon = event.icon
                const isLast = i === timeline.length - 1
                return (
                  <div key={event.id} className="flex gap-3">
                    {/* Timeline line + icon */}
                    <div className="flex flex-col items-center">
                      <div className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full', event.iconBg)}>
                        <Icon className="h-3.5 w-3.5" style={{ color: event.iconColor }} />
                      </div>
                      {!isLast && <div className="my-1 w-px flex-1 bg-border/50 min-h-[24px]" />}
                    </div>

                    {/* Content */}
                    <div className={cn('flex-1 min-w-0 pb-4', isLast && 'pb-0')}>
                      <div className="flex flex-wrap items-start gap-2 justify-between">
                        <p className="text-xs font-semibold">{event.title}</p>
                        <p className="text-[10px] text-muted-foreground shrink-0">{formatShort(event.date)} · {formatTime(event.date)}</p>
                      </div>
                      {event.description && (
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{event.description}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
