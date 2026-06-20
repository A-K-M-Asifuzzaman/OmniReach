export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-muted" />
          <div className="h-4 w-64 rounded-lg bg-muted" />
        </div>
        <div className="h-9 w-32 rounded-xl bg-muted" />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-4 space-y-3">
            <div className="h-7 w-7 rounded-lg bg-muted" />
            <div className="h-7 w-20 rounded-lg bg-muted" />
            <div className="h-3 w-24 rounded-lg bg-muted" />
          </div>
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="rounded-xl border bg-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-4 w-32 rounded-lg bg-muted" />
            <div className="h-3 w-48 rounded-lg bg-muted" />
          </div>
          <div className="flex gap-2">
            {[0, 1, 2].map(i => <div key={i} className="h-7 w-10 rounded-lg bg-muted" />)}
          </div>
        </div>
        <div className="h-64 rounded-xl bg-muted/50" />
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {[0, 1].map(i => (
          <div key={i} className="rounded-xl border bg-card p-5 space-y-3">
            <div className="h-4 w-40 rounded-lg bg-muted" />
            {Array.from({ length: 4 }).map((_, j) => (
              <div key={j} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-muted shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-full rounded-full bg-muted" />
                  <div className="h-2.5 w-3/4 rounded-full bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
