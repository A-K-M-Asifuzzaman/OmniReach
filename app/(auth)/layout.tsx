'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { BrandPanel } from '@/components/auth/BrandPanel'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isOnboarding = pathname === '/onboarding'

  // Onboarding gets its own full-screen layout
  if (isOnboarding) return <>{children}</>

  return (
    <div className="flex min-h-screen">
      {/* Left: form panel */}
      <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-12 sm:px-8 lg:max-w-120">
        {/* Logo */}
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient shadow-md shadow-purple-500/20">
            <span className="text-xs font-black text-white">OR</span>
          </div>
          <span className="font-bold text-[17px] brand-gradient-text tracking-tight">OmniReach</span>
        </Link>

        {/* Theme toggle */}
        <div className="absolute top-6 right-6">
          <ThemeToggle />
        </div>

        {/* Form */}
        <div className="w-full max-w-sm">{children}</div>
      </div>

      {/* Right: brand panel */}
      <BrandPanel />
    </div>
  )
}
