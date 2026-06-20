import type { User, Workspace } from '@/types'

export const mockUser: User = {
  id: 'user_1',
  name: 'Asif Zaman',
  email: 'zasif855@gmail.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=asif',
  role: 'owner',
  workspaceId: 'ws_1',
  online: true,
  createdAt: '2024-01-01T00:00:00Z',
}

export const mockWorkspace: Workspace = {
  id: 'ws_1',
  name: 'OmniReach HQ',
  slug: 'omnireach-hq',
  plan: 'Enterprise Elite',
  walletBalance: 113.0,
  aiCredits: 5000,
  ownerId: 'user_1',
  createdAt: '2024-01-01T00:00:00Z',
}

export const mockWorkspaces: Workspace[] = [
  mockWorkspace,
  {
    id: 'ws_2',
    name: 'Client - Acme Corp',
    slug: 'acme-corp',
    plan: 'Professional',
    walletBalance: 45.5,
    aiCredits: 1000,
    ownerId: 'user_1',
    createdAt: '2024-03-15T00:00:00Z',
  },
]

export const mockTeamMembers: User[] = [
  mockUser,
  {
    id: 'user_2',
    name: 'Sara Ahmed',
    email: 'sara@omnireach.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
    role: 'admin',
    workspaceId: 'ws_1',
    online: true,
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'user_3',
    name: 'Omar Khan',
    email: 'omar@omnireach.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=omar',
    role: 'agent',
    workspaceId: 'ws_1',
    online: false,
    createdAt: '2024-03-01T00:00:00Z',
  },
]
