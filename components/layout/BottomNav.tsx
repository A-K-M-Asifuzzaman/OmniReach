'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Inbox, Users, Megaphone, MoreHorizontal,
  Zap, FileText, BarChart3, Sparkles, CreditCard, Settings, X,
  MessageCircle, Globe, Send, Camera, MessageSquare, Mail,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const PRIMARY_NAV = [
  { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Inbox', href: '/inbox', icon: Inbox, badge: 9 },
  { label: 'Contacts', href: '/contacts', icon: Users },
  { label: 'Campaigns', href: '/campaigns', icon: Megaphone },
]

const MORE_NAV = [
  { label: 'Automations', href: '/automations', icon: Zap, color: '#8b5cf6' },
  { label: 'Templates', href: '/templates', icon: FileText, color: '#3b82f6' },
  { label: 'Analytics', href: '/analytics', icon: BarChart3, color: '#10b981' },
  { label: 'AI Layer', href: '/ai', icon: Sparkles, color: '#d946ef' },
  { label: 'Billing', href: '/billing', icon: CreditCard, color: '#f59e0b' },
  { label: 'Settings', href: '/settings', icon: Settings, color: '#6b7280' },
]

export function BottomNav() {
  const pathname = usePathname()
  const [moreOpen, setMoreOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || (href !== '/dashboard' && pathname.startsWith(href))

  return (
    <>
      {/* Bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t bg-background/95 backdrop-blur-md md:hidden">
        {PRIMARY_NAV.map(item => {
          const Icon = item.icon
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors',
                active ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {item.badge && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full brand-gradient px-1 text-[9px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[9px] font-semibold">{item.label}</span>
              {active && (
                <motion.div
                  layoutId="bottomNavActive"
                  className="absolute inset-0 rounded-xl bg-primary/10"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </Link>
          )
        })}

        {/* More button */}
        <button
          onClick={() => setMoreOpen(true)}
          className={cn(
            'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors',
            moreOpen ? 'text-primary' : 'text-muted-foreground',
          )}
        >
          <MoreHorizontal className="h-5 w-5" />
          <span className="text-[9px] font-semibold">More</span>
        </button>
      </nav>

      {/* More drawer */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 md:hidden"
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl border-t bg-background pb-safe md:hidden"
            >
              <div className="flex items-center justify-between border-b px-4 py-3">
                <p className="text-xs font-bold">More</p>
                <button onClick={() => setMoreOpen(false)} className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 p-4">
                {MORE_NAV.map(item => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={cn(
                        'flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all',
                        active ? 'border-primary bg-primary/5' : 'hover:bg-accent',
                      )}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${item.color}18` }}>
                        <Icon className="h-5 w-5" style={{ color: item.color }} />
                      </div>
                      <span className="text-[10px] font-semibold text-center leading-tight">{item.label}</span>
                    </Link>
                  )
                })}
              </div>
              <div className="h-6" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
