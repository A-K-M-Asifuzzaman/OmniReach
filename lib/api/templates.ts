import type { Template } from '@/types'
import { mockTemplates } from '@/lib/mock/templates'

export async function getTemplates(_workspaceId: string): Promise<Template[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockTemplates
}

export async function getTemplate(id: string): Promise<Template | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockTemplates.find(t => t.id === id)
}

export async function createTemplate(data: Partial<Template>): Promise<Template> {
  await new Promise(r => setTimeout(r, 700))
  return { ...mockTemplates[0], ...data, id: `tmpl_${Date.now()}` }
}

export async function updateTemplate(id: string, data: Partial<Template>): Promise<Template> {
  await new Promise(r => setTimeout(r, 500))
  const tmpl = mockTemplates.find(t => t.id === id)!
  return { ...tmpl, ...data }
}

export async function deleteTemplate(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 400))
}
