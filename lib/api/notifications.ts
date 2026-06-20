import type { Notification } from '@/types'
import { mockNotifications } from '@/lib/mock/tickets'

export async function getNotifications(_workspaceId: string): Promise<Notification[]> {
  await new Promise(r => setTimeout(r, 200))
  return mockNotifications
}

export async function markNotificationRead(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 200))
}

export async function markAllNotificationsRead(_workspaceId: string): Promise<void> {
  await new Promise(r => setTimeout(r, 300))
}
