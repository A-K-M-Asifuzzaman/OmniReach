import { MessageCircle, Zap, Inbox, BarChart3, Shield, Sparkles } from 'lucide-react'

const features = [
  { icon: MessageCircle, title: 'Omnichannel Messaging', desc: 'WhatsApp, Email, SMS, Instagram, Facebook & Telegram' },
  { icon: Zap, title: 'AI-Powered Automation', desc: 'Smart flows, auto-replies, and campaign optimization' },
  { icon: Inbox, title: 'Unified Inbox', desc: 'All conversations in one beautiful interface' },
  { icon: BarChart3, title: 'Real-time Analytics', desc: 'Deep insights and exportable reports across every channel' },
  { icon: Shield, title: 'Enterprise Security', desc: 'Role-based access, audit logs, and data encryption' },
]

export function BrandPanel() {
  return (
    <div className="hidden lg:flex flex-1 flex-col justify-center relative overflow-hidden bg-[#07070f] px-14 py-16">
      {/* Gradient blobs */}
      <div className="pointer-events-none absolute top-1/4 -left-8 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-64 w-64 rounded-full bg-pink-600/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-40 rounded-full bg-violet-800/10 blur-2xl" />

      <div className="relative z-10 max-w-md">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
          <Sparkles className="h-3 w-3" />
          AI-Powered Marketing Platform
        </div>

        <h2 className="text-4xl font-extrabold leading-tight text-white tracking-tight">
          One platform.<br />
          <span className="brand-gradient-text">Every channel.</span>
        </h2>

        <p className="mt-4 text-sm text-white/55 leading-relaxed">
          Connect with customers wherever they are. Automate marketing, support and sales across all channels — powered by AI.
        </p>

        {/* Features */}
        <div className="mt-10 space-y-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                <Icon className="h-4 w-4 text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white/90">{title}</p>
                <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="mt-10 flex items-center gap-6 border-t border-white/8 pt-6 text-xs text-white/25">
          <span>10,000+ businesses</span>
          <span>·</span>
          <span>5B+ messages sent</span>
          <span>·</span>
          <span>150+ countries</span>
        </div>
      </div>
    </div>
  )
}
