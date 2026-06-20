'use client'

import { cn } from '@/lib/utils'
import { MessageCircle, Mail, Globe, Camera, MessageSquare, Phone } from 'lucide-react'
import { SectionCard } from '@/components/shared/SectionCard'
import Link from 'next/link'

const channels = [
  {
    id: 'wa_marketing',
    name: 'WhatsApp Marketing',
    icon: MessageCircle,
    color: '#25D366',
    href: '/settings?section=channels',
    health: 98,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '1,240',
    stat2Label: 'In queue',
    stat2Value: '12',
  },
  {
    id: 'wa_official',
    name: 'WhatsApp Official',
    icon: MessageCircle,
    color: '#128c7e',
    href: '/settings?section=channels',
    health: 100,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '580',
    stat2Label: 'In queue',
    stat2Value: '2',
  },
  {
    id: 'email',
    name: 'Email Marketing',
    icon: Mail,
    color: '#8b5cf6',
    href: '/settings?section=channels',
    health: 95,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '2,840',
    stat2Label: 'Bounced',
    stat2Value: '45',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: Globe,
    color: '#1877f2',
    href: '/settings?section=channels',
    health: 87,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '320',
    stat2Label: 'In queue',
    stat2Value: '8',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Camera,
    color: '#e1306c',
    href: '/settings?section=channels',
    health: 92,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '480',
    stat2Label: 'In queue',
    stat2Value: '18',
  },
  {
    id: 'sms',
    name: 'Bulk SMS',
    icon: MessageSquare,
    color: '#f59e0b',
    href: '/settings?section=channels',
    health: 100,
    connected: true,
    stat1Label: 'Sent today',
    stat1Value: '1,850',
    stat2Label: 'Failed',
    stat2Value: '0',
  },
]

function ChannelCard({ ch }: { ch: typeof channels[0] }) {
  const Icon = ch.icon
  const healthColor = ch.health >= 95 ? '#10b981' : ch.health >= 85 ? '#f59e0b' : '#ef4444'

  return (
    <Link
      href={ch.href}
      className="group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg card-top-highlight"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ background: `${ch.color}18` }}
          >
            <Icon className="h-4 w-4" style={{ color: ch.color }} />
          </div>
          <span className="text-xs font-semibold leading-tight">{ch.name}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className="relative flex h-2 w-2"
          >
            {ch.connected && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            )}
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ background: ch.connected ? '#10b981' : '#ef4444' }}
            />
          </span>
          <span className={cn('text-[10px] font-medium', ch.connected ? 'text-green-500' : 'text-red-400')}>
            {ch.connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Health bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground">Health</span>
          <span className="text-[10px] font-bold" style={{ color: healthColor }}>{ch.health}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-border/40">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${ch.health}%`, background: healthColor }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center divide-x divide-border/50">
        <div className="flex-1 pr-3">
          <p className="text-[10px] text-muted-foreground">{ch.stat1Label}</p>
          <p className="text-sm font-bold tabular-nums">{ch.stat1Value}</p>
        </div>
        <div className="flex-1 pl-3">
          <p className="text-[10px] text-muted-foreground">{ch.stat2Label}</p>
          <p className="text-sm font-bold tabular-nums">{ch.stat2Value}</p>
        </div>
      </div>
    </Link>
  )
}

export function ChannelStatusGrid() {
  const connected = channels.filter(c => c.connected).length
  return (
    <SectionCard
      title="Channel Status"
      description={`${connected}/${channels.length} channels connected`}
      action={
        <Link href="/settings?section=channels" className="text-xs text-primary hover:underline">
          Manage
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map(ch => <ChannelCard key={ch.id} ch={ch} />)}
      </div>
    </SectionCard>
  )
}
