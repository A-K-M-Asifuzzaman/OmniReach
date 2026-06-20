'use client'

import Link from 'next/link'
import { Users, Ticket, CalendarCheck, Zap, TrendingUp, Contact } from 'lucide-react'
import { mockDashboardStats } from '@/lib/mock/analytics'
import { cn } from '@/lib/utils'

const kpis = [
  {
    label: 'Agents Online',
    value: `${mockDashboardStats.totalAgents}/${mockDashboardStats.totalAgents}`,
    sub: 'All available',
    icon: Users,
    color: '#10b981',
    href: '/settings/team',
  },
  {
    label: 'Open Tickets',
    value: String(mockDashboardStats.openTickets),
    sub: `${mockDashboardStats.resolvedToday} resolved today`,
    icon: Ticket,
    color: '#f59e0b',
    href: '/inbox',
  },
  {
    label: 'Bookings Today',
    value: String(mockDashboardStats.totalBookings),
    sub: '+6 since yesterday',
    icon: CalendarCheck,
    color: '#6366f1',
    href: '/ecommerce',
  },
  {
    label: 'Active Workflows',
    value: String(mockDashboardStats.activeWorkflows),
    sub: '2 triggered today',
    icon: Zap,
    color: '#d946ef',
    href: '/automations',
  },
  {
    label: 'New Leads',
    value: String(mockDashboardStats.totalLeads),
    sub: '+18 this week',
    icon: TrendingUp,
    color: '#8b5cf6',
    href: '/contacts',
  },
  {
    label: 'Total Contacts',
    value: mockDashboardStats.totalContacts.toLocaleString(),
    sub: '+124 this month',
    icon: Contact,
    color: '#0088cc',
    href: '/contacts',
  },
]

export function MiniKpiGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {kpis.map(kpi => {
        const Icon = kpi.icon
        return (
          <Link
            key={kpi.label}
            href={kpi.href}
            className={cn(
              'group flex flex-col gap-2 rounded-xl border bg-card p-4 transition-all duration-150',
              'hover:-translate-y-0.5 hover:shadow-md card-top-highlight',
            )}
          >
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: `${kpi.color}15` }}
            >
              <Icon className="h-4 w-4" style={{ color: kpi.color }} />
            </div>
            <div>
              <p className="text-lg font-bold tabular-nums leading-tight">{kpi.value}</p>
              <p className="text-[10px] font-medium text-foreground/70 leading-tight mt-0.5">{kpi.label}</p>
              <p className="text-[10px] text-muted-foreground mt-1 leading-tight">{kpi.sub}</p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
