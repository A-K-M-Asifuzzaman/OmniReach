'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  User, Building2, Wifi, Users, Bell, Key, Shield,
  Camera, Check, Copy, RefreshCw, Eye, EyeOff, Plus,
  Trash2, MoreHorizontal, MessageCircle, Mail, MessageSquare,
  Globe, Send, ExternalLink, LogOut, AlertTriangle, X,
  ChevronRight, Loader2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { GradientButton } from '@/components/shared/GradientButton'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { mockUser, mockWorkspace, mockTeamMembers } from '@/lib/mock/users'

/* ── Nav sections ────────────────────────────────────────────────── */
const SECTIONS = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'workspace', label: 'Workspace', icon: Building2 },
  { key: 'channels', label: 'Channels', icon: Wifi },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'api', label: 'API & Webhooks', icon: Key },
  { key: 'security', label: 'Security', icon: Shield },
]

/* ── Shared components ───────────────────────────────────────────── */
function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-base font-bold">{title}</h2>
      <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
    </div>
  )
}

function FormRow({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-8">
      <div className="sm:w-48 shrink-0">
        <Label className="text-xs font-semibold">{label}</Label>
        {hint && <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">{hint}</p>}
      </div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  )
}

function Divider() {
  return <div className="h-px bg-border/50" />
}

function SaveBar({ onSave, saving }: { onSave: () => void; saving: boolean }) {
  return (
    <div className="flex justify-end pt-4">
      <GradientButton onClick={onSave} disabled={saving} className="h-8 px-5 text-xs">
        {saving ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Saving…</> : <>
          <Check className="h-3.5 w-3.5" /> Save changes
        </>}
      </GradientButton>
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
        checked ? 'bg-primary' : 'bg-muted',
      )}
    >
      <span className={cn(
        'pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200',
        checked ? 'translate-x-4' : 'translate-x-0',
      )} />
    </button>
  )
}

/* ── Profile section ─────────────────────────────────────────────── */
function ProfileSection() {
  const [name, setName] = useState(mockUser.name)
  const [email] = useState(mockUser.email)
  const [phone, setPhone] = useState('+971501234567')
  const [timezone, setTimezone] = useState('Asia/Dubai')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    toast.success('Profile updated')
    setSaving(false)
  }

  const initials = name.split(' ').map(n => n[0]).join('')

  return (
    <div className="space-y-6">
      <SectionHeader title="Profile" description="Your personal information and preferences" />

      <FormRow label="Avatar" hint="JPG, PNG or GIF · Max 2MB">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={mockUser.avatar} />
            <AvatarFallback className="text-lg font-bold brand-gradient text-white">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex gap-2">
            <button className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors">
              <Camera className="h-3.5 w-3.5" /> Upload
            </button>
            <button className="flex h-8 items-center gap-1.5 rounded-lg border border-destructive/30 px-3 text-xs font-medium text-destructive hover:bg-destructive/5 transition-colors">
              Remove
            </button>
          </div>
        </div>
      </FormRow>

      <Divider />

      <FormRow label="Full name">
        <Input value={name} onChange={e => setName(e.target.value)} className="h-8 text-xs max-w-64" />
      </FormRow>

      <FormRow label="Email address" hint="Contact support to change your email">
        <div className="flex items-center gap-2 max-w-64">
          <Input value={email} readOnly className="h-8 text-xs bg-muted/30 cursor-not-allowed" />
          <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[9px] font-bold text-green-500 shrink-0">Verified</span>
        </div>
      </FormRow>

      <FormRow label="Phone number">
        <Input value={phone} onChange={e => setPhone(e.target.value)} className="h-8 text-xs max-w-64" />
      </FormRow>

      <FormRow label="Timezone">
        <select
          value={timezone}
          onChange={e => setTimezone(e.target.value)}
          className="flex h-8 w-full max-w-64 rounded-md border bg-background px-2.5 py-1 text-xs outline-none focus:border-primary/60 transition-colors"
        >
          {['Asia/Dubai', 'America/New_York', 'Europe/London', 'Asia/Karachi', 'Asia/Kolkata', 'America/Los_Angeles'].map(tz => (
            <option key={tz} value={tz}>{tz.replace('_', ' ')}</option>
          ))}
        </select>
      </FormRow>

      <Divider />
      <SaveBar onSave={save} saving={saving} />
    </div>
  )
}

