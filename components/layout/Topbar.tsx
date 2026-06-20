'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store/app'
import { navGroups } from './nav-items'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import {
  Bell, Plus, Menu, Sparkles, Wallet, ChevronRight,
} from 'lucide-react'
import { logout as firebaseLogout } from '@/lib/api/auth'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

function useBreadcrumb(pathname: string) {
  for (const group of navGroups) {
    for (const item of group.items) {
      if (pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))) {
        return { group: group.label, page: item.label }
      }
    }
  }
  return { group: 'Overview', page: 'Dashboard' }
}

const mockNotifList = [
  { id: '1', title: 'Campaign Completed', body: '"Eid Sale 2024" sent to 4,150 contacts', time: '2h ago', read: false },
  { id: '2', title: 'New Inbound Message', body: 'Ahmed Al-Rashid via WhatsApp', time: 'Just now', read: false },
  { id: '3', title: 'Low Wallet Balance Alert', body: 'Balance below $20 — top up now', time: '3d ago', read: true },
]

interface TopbarProps {
  onMenuClick?: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, workspace, aiCreditsRemaining, logout } = useAppStore()
  const breadcrumb = useBreadcrumb(pathname)
  const unread = mockNotifList.filter(n => !n.read).length

  const handleLogout = async () => {
    await firebaseLogout()
    document.cookie = 'omnireach_auth=; path=/; max-age=0'
    logout()
    router.push('/login')
  }

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 backdrop-blur-md px-4 sticky top-0 z-40">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent transition-colors md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </button>

      {/* Breadcrumb */}
      <div className="flex flex-1 items-center gap-1.5 min-w-0">
        <span className="hidden text-xs text-muted-foreground sm:block">{breadcrumb.group}</span>
        <ChevronRight className="hidden h-3 w-3 text-muted-foreground/40 sm:block" />
        <h1 className="text-sm font-semibold truncate">{breadcrumb.page}</h1>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-1.5">
        {/* Plan badge */}
        <Badge className="hidden lg:flex h-6 items-center gap-1 brand-gradient border-0 text-white text-[10px] font-semibold px-2">
          <Sparkles className="h-2.5 w-2.5" />
          Enterprise Elite
        </Badge>

        {/* Wallet balance */}
        <div className="hidden sm:flex h-7 items-center gap-1.5 rounded-full border bg-card px-3 text-xs font-semibold cursor-pointer hover:border-primary/40 transition-colors">
          <Wallet className="h-3 w-3 text-green-500" />
          <span>${workspace?.walletBalance?.toFixed(2) ?? '113.00'}</span>
        </div>

        {/* AI Credits */}
        <div className="hidden md:flex h-7 items-center gap-1.5 rounded-full border bg-card px-3 text-xs font-semibold cursor-pointer hover:border-primary/40 transition-colors">
          <Sparkles className="h-3 w-3 text-purple-400" />
          <span className="text-purple-400">{aiCreditsRemaining.toLocaleString()}</span>
          <span className="text-muted-foreground font-normal">AI Credits</span>
        </div>

        <ThemeToggle />

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<button aria-label="Notifications" />}
            className="relative flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-primary">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              {unread > 0 && (
                <Badge className="h-4 px-1.5 text-[10px] brand-gradient border-0 text-white">
                  {unread} new
                </Badge>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {mockNotifList.map(n => (
              <DropdownMenuItem key={n.id} className={cn('flex flex-col items-start gap-0.5 py-2.5 cursor-pointer', !n.read && 'bg-primary/5')}>
                <div className="flex w-full items-center gap-2">
                  {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
                  <span className={cn('text-xs font-medium flex-1', n.read && 'ml-3.5')}>{n.title}</span>
                  <span className="text-[10px] text-muted-foreground shrink-0">{n.time}</span>
                </div>
                <p className="text-[11px] text-muted-foreground ml-3.5">{n.body}</p>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/notifications" />} className="justify-center text-xs text-primary cursor-pointer">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* New Campaign button */}
        <Link href="/campaigns" className="hidden sm:block">
          <button className="flex h-8 items-center gap-1.5 rounded-lg brand-gradient px-3 text-xs font-semibold text-white hover:opacity-90 transition-opacity shadow-sm hover:shadow-md hover:shadow-purple-500/20">
            <Plus className="h-3.5 w-3.5" />
            New Campaign
          </button>
        </Link>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<button aria-label="User menu" />}
            className="flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-border hover:ring-primary/40 transition-all"
          >
            <Avatar className="h-7 w-7">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="text-[10px] brand-gradient text-white font-bold">
                {user?.name?.split(' ').map(n => n[0]).join('') ?? 'AZ'}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold">{user?.name ?? 'Asif Zaman'}</p>
                <p className="text-[11px] text-muted-foreground">{user?.email}</p>
                <Badge className="mt-1 w-fit h-4 px-1.5 text-[9px] brand-gradient border-0 text-white">
                  {workspace?.plan ?? 'Enterprise Elite'}
                </Badge>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/settings" />}>Profile</DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/settings" />}>Settings</DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/billing" />}>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive cursor-pointer"
            >
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
