'use client'

import { use } from 'react'
import Link from 'next/link'
import {
  MessageCircle, Mail, MessageSquare, Send, Globe,
  Camera, Smartphone, Phone, CheckCircle2, Zap,
  ArrowLeft, Settings, ExternalLink, Copy, Check,
  Wifi, WifiOff, AlertCircle,
} from 'lucide-react'
import { useState } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const CHANNEL_CONFIG: Record<string, {
  label: string
  icon: React.ElementType
  color: string
  bg: string
  description: string
  connected: boolean
  stats?: { label: string; value: string }[]
  setup?: { label: string; value: string; secret?: boolean }[]
  docs?: string
  soon?: boolean
}> = {
  whatsapp: {
    label: 'WhatsApp Marketing',
    icon: MessageCircle,
    color: '#25D366',
    bg: 'from-[#25D366]/20 to-[#128C7E]/10',
    description: 'Send promotional messages, campaigns, and transactional notifications via WhatsApp Business API.',
    connected: true,
    stats: [
      { label: 'Messages Sent', value: '12,840' },
      { label: 'Delivery Rate', value: '98.2%' },
      { label: 'Open Rate', value: '94.1%' },
      { label: 'Conversations', value: '1,240' },
    ],
    setup: [
      { label: 'Webhook URL', value: `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'}/api/webhooks/whatsapp` },
      { label: 'Verify Token', value: 'omnireach_webhook_secret', secret: true },
    ],
    docs: 'https://developers.facebook.com/docs/whatsapp',
  },
  'whatsapp-official': {
    label: 'WhatsApp Official',
    icon: CheckCircle2,
    color: '#25D366',
    bg: 'from-[#25D366]/20 to-[#128C7E]/10',
    description: 'Verified WhatsApp Business account with green tick for brand trust and higher send limits.',
    connected: true,
    stats: [
      { label: 'Messages Sent', value: '8,240' },
      { label: 'Delivery Rate', value: '99.1%' },
      { label: 'Open Rate', value: '95.4%' },
      { label: 'Conversations', value: '820' },
    ],
    setup: [
      { label: 'Webhook URL', value: `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'}/api/webhooks/whatsapp` },
    ],
  },
  'whatsapp-sms': {
    label: 'WhatsApp SMS',
    icon: Smartphone,
    color: '#128C7E',
    bg: 'from-[#128C7E]/20 to-[#075E54]/10',
    description: 'SMS fallback channel for contacts who don\'t have WhatsApp installed.',
    connected: true,
    stats: [
      { label: 'Messages Sent', value: '3,410' },
      { label: 'Delivery Rate', value: '96.8%' },
      { label: 'Conversations', value: '340' },
    ],
  },
  email: {
    label: 'Email Marketing',
    icon: Mail,
    color: '#8b5cf6',
    bg: 'from-violet-500/20 to-purple-500/10',
    description: 'Send beautiful HTML emails, newsletters, and drip campaigns via Resend.',
    connected: true,
    stats: [
      { label: 'Emails Sent', value: '48,200' },
      { label: 'Delivery Rate', value: '99.6%' },
      { label: 'Open Rate', value: '32.4%' },
      { label: 'Click Rate', value: '8.7%' },
    ],
    setup: [
      { label: 'From Address', value: 'OmniReach <onboarding@resend.dev>' },
      { label: 'Send API', value: '/api/send/email' },
    ],
    docs: 'https://resend.com/docs',
  },
  sms: {
    label: 'Bulk SMS',
    icon: MessageSquare,
    color: '#f59e0b',
    bg: 'from-amber-500/20 to-yellow-500/10',
    description: 'Send SMS campaigns and transactional messages to any mobile number worldwide via Twilio.',
    connected: true,
    stats: [
      { label: 'Messages Sent', value: '22,100' },
      { label: 'Delivery Rate', value: '97.3%' },
      { label: 'Conversations', value: '1,890' },
    ],
  },
  facebook: {
    label: 'Facebook Messenger',
    icon: Globe,
    color: '#1877f2',
    bg: 'from-blue-500/20 to-blue-600/10',
    description: 'Connect your Facebook Page to send and receive messages via Messenger.',
    connected: false,
    soon: false,
    setup: [
      { label: 'App ID', value: '2541710396252507' },
      { label: 'Webhook URL', value: `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'}/api/webhooks/facebook` },
    ],
    docs: 'https://developers.facebook.com/docs/messenger-platform',
  },
  instagram: {
    label: 'Instagram DM',
    icon: Camera,
    color: '#e1306c',
    bg: 'from-pink-500/20 to-rose-500/10',
    description: 'Reply to Instagram DMs and story mentions directly from your inbox.',
    connected: false,
    setup: [
      { label: 'App ID', value: '2541710396252507' },
      { label: 'Webhook URL', value: `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'}/api/webhooks/instagram` },
    ],
    docs: 'https://developers.facebook.com/docs/instagram-api/guides/messaging',
  },
  telegram: {
    label: 'Telegram Bot',
    icon: Send,
    color: '#0088cc',
    bg: 'from-sky-500/20 to-blue-500/10',
    description: 'Send and receive Telegram messages through your bot. Supports groups, channels, and direct messages.',
    connected: true,
    stats: [
      { label: 'Messages Sent', value: '5,640' },
      { label: 'Delivery Rate', value: '99.9%' },
      { label: 'Active Chats', value: '312' },
    ],
    setup: [
      { label: 'Webhook URL', value: `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.omnireach.io'}/api/webhooks/telegram` },
      { label: 'Register Webhook', value: 'Run: curl "https://api.telegram.org/bot{TOKEN}/setWebhook?url={WEBHOOK_URL}"' },
    ],
    docs: 'https://core.telegram.org/bots/api',
  },
  webchat: {
    label: 'Website Chat',
    icon: MessageCircle,
    color: '#10b981',
    bg: 'from-emerald-500/20 to-teal-500/10',
    description: 'Embed a live chat widget on your website to capture and respond to visitor messages.',
    connected: false,
    soon: true,
  },
  'android-sms': {
    label: 'Android SMS',
    icon: Smartphone,
    color: '#34d399',
    bg: 'from-emerald-400/20 to-green-500/10',
    description: 'Send SMS directly from an Android device connected to your OmniReach account.',
    connected: false,
    soon: true,
  },
  pbx: {
    label: 'Cloud PBX',
    icon: Phone,
    color: '#6366f1',
    bg: 'from-indigo-500/20 to-violet-500/10',
    description: 'Integrated voice calling with call routing, IVR, and call recording.',
    connected: false,
    soon: true,
  },
}

