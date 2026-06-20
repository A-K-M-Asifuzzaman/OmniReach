export type UserRole = 'owner' | 'admin' | 'agent'
export type ChannelType =
  | 'whatsapp'
  | 'whatsapp_official'
  | 'whatsapp_sms'
  | 'email'
  | 'sms'
  | 'facebook'
  | 'instagram'
  | 'telegram'
  | 'webchat'
  | 'android_sms'
  | 'cloud_pbx'

export type CampaignStatus = 'draft' | 'scheduled' | 'running' | 'completed' | 'paused' | 'failed'
export type ContactStatus = 'active' | 'inactive' | 'blocked' | 'unsubscribed'
export type TicketStatus = 'open' | 'pending' | 'resolved' | 'closed'
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed'
export type AutomationStatus = 'active' | 'inactive' | 'draft'
export type TemplateStatus = 'approved' | 'pending' | 'rejected' | 'draft'
export type TransactionType = 'credit' | 'debit'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: UserRole
  workspaceId: string
  online: boolean
  createdAt: string
}

export interface Workspace {
  id: string
  name: string
  slug: string
  logo?: string
  plan: string
  walletBalance: number
  aiCredits: number
  ownerId: string
  createdAt: string
}

export interface Channel {
  id: string
  type: ChannelType
  name: string
  status: 'connected' | 'disconnected' | 'error' | 'pending'
  health: number
  workspaceId: string
  config: Record<string, unknown>
  createdAt: string
}

export interface Campaign {
  id: string
  name: string
  status: CampaignStatus
  channels: ChannelType[]
  audienceSize: number
  sent: number
  delivered: number
  opened: number
  clicked: number
  failed: number
  scheduledAt?: string
  sentAt?: string
  workspaceId: string
  templateId?: string
  createdAt: string
  cost: number
}

export interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  avatar?: string
  channels: ChannelType[]
  tags: string[]
  status: ContactStatus
  segments: string[]
  lastActivityAt: string
  totalValue: number
  workspaceId: string
  notes: string
  createdAt: string
}

export interface Segment {
  id: string
  name: string
  description: string
  rules: SegmentRule[]
  contactCount: number
  workspaceId: string
  createdAt: string
}

export interface SegmentRule {
  field: string
  operator: 'equals' | 'contains' | 'gt' | 'lt' | 'in' | 'not_in'
  value: string | number | string[]
}

export interface Conversation {
  id: string
  contactId: string
  contact: Contact
  channel: ChannelType
  status: 'open' | 'pending' | 'snoozed' | 'closed'
  assignedTo?: string
  unreadCount: number
  lastMessage: string
  lastMessageAt: string
  workspaceId: string
  tags: string[]
}

export interface Message {
  id: string
  conversationId: string
  content: string
  type: 'text' | 'image' | 'video' | 'audio' | 'document' | 'template' | 'system'
  status: MessageStatus
  sender: 'contact' | 'agent' | 'bot'
  senderId?: string
  attachments?: Attachment[]
  createdAt: string
}

export interface Attachment {
  id: string
  url: string
  name: string
  type: string
  size: number
}

export interface Template {
  id: string
  name: string
  channel: ChannelType
  category: string
  body: string
  variables: string[]
  status: TemplateStatus
  language: string
  workspaceId: string
  usageCount: number
  createdAt: string
}

export interface AutomationNode {
  id: string
  type: 'trigger' | 'action' | 'condition' | 'delay' | 'ai'
  label: string
  config: Record<string, unknown>
  position: { x: number; y: number }
}

export interface AutomationEdge {
  id: string
  source: string
  target: string
  label?: string
}

export interface Automation {
  id: string
  name: string
  description: string
  status: AutomationStatus
  nodes: AutomationNode[]
  edges: AutomationEdge[]
  executionCount: number
  successRate: number
  workspaceId: string
  createdAt: string
  updatedAt: string
}

export interface Ticket {
  id: string
  subject: string
  status: TicketStatus
  priority: 'low' | 'medium' | 'high' | 'urgent'
  contactId: string
  contact: Pick<Contact, 'id' | 'name' | 'avatar'>
  assignedTo?: string
  channel: ChannelType
  workspaceId: string
  createdAt: string
  updatedAt: string
}

export interface Order {
  id: string
  contactId: string
  contact: Pick<Contact, 'id' | 'name' | 'avatar'>
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  total: number
  items: OrderItem[]
  channel: ChannelType
  workspaceId: string
  createdAt: string
}

export interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  description: string
  channel?: ChannelType
  campaignId?: string
  balanceAfter: number
  workspaceId: string
  createdAt: string
}

export interface AnalyticsDataPoint {
  date: string
  sent: number
  delivered: number
  opened: number
  clicked: number
  failed: number
  cancelled: number
}

export interface Notification {
  id: string
  title: string
  body: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  link?: string
  workspaceId: string
  createdAt: string
}

export interface ApiKey {
  id: string
  name: string
  key: string
  lastUsedAt?: string
  workspaceId: string
  createdAt: string
}

export interface Webhook {
  id: string
  url: string
  events: string[]
  active: boolean
  workspaceId: string
  createdAt: string
}
