import type { AnalyticsDataPoint } from '@/types'
import { mockAnalyticsWeekly, mockAnalyticsMonthly, mockDashboardStats, mockChannelMix } from '@/lib/mock/analytics'

export type TimeRange = '7d' | '30d' | '90d'

export async function getAnalytics(_workspaceId: string, range: TimeRange = '7d'): Promise<AnalyticsDataPoint[]> {
  await new Promise(r => setTimeout(r, 400))
  if (range === '7d') return mockAnalyticsWeekly
  return mockAnalyticsMonthly
}

export async function getDashboardStats(_workspaceId: string) {
  await new Promise(r => setTimeout(r, 300))
  return mockDashboardStats
}

export async function getChannelMix(_workspaceId: string) {
  await new Promise(r => setTimeout(r, 300))
  return mockChannelMix
}
