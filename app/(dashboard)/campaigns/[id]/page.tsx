import { use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MessageCircle, Mail, MessageSquare, Globe, Camera, Send, Users, CheckCheck, TrendingUp, MousePointer, XCircle, DollarSign } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionCard } from '@/components/shared/SectionCard'
import { CampaignDeliveryChart } from '@/components/campaigns/CampaignDeliveryChart'
import { mockCampaigns } from '@/lib/mock/campaigns'
import { mockContacts } from '@/lib/mock/contacts'
import type { CampaignStatus } from '@/types'

const CHANNEL_CFG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
  telegram: { Icon: Send, color: '#0088cc', label: 'Telegram' },
}

const STATUS_CFG: Record<CampaignStatus, { label: string; cls: string }> = {
  draft: { label: 'Draft', cls: 'bg-muted text-muted-foreground' },
  scheduled: { label: 'Scheduled', cls: 'bg-blue-500/10 text-blue-400' },
  running: { label: 'Running', cls: 'bg-green-500/10 text-green-500' },
  completed: { label: 'Completed', cls: 'bg-purple-500/10 text-purple-400' },
  paused: { label: 'Paused', cls: 'bg-amber-500/10 text-amber-500' },
  failed: { label: 'Failed', cls: 'bg-red-500/10 text-red-400' },
}

function pct(n: number, d: number) {
  if (!d) return '0.0%'
  return `${((n / d) * 100).toFixed(1)}%`
}

function MetricCard({ label, value, sub, icon: Icon, color }: {
  label: string; value: string; sub?: string
  icon: React.ElementType; color: string
}) {
  return (
    <div className="rounded-xl border bg-card p-4 card-top-highlight">
      <div className="flex items-center justify-between mb-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${color}15` }}>
          <Icon className="h-4 w-4" style={{ color }} />
        </div>
      </div>
      <p className="text-xl font-bold tabular-nums">{value}</p>
      <p className="text-[11px] font-medium text-foreground/70 mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-muted-foreground mt-0.5">{sub}</p>}
    </div>
  )
}

const CONTACT_STATUSES = ['delivered', 'opened', 'clicked', 'failed', 'pending'] as const
type ContactDeliveryStatus = typeof CONTACT_STATUSES[number]

const CONTACT_STATUS_CFG: Record<ContactDeliveryStatus, { cls: string; label: string }> = {
  delivered: { cls: 'bg-green-500/10 text-green-500', label: 'Delivered' },
  opened: { cls: 'bg-blue-500/10 text-blue-400', label: 'Opened' },
  clicked: { cls: 'bg-purple-500/10 text-purple-400', label: 'Clicked' },
  failed: { cls: 'bg-red-500/10 text-red-400', label: 'Failed' },
  pending: { cls: 'bg-muted text-muted-foreground', label: 'Pending' },
}

const mockContactStatuses: ContactDeliveryStatus[] = ['delivered', 'opened', 'clicked', 'delivered', 'failed']

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const campaign = mockCampaigns.find(c => c.id === id)
  if (!campaign) notFound()

  const status = STATUS_CFG[campaign.status]
  const progress = campaign.audienceSize > 0 ? ((campaign.sent ?? 0) / campaign.audienceSize) * 100 : 0

  const metrics = [
    {
      label: 'Audience', value: campaign.audienceSize.toLocaleString(),
      sub: 'Total recipients', icon: Users, color: '#8b5cf6',
    },
    {
      label: 'Sent', value: campaign.sent.toLocaleString(),
      sub: pct(campaign.sent, campaign.audienceSize) + ' of audience', icon: Send, color: '#10b981',
    },
    {
      label: 'Open Rate', value: pct(campaign.opened, campaign.delivered),
      sub: `${campaign.opened.toLocaleString()} opened`, icon: TrendingUp, color: '#f59e0b',
    },
    {
      label: 'Click Rate (CTR)', value: pct(campaign.clicked, campaign.delivered),
      sub: `${campaign.clicked.toLocaleString()} clicked`, icon: MousePointer, color: '#d946ef',
    },
    {
      label: 'Failed', value: campaign.failed.toLocaleString(),
      sub: pct(campaign.failed, campaign.sent) + ' failure rate', icon: XCircle, color: '#ef4444',
    },
    {
      label: 'Cost', value: `$${campaign.cost.toFixed(2)}`,
      sub: campaign.sent > 0 ? `$${(campaign.cost / campaign.sent * 1000).toFixed(4)}/1k` : '—', icon: DollarSign, color: '#22d3ee',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <Link href="/campaigns" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors mt-0.5">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold">{campaign.name}</h1>
              <span className={cn('rounded-md px-2 py-0.5 text-[10px] font-semibold', status.cls)}>
                {status.label}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              {campaign.channels.map(ch => {
                const cfg = CHANNEL_CFG[ch]
                if (!cfg) return null
                const Icon = cfg.Icon
                return (
                  <span key={ch} className="flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium" style={{ color: cfg.color, borderColor: `${cfg.color}40`, background: `${cfg.color}12` }}>
                    <Icon className="h-2.5 w-2.5" />{cfg.label}
                  </span>
                )
              })}
              {campaign.scheduledAt && (
                <span className="text-xs text-muted-foreground">
                  {campaign.status === 'scheduled' ? 'Scheduled for ' : 'Sent '}
                  {new Date(campaign.scheduledAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              )}
            </div>
          </div>
        </div>
        {campaign.status === 'running' && (
          <button className="shrink-0 rounded-lg border bg-amber-500/10 text-amber-500 border-amber-500/30 px-3 py-1.5 text-xs font-semibold hover:bg-amber-500/20 transition-colors">
            Pause Campaign
          </button>
        )}
      </div>

      {/* Running progress bar */}
      {campaign.status === 'running' && (
        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between mb-2 text-xs">
            <span className="font-medium">Sending progress</span>
            <span className="text-muted-foreground tabular-nums">
              {campaign.sent.toLocaleString()} / {campaign.audienceSize.toLocaleString()} ({progress.toFixed(1)}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-border/40">
            <div className="h-full rounded-full brand-gradient transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metrics.map(m => <MetricCard key={m.label} {...m} />)}
      </div>

      {/* Delivery chart + contact table */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
        <SectionCard title="Delivery timeline" description="Messages processed over time">
          <CampaignDeliveryChart campaign={campaign} />
        </SectionCard>

        <SectionCard
          title="Contact delivery status"
          description={`${Math.min(mockContacts.length, 5)} of ${campaign.audienceSize.toLocaleString()} shown`}
          action={<button className="text-xs text-primary hover:underline">Export CSV</button>}
        >
          <div className="space-y-2">
            {mockContacts.slice(0, 5).map((contact, i) => {
              const st = mockContactStatuses[i] ?? 'delivered'
              const stCfg = CONTACT_STATUS_CFG[st]
              return (
                <div key={contact.id} className="flex items-center gap-3 rounded-lg border bg-muted/20 p-2.5">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="h-7 w-7 rounded-full bg-muted shrink-0"
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{contact.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{contact.email}</p>
                  </div>
                  <span className={cn('shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-semibold', stCfg.cls)}>
                    {stCfg.label}
                  </span>
                </div>
              )
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
