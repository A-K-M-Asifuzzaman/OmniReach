'use client'

import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 translate-y-8 rounded-full bg-pink-500/8 blur-3xl" />
      </div>

      <div className="relative text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl brand-gradient shadow-lg shadow-purple-500/30">
            <span className="text-base font-black text-white">OR</span>
          </div>
        </div>

        {/* 404 */}
        <div className="mb-4 text-[120px] font-black leading-none tracking-tighter brand-gradient-text select-none">
          404
        </div>

        <h1 className="mb-2 text-2xl font-bold">Page not found</h1>
        <p className="mb-8 text-sm text-muted-foreground max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/dashboard">
            <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-opacity">
              <Home className="h-4 w-4" /> Go to dashboard
            </button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium hover:bg-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Go back
          </button>
        </div>
      </div>
    </div>
  )
}
