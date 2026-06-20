'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store/app'
import { onAuthChange } from '@/lib/api/auth'
import { mockWorkspace } from '@/lib/mock/users'
import { mockNotifications } from '@/lib/mock/tickets'
import { seedWorkspaceIfEmpty } from '@/lib/firebase/seed'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { BottomNav } from '@/components/layout/BottomNav'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Skeleton } from '@/components/shared/LoadingSkeleton'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { setUser, setWorkspace, setAuthenticated, setNotifications } = useAppStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthChange(user => {
      if (user) {
        const ws = { ...mockWorkspace, ownerId: user.id }
        setUser(user)
        setWorkspace(ws)
        setAuthenticated(true)
        setNotifications(mockNotifications)
        // Keep session cookie alive
        document.cookie = `omnireach_auth=1; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`
        // Seed Firestore on first login — no-op if already populated
        seedWorkspaceIfEmpty(ws.id)
      } else {
        setAuthenticated(false)
        document.cookie = 'omnireach_auth=; path=/; max-age=0'
        router.replace('/login')
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [setUser, setWorkspace, setAuthenticated, setNotifications, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient shadow-lg shadow-purple-500/20">
            <span className="text-sm font-black text-white">OR</span>
          </div>
          <div className="space-y-2 w-48">
            <Skeleton className="h-2 w-full" />
            <Skeleton className="h-2 w-3/4 mx-auto" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-60 p-0 border-r">
          <Sidebar mobile onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main */}
      <div className="flex flex-1 min-w-0 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 md:p-6 pb-20 md:pb-6"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <BottomNav />
    </div>
  )
}
