import type { Workspace, User } from '@/types'
import { mockWorkspace, mockWorkspaces, mockTeamMembers } from '@/lib/mock/users'

export async function getWorkspace(_id: string): Promise<Workspace> {
  await new Promise(r => setTimeout(r, 200))
  return mockWorkspace
}

export async function getWorkspaces(): Promise<Workspace[]> {
  await new Promise(r => setTimeout(r, 200))
  return mockWorkspaces
}

export async function updateWorkspace(_id: string, data: Partial<Workspace>): Promise<Workspace> {
  await new Promise(r => setTimeout(r, 500))
  return { ...mockWorkspace, ...data }
}

export async function getTeamMembers(_workspaceId: string): Promise<User[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockTeamMembers
}

export async function inviteTeamMember(_email: string, _role: string): Promise<void> {
  await new Promise(r => setTimeout(r, 600))
}