export default function ChannelPage({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = use(params)
  const config = CHANNEL_CONFIG[channel]
  const [copied, setCopied] = useState<string | null>(null)

  if (!config) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <AlertCircle className="w-10 h-10 text-muted-foreground" />
        <p className="text-muted-foreground">Channel not found.</p>
        <Link href="/settings?section=channels" className={buttonVariants({ variant: 'outline' })}>
          View all channels
        </Link>
      </div>
    )
  }

  const Icon = config.icon

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Back */}
      <Link href="/settings?section=channels" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), '-ml-2 text-muted-foreground')}>
        <ArrowLeft className="w-4 h-4 mr-1" />
        All Channels
      </Link>

      {/* Hero */}
      <div className={cn('rounded-2xl bg-gradient-to-br p-6 border', config.bg)}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Icon className="w-8 h-8" style={{ color: config.color }} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold">{config.label}</h1>
                {config.soon && (
                  <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
                )}
              </div>
              <p className="text-muted-foreground text-sm max-w-lg">{config.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {config.connected ? (
              <Badge className="bg-emerald-500/20 text-emerald-600 border-emerald-500/30 gap-1">
                <Wifi className="w-3 h-3" /> Connected
              </Badge>
            ) : (
              <Badge variant="secondary" className="gap-1">
                <WifiOff className="w-3 h-3" /> {config.soon ? 'Coming Soon' : 'Not Connected'}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      {config.stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {config.stats.map(stat => (
            <Card key={stat.label} className="p-4">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>
      )}

      {/* Setup / Config */}
      {config.setup && !config.soon && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-semibold">Configuration</h2>
          </div>
          {config.setup.map(item => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{item.label}</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted/50 border rounded-lg px-3 py-2 font-mono truncate">
                  {item.value}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 h-9 w-9"
                  onClick={() => copyToClipboard(item.value, item.label)}
                >
                  {copied === item.label
                    ? <Check className="w-4 h-4 text-emerald-500" />
                    : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {/* Coming soon */}
      {config.soon && (
        <Card className="p-8 flex flex-col items-center justify-center text-center gap-3">
          <div className="p-4 rounded-full bg-muted/50">
            <Zap className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="font-semibold text-lg">Coming Soon</h2>
          <p className="text-muted-foreground text-sm max-w-sm">
            {config.label} integration is under development. We'll notify you when it's ready.
          </p>
        </Card>
      )}

      {/* Not connected */}
      {!config.connected && !config.soon && (
        <Card className="p-6 flex items-start gap-4 border-amber-500/30 bg-amber-500/5">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="font-medium text-sm">Channel not connected</p>
            <p className="text-sm text-muted-foreground">
              Configure your API credentials in Settings, then add the webhook URL above to your{' '}
              {config.label} developer console.
            </p>
            <Link href="/settings?section=channels" className={buttonVariants({ size: 'sm', variant: 'outline' })}>
              <Settings className="w-3.5 h-3.5 mr-1.5" />
              Open Settings
            </Link>
          </div>
        </Card>
      )}

      {/* Docs link */}
      {config.docs && (
        <div className="flex justify-end">
          <a
            href={config.docs}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'text-muted-foreground gap-1.5')}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Official Documentation
          </a>
        </div>
      )}
    </div>
  )
}
