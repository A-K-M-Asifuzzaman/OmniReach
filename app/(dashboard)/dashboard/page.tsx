'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, MessageSquare, Wifi, LayoutGrid, Wallet } from 'lucide-react'
import { GreetingHeader } from '@/components/dashboard/GreetingHeader'
import { ActivityChart } from '@/components/dashboard/ActivityChart'
import { ChannelMixChart } from '@/components/dashboard/ChannelMixChart'
import { ChannelStatusGrid } from '@/components/dashboard/ChannelStatusGrid'
import { MiniKpiGrid } from '@/components/dashboard/MiniKpiGrid'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { StatCard } from '@/components/shared/StatCard'
import { mockDashboardStats } from '@/lib/mock/analytics'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
})

const statCards = [
  {
    title: 'Messages Sent',
    value: mockDashboardStats.messagesSent,
    icon: MessageCircle,
    iconColor: '#8b5cf6',
    trend: 12,
    subtitle: 'Today across all channels',
    sparkline: [2800, 3100, 2950, 3400, 3200, 3600, 3645],
  },
  {
    title: 'Messages Received',
    value: mockDashboardStats.messagesReceived,
    icon: MessageSquare,
    iconColor: '#10b981',
    trend: 8,
    subtitle: 'Inbound today',
    sparkline: [1400, 1550, 1480, 1700, 1620, 1680, 1709],
  },
  {
    title: 'Active Sessions',
    value: mockDashboardStats.activeSessions,
    suffix: `/${mockDashboardStats.totalSessions}`,
    icon: Wifi,
    iconColor: '#22d3ee',
    status: 'online' as const,
    subtitle: 'Agent sessions live',
    sparkline: [1, 1, 1, 1, 1, 1, 1],
  },
  {
    title: 'Active Campaigns',
    value: mockDashboardStats.activeCampaigns,
    icon: LayoutGrid,
    iconColor: '#d946ef',
    trend: 0,
    subtitle: '2 running, 1 scheduled',
    sparkline: [0, 0, 1, 1, 2, 2, 2],
  },
  {
    title: 'Wallet Balance',
    value: mockDashboardStats.walletBalance,
    prefix: '$',
    icon: Wallet,
    iconColor: '#f59e0b',
    subtitle: 'Available credits',
    sparkline: [63, 104.5, 104.5, 104.5, 104.5, 113, 113],
  },
]

export default function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const handleRefresh = useCallback(() => setRefreshKey(k => k + 1), [])

  return (
    <div className="space-y-6" key={refreshKey}>
      <motion.div {...fadeUp(0)}>
        <GreetingHeader onRefresh={handleRefresh} />
      </motion.div>

      <motion.div {...fadeUp(0.06)}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {statCards.map(card => (
            <StatCard
              key={card.title}
              title={card.title}
              value={card.value}
              prefix={card.prefix}
              suffix={card.suffix}
              subtitle={card.subtitle}
              icon={card.icon}
              iconColor={card.iconColor}
              trend={card.trend}
              status={card.status}
              sparkline={card.sparkline}
            />
          ))}
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.1)}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
          <ActivityChart />
          <ChannelMixChart />
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.14)}>
        <MiniKpiGrid />
      </motion.div>

      <motion.div {...fadeUp(0.18)}>
        <ChannelStatusGrid />
      </motion.div>

      <motion.div {...fadeUp(0.22)}>
        <RecentActivity />
      </motion.div>
    </div>
  )
}
