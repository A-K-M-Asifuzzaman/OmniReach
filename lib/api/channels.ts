import type { Channel } from '@/types'
import { mockChannels } from '@/lib/mock/channels'

export async function getChannels(_workspaceId: string): Promise<Channel[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockChannels
}

export async function getChannel(id: string): Promise<Channel | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockChannels.find(c => c.id === id)
}

export async function connectChannel(_type: string, _config: Record<string, unknown>): Promise<Channel> {
  await new Promise(r => setTimeout(r, 1500))
  return mockChannels[0]
}

export async function disconnectChannel(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 500))
}
