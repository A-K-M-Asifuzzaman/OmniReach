'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/lib/store/app'
import { navGroups } from './nav-items'
import {
  ChevronLeft, ChevronRight, Search, Settings, LogOut,
  ChevronsUpDown, Building2,
} from 'lucide-react'
import { logout as firebaseLogout } from '@/lib/api/auth'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { StatusDot } from '@/components/shared/StatusDot'
import { mockWorkspaces } from '@/lib/mock/users'

interface SidebarProps {
  mobile?: boolean
  onClose?: () => void
}

export function Sidebar({ mobile, onClose }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, workspace, sidebarCollapsed, toggleSidebar, logout } = useAppStore()
  const collapsed = mobile ? false : sidebarCollapsed

  const handleLogout = async () => {
    await firebaseLogout()
    document.cookie = 'omnireach_auth=; path=/; max-age=0'
    logout()
    router.push('/login')
    onClose?.()
  }

  const NavLink = ({ item }: { item: (typeof navGroups)[0]['items'][0] }) => {
    const isActive = pathname === item.href ||
      (item.href !== '/dashboard' && pathname.startsWith(item.href))
    const Icon = item.icon

    const link = (
      <Link
        href={item.href}
        onClick={onClose}
        className={cn(
          'group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-all duration-150 outline-none',
          isActive
            ? 'bg-primary/10 text-primary font-medium'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
          collapsed && 'justify-center px-2',
        )}
      >
        <Icon
          className="h-4.25 w-4.25 shrink-0 transition-colors"
          style={!isActive && item.color ? { color: item.color } : undefined}
        />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge && !item.soon && (
              <Badge className="h-4 min-w-4 justify-center px-1 py-0 text-[10px] leading-none brand-gradient border-0 text-white">
                {item.badge}
              </Badge>
            )}
            {item.soon && (
              <span className="rounded px-1 py-0.5 text-[9px] font-medium uppercase tracking-wide border text-muted-foreground/60">
                Soon
              </span>
            )}
          </>
        )}
      </Link>
    )

    if (collapsed) {
      return (
        <Tooltip key={item.href}>
          <TooltipTrigger render={link} />
          <TooltipContent side="right" className="text-xs font-medium">
            {item.label}
            {item.soon && <span className="ml-1 text-muted-foreground">(Soon)</span>}
          </TooltipContent>
        </Tooltip>
      )
    }

    return link
  }

  return (
    <aside className={cn(
      'relative flex h-full flex-col border-r bg-sidebar transition-all duration-300 ease-in-out',
      collapsed ? 'w-16' : 'w-60',
    )}>
      {/* Brand header */}
      <div className={cn(
        'flex h-14 shrink-0 items-center border-b px-3 gap-2',
        collapsed && 'justify-center px-2',
      )}>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg brand-gradient shadow-md shadow-purple-500/20">
          <span className="text-xs font-black text-white tracking-tighter">OR</span>
        </div>
        {!collapsed && (
          <>
            <span className="font-bold text-[17px] brand-gradient-text tracking-tight select-none">
              OmniReach
            </span>
            <button
              onClick={toggleSidebar}
              className="ml-auto flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && !mobile && (
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-13 z-50 flex h-6 w-6 items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md hover:text-foreground transition-colors"
          aria-label="Expand sidebar"
        >
          <ChevronRight className="h-3 w-3" />
        </button>
      )}

      {/* Search */}
      {!collapsed && (
        <div className="shrink-0 px-3 py-2.5 border-b">
          <label className="flex items-center gap-2 rounded-lg border bg-background/50 px-2.5 py-1.5 cursor-text">
            <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <input
              placeholder="Search..."
              className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground/70"
            />
            <kbd className="hidden text-[9px] text-muted-foreground/50 font-mono border rounded px-1 sm:block">⌘K</kbd>
          </label>
        </div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 py-2">
        <nav className="px-2 space-y-4">
          {navGroups.map(group => (
            <div key={group.id}>
              {!collapsed ? (
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/50 select-none">
                  {group.label}
                </p>
              ) : (
                <div className="my-2 h-px bg-border/40" />
              )}
              <div className="space-y-0.5">
                {group.items.map(item => <NavLink key={item.href} item={item} />)}
              </div>
            </div>
          ))}
          <div className="h-4" />
        </nav>
      </ScrollArea>

      {/* Bottom section */}
      <div className="shrink-0 border-t p-2 space-y-1">
        {/* Workspace switcher */}
        {!collapsed && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<button />}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs hover:bg-accent transition-colors outline-none"
            >
              <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded brand-gradient">
                <Building2 className="h-2.5 w-2.5 text-white" />
              </div>
              <span className="flex-1 truncate text-left font-medium text-foreground/70">
                {workspace?.name ?? 'OmniReach HQ'}
              </span>
              <ChevronsUpDown className="h-3 w-3 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-52">
              <DropdownMenuLabel className="text-[11px] text-muted-foreground uppercase tracking-wide">
                Workspaces
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {mockWorkspaces.map(ws => (
                <DropdownMenuItem key={ws.id} className="gap-2 text-xs cursor-pointer">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded brand-gradient">
                    <Building2 className="h-2.5 w-2.5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{ws.name}</p>
                    <p className="text-muted-foreground text-[10px]">{ws.plan}</p>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs text-primary gap-1.5 cursor-pointer">
                <span>+ New Workspace</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <Separator className="opacity-50" />

        {/* User row */}
        <div className={cn('flex items-center gap-2 rounded-lg px-2 py-1.5', collapsed && 'justify-center px-1')}>
          <div className="relative shrink-0">
            <Avatar className="h-7 w-7 ring-2 ring-border">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="text-[10px] brand-gradient text-white font-bold">
                {user?.name?.split(' ').map(n => n[0]).join('') ?? 'AZ'}
              </AvatarFallback>
            </Avatar>
            <StatusDot
              status="online"
              pulse
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 ring-2 ring-sidebar rounded-full"
            />
          </div>

          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="truncate text-xs font-semibold leading-tight">{user?.name ?? 'Asif Zaman'}</p>
                <p className="truncate text-[10px] text-muted-foreground capitalize">{user?.role ?? 'owner'}</p>
              </div>
              <div className="flex items-center gap-0.5">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Link href="/settings" onClick={onClose}
                        className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                      >
                        <Settings className="h-3.5 w-3.5" />
                      </Link>
                    }
                  />
                  <TooltipContent side="top" className="text-xs">Settings</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <button
                        onClick={handleLogout}
                        className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                      </button>
                    }
                  />
                  <TooltipContent side="top" className="text-xs">Logout</TooltipContent>
                </Tooltip>
              </div>
            </>
          )}
        </div>

        {!collapsed && (
          <p className="text-center text-[9px] text-muted-foreground/30 pt-0.5 select-none">
            v0.1.0 · Enterprise Elite
          </p>
        )}
      </div>
    </aside>
  )
}
