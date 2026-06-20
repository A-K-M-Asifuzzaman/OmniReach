import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft, CheckCircle, XCircle, Zap, TrendingUp, Clock, Edit2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionCard } from '@/components/shared/SectionCard'
import { FlowCanvas, NODE_TYPE_CFG } from '@/components/automations/FlowCanvas'
import { mockAutomations } from '@/lib/mock/automations'
import { mockContacts } from '@/lib/mock/contacts'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatDateTime(iso: string) {
  const d = new Date(iso)
  return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
}

function generateRunHistory(automationId: string, count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `run_${automationId}_${i}`,
    contactName: mockContacts[i % mockContacts.length].name,
    contactAvatar: mockContacts[i % mockContacts.length].avatar,
    triggeredAt: new Date(Date.now() - i * 1000 * 60 * 90).toISOString(),
    status: (i % 9 === 0 ? 'failed' : 'success') as 'success' | 'failed',
    duration: `${Math.floor(Math.random() * 8) + 1}s`,
    stepsCompleted: i % 9 === 0 ? 2 : undefined,
  }))
}

export default function AutomationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const automation = mockAutomations.find(a => a.id === id)
  if (!automation) notFound()

  const runs = generateRunHistory(id, Math.min(automation.executionCount > 0 ? 10 : 0, 10))
  const trigCfg = NODE_TYPE_CFG.trigger

  const metrics = [
    { label: 'Total Runs', value: automation.executionCount.toLocaleString(), icon: Zap, color: '#8b5cf6' },
    { label: 'Success Rate', value: `${automation.successRate}%`, icon: CheckCircle, color: '#10b981' },
    { label: 'Failed Runs', value: Math.round(automation.executionCount * (1 - automation.successRate / 100)).toLocaleString(), icon: XCircle, color: '#ef4444' },
    { label: 'Avg Duration', value: '2.4s', icon: Clock, color: '#f59e0b' },
    { label: 'Steps', value: automation.nodes.length.toString(), icon: TrendingUp, color: '#d946ef' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <Link href="/automations" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors mt-0.5">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold">{automation.name}</h1>
              <span className={cn(
                'rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
                automation.status === 'active'
                  ? 'bg-green-500/10 text-green-500'
                  : 'bg-muted text-muted-foreground',
              )}>
                {automation.status}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">{automation.description}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Created {formatDate(automation.createdAt)} · Updated {formatDate(automation.updatedAt)}
            </p>
          </div>
        </div>
        <Link href={`/automations/new?edit=${id}`}>
          <button className="flex h-8 items-center gap-1.5 rounded-lg border bg-card px-3 text-xs font-medium hover:bg-accent transition-colors">
            <Edit2 className="h-3.5 w-3.5" /> Edit flow
          </button>
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {metrics.map(m => {
          const Icon = m.icon
          return (
            <div key={m.label} className="rounded-xl border bg-card p-4 card-top-highlight">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg mb-3" style={{ background: `${m.color}15` }}>
                <Icon className="h-4 w-4" style={{ color: m.color }} />
              </div>
              <p className="text-xl font-bold tabular-nums">{m.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{m.label}</p>
            </div>
          )
        })}
      </div>

      {/* Flow visualization */}
      <SectionCard
        title="Automation flow"
        description={`${automation.nodes.length} steps · ${automation.edges.length} connections`}
        action={
          <Link href={`/automations/new?edit=${id}`} className="text-xs text-primary hover:underline">
            Edit
          </Link>
        }
        noPadding
      >
        <div className="bg-muted/10 px-4">
          <FlowCanvas
            nodes={automation.nodes}
            edges={automation.edges}
            interactive={false}
          />
        </div>
      </SectionCard>

      {/* Run history */}
      <SectionCard
        title="Run history"
        description={`${automation.executionCount.toLocaleString()} total executions`}
      >
        {runs.length === 0 ? (
          <div className="flex h-24 items-center justify-center text-sm text-muted-foreground">
            No runs yet — activate this automation to start tracking executions.
          </div>
        ) : (
          <div className="space-y-2">
            {runs.map(run => (
              <div key={run.id} className="flex items-center gap-3 rounded-lg border bg-muted/20 p-3">
                <div className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                  run.status === 'success' ? 'bg-green-500/10' : 'bg-red-500/10',
                )}>
                  {run.status === 'success'
                    ? <CheckCircle className="h-3.5 w-3.5 text-green-500" />
                    : <XCircle className="h-3.5 w-3.5 text-red-400" />
                  }
                </div>
                <img
                  src={run.contactAvatar}
                  alt={run.contactName}
                  className="h-6 w-6 rounded-full bg-muted shrink-0"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{run.contactName}</p>
                  <p className="text-[10px] text-muted-foreground">{formatDateTime(run.triggeredAt)}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className={cn(
                    'rounded-md px-1.5 py-0.5 text-[9px] font-semibold capitalize',
                    run.status === 'success'
                      ? 'bg-green-500/10 text-green-500'
                      : 'bg-red-500/10 text-red-400',
                  )}>
                    {run.status}
                  </span>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{run.duration}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  )
}
