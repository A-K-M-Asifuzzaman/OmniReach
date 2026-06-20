import {
  LayoutDashboard, Inbox, BarChart3,
  MessageCircle, CheckCircle2, Smartphone, Mail, MessageSquare,
  Send, Globe, Phone, Megaphone, Zap, Users, FileText,
  ShoppingCart, CreditCard, Headphones, Shield, Camera,
  Sparkles, CreditCard as BillingIcon,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  badge?: number
  color?: string
  soon?: boolean
}

export interface NavGroup {
  id: string
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Inbox', href: '/inbox', icon: Inbox, badge: 9 },
      { label: 'Analytics', href: '/analytics', icon: BarChart3 },
    ],
  },
  {
    id: 'channels',
    label: 'Channels',
    items: [
      { label: 'WhatsApp Marketing', href: '/channels/whatsapp', icon: MessageCircle, color: '#25D366' },
      { label: 'WhatsApp Official', href: '/channels/whatsapp-official', icon: CheckCircle2, color: '#25D366' },
      { label: 'WhatsApp SMS', href: '/channels/whatsapp-sms', icon: Smartphone, color: '#128C7E' },
      { label: 'Email Marketing', href: '/channels/email', icon: Mail, color: '#8b5cf6' },
      { label: 'Bulk SMS', href: '/channels/sms', icon: MessageSquare, color: '#f59e0b' },
      { label: 'Facebook', href: '/channels/facebook', icon: Globe, color: '#1877f2' },
      { label: 'Instagram', href: '/channels/instagram', icon: Camera, color: '#e1306c' },
      { label: 'Telegram', href: '/channels/telegram', icon: Send, color: '#0088cc' },
      { label: 'Website Chat', href: '/channels/webchat', icon: MessageCircle, color: '#10b981' },
      { label: 'Android SMS', href: '/channels/android-sms', icon: Smartphone, color: '#34d399' },
      { label: 'Cloud PBX', href: '/channels/pbx', icon: Phone, color: '#6366f1' },
    ],
  },
  {
    id: 'grow',
    label: 'Grow',
    items: [
      { label: 'Campaigns', href: '/campaigns', icon: Megaphone },
      { label: 'Automations', href: '/automations', icon: Zap },
      { label: 'Contacts', href: '/contacts', icon: Users },
      { label: 'Templates', href: '/templates', icon: FileText },
      { label: 'AI Layer', href: '/ai', icon: Sparkles, color: '#d946ef' },
      { label: 'Ecommerce', href: '/ecommerce', icon: ShoppingCart, soon: true },
    ],
  },
  {
    id: 'platform',
    label: 'Platform',
    items: [
      { label: 'Billing', href: '/billing', icon: BillingIcon },
      { label: 'Payment Automation', href: '/payment-automation', icon: CreditCard, soon: true },
      { label: 'Support Automation', href: '/support-automation', icon: Headphones, soon: true },
      { label: 'Domains', href: '/domains', icon: Globe, soon: true },
      { label: 'SSL Certificates', href: '/ssl', icon: Shield, soon: true },
    ],
  },
]
