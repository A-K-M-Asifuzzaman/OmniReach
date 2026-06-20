import type { Campaign } from '@/types'
import { mockCampaigns } from '@/lib/mock/campaigns'

export async function getCampaigns(_workspaceId: string): Promise<Campaign[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockCampaigns
}

export async function getCampaign(id: string): Promise<Campaign | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockCampaigns.find(c => c.id === id)
}

export async function createCampaign(data: Partial<Campaign>): Promise<Campaign> {
  await new Promise(r => setTimeout(r, 800))
  return { ...mockCampaigns[0], ...data, id: `camp_${Date.now()}` }
}

export async function updateCampaign(id: string, data: Partial<Campaign>): Promise<Campaign> {
  await new Promise(r => setTimeout(r, 500))
  const camp = mockCampaigns.find(c => c.id === id)!
  return { ...camp, ...data }
}

export async function deleteCampaign(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 400))
}

export async function launchCampaign(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 1000))
}
