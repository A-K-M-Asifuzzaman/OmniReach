export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl brand-gradient">
          <span className="text-2xl font-bold text-white">OR</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="brand-gradient-text">OmniReach</span>
        </h1>
        <p className="text-muted-foreground max-w-md">
          AI-Powered Multi-Channel Marketing Platform. Scaffold complete — Step 0 done. ✅
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          {['Types ✓', 'Mock Data ✓', 'API Stubs ✓', 'Zustand Store ✓', 'shadcn/ui ✓', 'Dark Theme ✓'].map(item => (
            <div key={item} className="rounded-lg border bg-card px-4 py-2 text-center font-medium text-card-foreground">
              {item}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Next: STEP 1 — Design system & app shell
        </p>
      </div>
    </div>
  )
}
