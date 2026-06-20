import type { AnalyticsDataPoint } from '@/types'

export const mockAnalyticsWeekly: AnalyticsDataPoint[] = [
  { date: 'Jun 13', sent: 480, delivered: 465, opened: 310, clicked: 92, failed: 15, cancelled: 0 },
  { date: 'Jun 14', sent: 620, delivered: 608, opened: 420, clicked: 138, failed: 12, cancelled: 0 },
  { date: 'Jun 15', sent: 390, delivered: 378, opened: 210, clicked: 65, failed: 12, cancelled: 0 },
  { date: 'Jun 16', sent: 510, delivered: 499, opened: 335, clicked: 110, failed: 11, cancelled: 0 },
  { date: 'Jun 17', sent: 740, delivered: 728, opened: 512, clicked: 185, failed: 12, cancelled: 0 },
  { date: 'Jun 18', sent: 420, delivered: 411, opened: 268, clicked: 88, failed: 9, cancelled: 0 },
  { date: 'Jun 19', sent: 485, delivered: 472, opened: 305, clicked: 95, failed: 13, cancelled: 0 },
]

export const mockAnalyticsMonthly: AnalyticsDataPoint[] = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  sent: Math.floor(300 + Math.random() * 500),
  delivered: Math.floor(280 + Math.random() * 490),
  opened: Math.floor(150 + Math.random() * 300),
  clicked: Math.floor(40 + Math.random() * 120),
  failed: Math.floor(5 + Math.random() * 20),
  cancelled: Math.floor(Math.random() * 5),
}))

export const mockChannelMix = [
  { name: 'WhatsApp', value: 45, color: '#25D366' },
  { name: 'Email', value: 28, color: '#8b5cf6' },
  { name: 'SMS', value: 12, color: '#f59e0b' },
  { name: 'Instagram', value: 8, color: '#e1306c' },
  { name: 'Facebook', value: 5, color: '#1877f2' },
  { name: 'Other', value: 2, color: '#6b7280' },
]

export const mockDashboardStats = {
  messagesSent: 3645,
  messagesReceived: 1709,
  activeSessions: 1,
  totalSessions: 1,
  activeCampaigns: 2,
  walletBalance: 113.0,
  aiCreditsUsed: 420,
  aiCreditsTotal: 5000,
  totalContacts: 12840,
  totalTickets: 38,
  openTickets: 12,
  resolvedToday: 5,
  totalBookings: 94,
  activeWorkflows: 7,
  totalLeads: 284,
  totalAgents: 3,
}