/* ── Workspace section ───────────────────────────────────────────── */
function WorkspaceSection() {
  const [wsName, setWsName] = useState(mockWorkspace.name)
  const [slug, setSlug] = useState(mockWorkspace.slug)
  const [industry, setIndustry] = useState('E-commerce')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    toast.success('Workspace settings saved')
    setSaving(false)
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Workspace" description="Settings for your OmniReach workspace" />

      <FormRow label="Workspace logo" hint="Square image · Min 256×256px">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl brand-gradient shadow-lg text-white font-bold text-lg">
            OR
          </div>
          <button className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors">
            <Camera className="h-3.5 w-3.5" /> Upload logo
          </button>
        </div>
      </FormRow>

      <Divider />

      <FormRow label="Workspace name">
        <Input value={wsName} onChange={e => setWsName(e.target.value)} className="h-8 text-xs max-w-64" />
      </FormRow>

      <FormRow label="Workspace URL" hint="Used in shareable links">
        <div className="flex items-center gap-0 max-w-64 rounded-lg border overflow-hidden focus-within:border-primary/60 transition-colors">
          <span className="border-r bg-muted px-2.5 py-1.5 text-xs text-muted-foreground shrink-0">app.omnireach.io/</span>
          <input
            value={slug}
            onChange={e => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
            className="flex-1 bg-background px-2.5 py-1.5 text-xs outline-none"
          />
        </div>
      </FormRow>

      <FormRow label="Industry">
        <select
          value={industry}
          onChange={e => setIndustry(e.target.value)}
          className="flex h-8 w-full max-w-64 rounded-md border bg-background px-2.5 py-1 text-xs outline-none focus:border-primary/60"
        >
          {['E-commerce', 'SaaS', 'Healthcare', 'Real Estate', 'Education', 'Retail', 'Finance', 'Other'].map(i => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
      </FormRow>

      <Divider />

      {/* Danger zone */}
      <div className="rounded-xl border border-destructive/30 p-4 space-y-3">
        <p className="text-xs font-bold text-destructive">Danger zone</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold">Delete workspace</p>
            <p className="text-[10px] text-muted-foreground">Permanently delete all data. This cannot be undone.</p>
          </div>
          <button
            onClick={() => toast.error('This action is irreversible. Contact support to proceed.')}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-destructive/40 px-3 text-xs font-medium text-destructive hover:bg-destructive/5 transition-colors shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </button>
        </div>
      </div>

      <SaveBar onSave={save} saving={saving} />
    </div>
  )
}

/* ── Channels section ────────────────────────────────────────────── */
const CHANNEL_LIST = [
  { key: 'whatsapp', label: 'WhatsApp Business', Icon: MessageCircle, color: '#25D366', connected: true, detail: '+971 50 123 4567', quality: 'High quality' },
  { key: 'email', label: 'Email (SendGrid)', Icon: Mail, color: '#8b5cf6', connected: true, detail: 'noreply@omnireach.io', quality: '98.2% delivery' },
  { key: 'sms', label: 'SMS (Twilio)', Icon: MessageSquare, color: '#f59e0b', connected: true, detail: '+1 415 555 0132', quality: 'Active' },
  { key: 'facebook', label: 'Facebook Messenger', Icon: Globe, color: '#1877f2', connected: false, detail: '', quality: '' },
  { key: 'instagram', label: 'Instagram DM', Icon: Globe, color: '#e1306c', connected: false, detail: '', quality: '' },
  { key: 'telegram', label: 'Telegram Bot', Icon: Send, color: '#0088cc', connected: false, detail: '', quality: '' },
]

function ChannelsSection() {
  const [channels, setChannels] = useState(CHANNEL_LIST)

  const toggle = (key: string) => {
    setChannels(prev => prev.map(c => {
      if (c.key !== key) return c
      const next = { ...c, connected: !c.connected }
      toast.success(next.connected ? `${c.label} connected` : `${c.label} disconnected`)
      return next
    }))
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Channels" description="Connect messaging channels to your workspace" />
      <div className="space-y-3">
        {channels.map(ch => {
          const Icon = ch.Icon
          return (
            <div key={ch.key} className="flex items-center gap-4 rounded-xl border bg-card p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `${ch.color}18` }}>
                <Icon className="h-5 w-5" style={{ color: ch.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold">{ch.label}</p>
                  <span className={cn(
                    'rounded-full px-1.5 py-0.5 text-[9px] font-bold',
                    ch.connected ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground',
                  )}>
                    {ch.connected ? 'Connected' : 'Not connected'}
                  </span>
                </div>
                {ch.connected && (
                  <p className="text-[10px] text-muted-foreground mt-0.5">{ch.detail} · {ch.quality}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {ch.connected && (
                  <button className="flex h-7 items-center gap-1 rounded-md border px-2 text-[10px] font-medium hover:bg-accent transition-colors">
                    Configure <ChevronRight className="h-3 w-3" />
                  </button>
                )}
                <button
                  onClick={() => toggle(ch.key)}
                  className={cn(
                    'flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[10px] font-semibold transition-colors',
                    ch.connected
                      ? 'border border-destructive/30 text-destructive hover:bg-destructive/5'
                      : 'brand-gradient text-white hover:opacity-90',
                  )}
                >
                  {ch.connected ? <><X className="h-3 w-3" /> Disconnect</> : <><Plus className="h-3 w-3" /> Connect</>}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Team section ────────────────────────────────────────────────── */
const ROLES = ['owner', 'admin', 'agent', 'viewer'] as const
type Role = typeof ROLES[number]

const ROLE_COLORS: Record<Role, string> = {
  owner: 'bg-purple-500/10 text-purple-400',
  admin: 'bg-blue-500/10 text-blue-400',
  agent: 'bg-green-500/10 text-green-500',
  viewer: 'bg-muted text-muted-foreground',
}

function TeamSection() {
  const [members, setMembers] = useState(mockTeamMembers)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<Role>('agent')
  const [inviting, setInviting] = useState(false)

  const invite = async () => {
    if (!inviteEmail.trim()) return
    setInviting(true)
    await new Promise(r => setTimeout(r, 700))
    toast.success(`Invite sent to ${inviteEmail}`)
    setInviteEmail('')
    setInviting(false)
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Team" description="Manage members and roles in your workspace" />

      {/* Invite */}
      <div className="rounded-xl border bg-card p-4 space-y-3">
        <p className="text-xs font-bold">Invite a team member</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={inviteEmail}
            onChange={e => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com"
            className="h-8 text-xs flex-1"
            onKeyDown={e => e.key === 'Enter' && invite()}
          />
          <select
            value={inviteRole}
            onChange={e => setInviteRole(e.target.value as Role)}
            className="h-8 rounded-lg border bg-background px-2.5 text-xs outline-none focus:border-primary/60 shrink-0"
          >
            {ROLES.filter(r => r !== 'owner').map(r => (
              <option key={r} value={r} className="capitalize">{r.charAt(0).toUpperCase() + r.slice(1)}</option>
            ))}
          </select>
          <GradientButton onClick={invite} disabled={!inviteEmail.trim() || inviting} className="h-8 px-4 text-xs shrink-0">
            {inviting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <><Plus className="h-3.5 w-3.5" /> Invite</>}
          </GradientButton>
        </div>
      </div>

      {/* Members */}
      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="border-b bg-muted/20 px-4 py-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{members.length} members</p>
        </div>
        <div className="divide-y divide-border/40">
          {members.map(member => {
            const initials = member.name.split(' ').map(n => n[0]).join('')
            const role = (member.role ?? 'agent') as Role
            return (
              <div key={member.id} className="flex items-center gap-3 px-4 py-3 hover:bg-accent/20 transition-colors">
                <div className="relative shrink-0">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback className="text-xs font-bold brand-gradient text-white">{initials}</AvatarFallback>
                  </Avatar>
                  {member.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-green-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold truncate">{member.name}</p>
                    {member.id === mockUser.id && (
                      <span className="text-[9px] text-muted-foreground">(you)</span>
                    )}
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate">{member.email}</p>
                </div>
                <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold capitalize shrink-0', ROLE_COLORS[role])}>
                  {role}
                </span>
                {member.id !== mockUser.id && (
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<button />} className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-36">
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">Change role</DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-xs gap-2 cursor-pointer text-destructive"
                        onClick={() => {
                          setMembers(prev => prev.filter(m => m.id !== member.id))
                          toast.success(`${member.name} removed from workspace`)
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ── Notifications section ───────────────────────────────────────── */
const NOTIF_TYPES = [
  { key: 'new_conv', label: 'New conversation', description: 'When a contact starts a new conversation' },
  { key: 'campaign', label: 'Campaign reports', description: 'When a campaign finishes sending' },
  { key: 'ai_alert', label: 'AI alerts', description: 'Churn predictions and smart insights' },
  { key: 'ticket', label: 'Support tickets', description: 'New and updated support tickets' },
  { key: 'billing', label: 'Billing notices', description: 'Invoices, payment failures, plan changes' },
  { key: 'system', label: 'System updates', description: 'Maintenance and feature announcements' },
]

const NOTIF_CHANNELS = ['email', 'browser', 'mobile'] as const

type NotifState = Record<string, Record<string, boolean>>

function NotificationsSection() {
  const [prefs, setPrefs] = useState<NotifState>(() => {
    const init: NotifState = {}
    NOTIF_TYPES.forEach(t => {
      init[t.key] = { email: true, browser: t.key !== 'billing' && t.key !== 'system', mobile: t.key === 'new_conv' || t.key === 'ai_alert' }
    })
    return init
  })
  const [saving, setSaving] = useState(false)

  const toggle = (type: string, ch: string) => {
    setPrefs(prev => ({ ...prev, [type]: { ...prev[type], [ch]: !prev[type][ch] } }))
  }

  const save = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    toast.success('Notification preferences saved')
    setSaving(false)
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Notifications" description="Choose how and when you're notified" />
      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[420px]">
            <div className="grid grid-cols-[1fr_auto_auto_auto] border-b bg-muted/20 px-4 py-2.5 gap-4">
              <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Event</p>
              {NOTIF_CHANNELS.map(ch => (
                <p key={ch} className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground w-16 text-center capitalize">{ch}</p>
              ))}
            </div>
            <div className="divide-y divide-border/40">
              {NOTIF_TYPES.map(t => (
                <div key={t.key} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 px-4 py-3.5">
                  <div>
                    <p className="text-xs font-semibold">{t.label}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{t.description}</p>
                  </div>
                  {NOTIF_CHANNELS.map(ch => (
                    <div key={ch} className="flex w-16 justify-center">
                      <Toggle checked={prefs[t.key][ch]} onChange={() => toggle(t.key, ch)} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SaveBar onSave={save} saving={saving} />
    </div>
  )
}

/* ── API section ─────────────────────────────────────────────────── */
const WEBHOOK_EVENTS = [
  'message.received', 'message.sent', 'message.delivered',
  'contact.created', 'campaign.completed', 'automation.triggered',
]

function ApiSection() {
  const [showKey, setShowKey] = useState(false)
  const [copied, setCopied] = useState(false)
  const [webhookUrl, setWebhookUrl] = useState('https://your-server.com/webhooks/omnireach')
  const [selectedEvents, setSelectedEvents] = useState<Set<string>>(new Set(['message.received', 'contact.created']))
  const apiKey = 'omr_live_sk_a8f2c4d1e9b3f6a2c7d0e4b8f1a5c9d2'
  const displayKey = showKey ? apiKey : `omr_live_sk_${'•'.repeat(28)}`

  const copy = () => {
    navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const toggleEvent = (ev: string) => {
    setSelectedEvents(prev => {
      const n = new Set(prev)
      n.has(ev) ? n.delete(ev) : n.add(ev)
      return n
    })
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="API & Webhooks" description="Integrate OmniReach with your own systems" />

      {/* API Key */}
      <div className="space-y-3">
        <p className="text-xs font-bold">API Key</p>
        <div className="flex items-center gap-2 rounded-xl border bg-card p-3">
          <code className="flex-1 text-xs font-mono text-muted-foreground truncate">{displayKey}</code>
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => setShowKey(v => !v)} className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
              {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
            <button onClick={copy} className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
              {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={() => toast.success('API key regenerated. Update your integrations.')}
              className="flex h-7 items-center gap-1.5 rounded-md border px-2 text-[10px] font-medium hover:bg-accent transition-colors"
            >
              <RefreshCw className="h-3 w-3" /> Regenerate
            </button>
          </div>
        </div>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <AlertTriangle className="h-3 w-3 text-amber-500" />
          Keep this key secret. Never expose it in client-side code.
        </p>
      </div>

      <Divider />

      {/* Webhook */}
      <div className="space-y-3">
        <p className="text-xs font-bold">Webhook endpoint</p>
        <div className="flex gap-2">
          <Input
            value={webhookUrl}
            onChange={e => setWebhookUrl(e.target.value)}
            placeholder="https://your-server.com/webhooks"
            className="h-8 text-xs font-mono flex-1"
          />
          <button
            onClick={() => toast.success('Webhook test sent — check your server logs')}
            className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors shrink-0"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Test
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold">Webhook events</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {WEBHOOK_EVENTS.map(ev => (
            <label key={ev} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedEvents.has(ev)}
                onChange={() => toggleEvent(ev)}
                className="h-3.5 w-3.5 rounded border-border accent-primary cursor-pointer"
              />
              <span className="text-xs font-mono text-muted-foreground">{ev}</span>
            </label>
          ))}
        </div>
      </div>

      <SaveBar onSave={() => toast.success('Webhook settings saved')} saving={false} />
    </div>
  )
}

/* ── Security section ────────────────────────────────────────────── */
const SESSIONS = [
  { device: 'MacBook Pro · Safari 17', location: 'Dubai, UAE', ip: '185.x.x.x', current: true, lastSeen: 'Now' },
  { device: 'iPhone 15 · Mobile Safari', location: 'Dubai, UAE', ip: '185.x.x.x', current: false, lastSeen: '2 hrs ago' },
  { device: 'Windows PC · Chrome 124', location: 'Karachi, PK', ip: '103.x.x.x', current: false, lastSeen: '3 days ago' },
]

function SecuritySection() {
  const [twoFa, setTwoFa] = useState(false)
  const [sessions, setSessions] = useState(SESSIONS)
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [saving, setSaving] = useState(false)

  const savePw = async () => {
    if (!currentPw || !newPw) return toast.error('Fill in both fields')
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    toast.success('Password updated')
    setCurrentPw(''); setNewPw('')
    setSaving(false)
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Security" description="Manage your password, 2FA, and active sessions" />

      {/* 2FA */}
      <div className="flex items-center justify-between rounded-xl border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/10">
            <Shield className="h-4.5 w-4.5 text-green-500" />
          </div>
          <div>
            <p className="text-xs font-semibold">Two-factor authentication</p>
            <p className="text-[10px] text-muted-foreground">Add an extra layer of security via authenticator app</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={cn('text-[9px] font-bold', twoFa ? 'text-green-500' : 'text-muted-foreground')}>
            {twoFa ? 'Enabled' : 'Disabled'}
          </span>
          <Toggle checked={twoFa} onChange={v => {
            setTwoFa(v)
            toast.success(v ? '2FA enabled — scan QR code in your authenticator app' : '2FA disabled')
          }} />
        </div>
      </div>

      <Divider />

      {/* Change password */}
      <div className="space-y-4">
        <p className="text-xs font-bold">Change password</p>
        <FormRow label="Current password">
          <Input type="password" value={currentPw} onChange={e => setCurrentPw(e.target.value)} className="h-8 text-xs max-w-64" placeholder="••••••••" />
        </FormRow>
        <FormRow label="New password" hint="Min 8 characters">
          <Input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} className="h-8 text-xs max-w-64" placeholder="••••••••" />
        </FormRow>
        <div className="flex justify-end">
          <GradientButton onClick={savePw} disabled={saving} className="h-8 px-5 text-xs">
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Update password'}
          </GradientButton>
        </div>
      </div>

      <Divider />

      {/* Sessions */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold">Active sessions</p>
          <button
            onClick={() => {
              setSessions(prev => prev.filter(s => s.current))
              toast.success('All other sessions signed out')
            }}
            className="text-xs text-destructive hover:underline"
          >
            Sign out all others
          </button>
        </div>
        <div className="space-y-2">
          {sessions.map((s, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border bg-card p-3">
              <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', s.current ? 'brand-gradient' : 'bg-muted')}>
                <Shield className={cn('h-4 w-4', s.current ? 'text-white' : 'text-muted-foreground')} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold truncate">{s.device}</p>
                  {s.current && <span className="rounded-full bg-green-500/10 px-1.5 py-0.5 text-[8px] font-bold text-green-500">CURRENT</span>}
                </div>
                <p className="text-[10px] text-muted-foreground">{s.location} · {s.ip} · {s.lastSeen}</p>
              </div>
              {!s.current && (
                <button
                  onClick={() => {
                    setSessions(prev => prev.filter((_, idx) => idx !== i))
                    toast.success('Session signed out')
                  }}
                  className="flex h-7 items-center gap-1 rounded-md border border-destructive/30 px-2 text-[10px] font-medium text-destructive hover:bg-destructive/5 transition-colors shrink-0"
                >
                  <LogOut className="h-3 w-3" /> Sign out
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Page ────────────────────────────────────────────────────────── */
const SECTION_COMPONENTS: Record<string, React.FC> = {
  profile: ProfileSection,
  workspace: WorkspaceSection,
  channels: ChannelsSection,
  team: TeamSection,
  notifications: NotificationsSection,
  api: ApiSection,
  security: SecuritySection,
}

export default function SettingsPage() {
  const [active, setActive] = useState('profile')
  const ActiveSection = SECTION_COMPONENTS[active] ?? ProfileSection

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <div className="hidden md:flex w-48 shrink-0 flex-col gap-0.5 pt-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2.5 mb-2">Settings</p>
        {SECTIONS.map(s => {
          const Icon = s.icon
          return (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors text-left',
                active === s.key ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground',
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              {s.label}
            </button>
          )
        })}
      </div>

      {/* Mobile tab strip */}
      <div className="flex md:hidden flex-1 flex-col gap-4 min-w-0">
        <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
          {SECTIONS.map(s => {
            const Icon = s.icon
            return (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                  active === s.key ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {s.label}
              </button>
            )
          })}
        </div>
        <div className="rounded-xl border bg-card p-5">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <ActiveSection />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop content panel */}
      <div className="hidden md:block flex-1 min-w-0 rounded-xl border bg-card p-6">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <ActiveSection />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
