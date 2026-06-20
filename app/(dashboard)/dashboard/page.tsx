import { PageHeader } from '@/components/shared/PageHeader'
import { SectionCard } from '@/components/shared/SectionCard'
import { GradientButton } from '@/components/shared/GradientButton'
import { Plus, Sparkles } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Welcome to OmniReach — your command center."
        actions={
          <GradientButton size="sm">
            <Plus className="h-3.5 w-3.5" />
            New Campaign
          </GradientButton>
        }
      />

      <SectionCard
        title="Shell complete ✅"
        description="Step 1 done — design system & app shell are live."
        action={
          <span className="flex items-center gap-1.5 text-xs text-purple-400 font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Next: STEP 2 — Auth & Onboarding
          </span>
        }
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {[
            'Collapsible sidebar ✓',
            'Mobile sheet nav ✓',
            'Topbar w/ controls ✓',
            'Dark / light theme ✓',
            'Brand gradient ✓',
            'Workspace switcher ✓',
            'Notifications bell ✓',
            'User dropdown ✓',
            'StatCard primitive ✓',
            'SectionCard ✓',
            'EmptyState ✓',
            'Skeletons ✓',
          ].map(item => (
            <div
              key={item}
              className="rounded-lg border bg-background/50 px-3 py-2 text-xs font-medium text-foreground/80"
            >
              {item}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
