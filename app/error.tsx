'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import Link from 'next/link'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/8 blur-3xl" />
      </div>

      <div className="relative text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
        </div>

        <h1 className="mb-2 text-2xl font-bold">Something went wrong</h1>
        <p className="mb-2 text-sm text-muted-foreground max-w-sm">
          An unexpected error occurred. Our team has been notified.
        </p>
        {error.digest && (
          <p className="mb-6 font-mono text-[10px] text-muted-foreground/60">Error ID: {error.digest}</p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-opacity"
          >
            <RefreshCw className="h-4 w-4" /> Try again
          </button>
          <Link href="/dashboard">
            <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium hover:bg-accent transition-colors">
              <Home className="h-4 w-4" /> Go home
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
