import type { User, Workspace } from '@/types'
import { mockUser, mockWorkspace } from '@/lib/mock/users'

export async function login(_email: string, _password: string): Promise<{ user: User; workspace: Workspace }> {
  await new Promise(r => setTimeout(r, 800))
  return { user: mockUser, workspace: mockWorkspace }
}

export async function logout(): Promise<void> {
  await new Promise(r => setTimeout(r, 300))
}

export async function signup(_data: { name: string; email: string; password: string }): Promise<{ user: User; workspace: Workspace }> {
  await new Promise(r => setTimeout(r, 1000))
  return { user: mockUser, workspace: mockWorkspace }
}

export async function getCurrentUser(): Promise<User | null> {
  await new Promise(r => setTimeout(r, 200))
  return mockUser
}
