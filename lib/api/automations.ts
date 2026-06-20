import type { Automation } from '@/types'
import { mockAutomations } from '@/lib/mock/automations'

export async function getAutomations(_workspaceId: string): Promise<Automation[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockAutomations
}

export async function getAutomation(id: string): Promise<Automation | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockAutomations.find(a => a.id === id)
}

export async function createAutomation(data: Partial<Automation>): Promise<Automation> {
  await new Promise(r => setTimeout(r, 700))
  return { ...mockAutomations[0], ...data, id: `auto_${Date.now()}` }
}

export async function updateAutomation(id: string, data: Partial<Automation>): Promise<Automation> {
  await new Promise(r => setTimeout(r, 500))
  const auto = mockAutomations.find(a => a.id === id)!
  return { ...auto, ...data }
}

export async function toggleAutomation(id: string, active: boolean): Promise<void> {
  await new Promise(r => setTimeout(r, 400))
  console.log(`Automation ${id} is now ${active ? 'active' : 'inactive'}`)
}

export async function deleteAutomation(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 400))
}
