'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store/app'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { mockUser, mockWorkspace } from '@/lib/mock/users'
import { mockNotifications } from '@/lib/mock/tickets'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { setUser, setWorkspace, setAuthenticated, setNotifications } = useAppStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setUser(mockUser)
    setWorkspace(mockWorkspace)
    setAuthenticated(true)
    setNotifications(mockNotifications)
  }, [setUser, setWorkspace, setAuthenticated, setNotifications])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-60 p-0 border-r">
          <Sidebar mobile onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main area */}
      <div className="flex flex-1 min-w-0 flex-col overflow-hidden">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="p-4 md:p-6 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
