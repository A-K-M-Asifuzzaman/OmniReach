import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Workspace, Notification } from '@/types'

interface AppState {
  user: User | null
  workspace: Workspace | null
  isAuthenticated: boolean
  sidebarCollapsed: boolean
  aiCreditsRemaining: number
  notifications: Notification[]

  setUser: (user: User | null) => void
  setWorkspace: (workspace: Workspace | null) => void
  setAuthenticated: (auth: boolean) => void
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  consumeAiCredit: (amount?: number) => void
  setNotifications: (notifications: Notification[]) => void
  markNotificationRead: (id: string) => void
  logout: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      workspace: null,
      isAuthenticated: false,
      sidebarCollapsed: false,
      aiCreditsRemaining: 5000,
      notifications: [],

      setUser: (user) => set({ user }),
      setWorkspace: (workspace) => set({ workspace }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      consumeAiCredit: (amount = 1) => set(s => ({ aiCreditsRemaining: Math.max(0, s.aiCreditsRemaining - amount) })),
      setNotifications: (notifications) => set({ notifications }),
      markNotificationRead: (id) => set(s => ({
        notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      logout: () => set({ user: null, workspace: null, isAuthenticated: false }),
    }),
    { name: 'omnireach-app', partialize: (s) => ({ isAuthenticated: s.isAuthenticated, user: s.user, workspace: s.workspace, sidebarCollapsed: s.sidebarCollapsed, aiCreditsRemaining: s.aiCreditsRemaining }) }
  )
)
