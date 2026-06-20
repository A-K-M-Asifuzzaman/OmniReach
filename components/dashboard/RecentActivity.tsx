'use client'

import Link from 'next/link'
import { MessageCircle, Mail, Camera, ArrowRight, UserMinus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionCard } from '@/components/shared/SectionCard'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { mockOrders } from '@/lib/mock/tickets'
import { mockTickets } from '@/lib/mock/tickets'

const ORDER_STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-blue-500/10 text-blue-500',
  shipped: 'bg-amber-500/10 text-amber-500',
  delivered: 'bg-green-500/10 text-green-500',
  cancelled: 'bg-red-500/10 text-red-400',
  pending: 'bg-muted text-muted-foreground',
}

const TICKET_PRIORITY_STYLES: Record<string, string> = {
  urgent: 'bg-red-500/10 text-red-500',
  high: 'bg-orange-500/10 text-orange-500',
  medium: 'bg-amber-500/10 text-amber-500',
  low: 'bg-muted text-muted-foreground',
}

const TICKET_STATUS_STYLES: Record<string, string> = {
  open: 'bg-blue-500/10 text-blue-500',
  pending: 'bg-amber-500/10 text-amber-500',
  resolved: 'bg-green-500/10 text-green-500',
  closed: 'bg-muted text-muted-foreground',
}

const channelIcon: Record<string, React.ElementType> = {
  whatsapp: MessageCircle,
  email: Mail,
  instagram: Camera,
}
const channelColor: Record<string, string> = {
  whatsapp: '#25D366',
  email: '#8b5cf6',
  instagram: '#e1306c',
}

const optOuts = [
  { id: '1', name: 'Carlos Mendez', phone: '+52 55 1234 5678', date: 'Jun 18', reason: 'User blocked' },
  { id: '2', name: 'Sara Wilson', phone: '+1 202 555 0149', date: 'Jun 17', reason: 'STOP keyword' },
  { id: '3', name: 'Ali Hassan', phone: '+971 50 123 4567', date: 'Jun 15', reason: 'Opted out via link' },
  { id: '4', name: 'Maria Garcia', phone: '+34 612 345 678', date: 'Jun 14', reason: 'User blocked' },
]

export function RecentActivity() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Recent Orders */}
      <SectionCard
        title="Recent Orders"
        description={`${mockOrders.length} latest orders`}
        action={<Link href="/ecommerce" className="text-xs text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></Link>}
      >
        <div className="space-y-3">
          {mockOrders.map(order => {
            const Icon = channelIcon[order.channel] ?? MessageCircle
            const color = channelColor[order.channel] ?? '#8b5cf6'
            return (
              <div key={order.id} className="flex items-center gap-3 rounded-lg border bg-muted/20 p-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarImage src={order.contact?.avatar} />
                  <AvatarFallback className="text-[10px] brand-gradient text-white font-bold">
                    {order.contact?.name?.split(' ').map(n => n[0]).join('') ?? 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{order.contact?.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Icon className="h-2.5 w-2.5 shrink-0" style={{ color }} />
                    <p className="text-[10px] text-muted-foreground truncate">#{order.id.replace('ord_', '')}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold">${order.total.toFixed(0)}</p>
                  <span className={cn('mt-0.5 inline-block rounded-md px-1.5 py-0.5 text-[9px] font-semibold capitalize', ORDER_STATUS_STYLES[order.status])}>
                    {order.status}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </SectionCard>

      {/* WhatsApp Opt-outs */}
      <SectionCard
        title="WhatsApp Opt-outs"
        description="Recent unsubscribes"
        action={<Link href="/contacts" className="text-xs text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></Link>}
      >
        <div className="space-y-3">
          {optOuts.map(o => (
            <div key={o.id} className="flex items-start gap-3 rounded-lg border bg-muted/20 p-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/10">
                <UserMinus className="h-3.5 w-3.5 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate">{o.name}</p>
                <p className="text-[10px] text-muted-foreground">{o.phone}</p>
                <p className="text-[10px] text-red-400/80 mt-0.5">{o.reason}</p>
              </div>
              <span className="shrink-0 text-[10px] text-muted-foreground">{o.date}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Support Tickets */}
      <SectionCard
        title="Support Tickets"
        description="Recent open tickets"
        action={<Link href="/inbox" className="text-xs text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></Link>}
      >
        <div className="space-y-3">
          {mockTickets.map(ticket => (
            <div key={ticket.id} className="flex items-start gap-3 rounded-lg border bg-muted/20 p-3">
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src={ticket.contact?.avatar} />
                <AvatarFallback className="text-[10px] brand-gradient text-white font-bold">
                  {ticket.contact?.name?.split(' ').map(n => n[0]).join('') ?? 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold leading-tight line-clamp-2">{ticket.subject}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{ticket.contact?.name}</p>
                <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span className={cn('rounded-md px-1.5 py-0.5 text-[9px] font-semibold capitalize', TICKET_PRIORITY_STYLES[ticket.priority])}>
                    {ticket.priority}
                  </span>
                  <span className={cn('rounded-md px-1.5 py-0.5 text-[9px] font-semibold capitalize', TICKET_STATUS_STYLES[ticket.status])}>
                    {ticket.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
