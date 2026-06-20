'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import {
  ArrowLeft, Save, Rocket, Zap, Play, GitBranch, Clock, Sparkles,
  MessageCircle, Mail, MessageSquare, UserPlus, Tag, X, ChevronDown,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GradientButton } from '@/components/shared/GradientButton'
import { FlowCanvas } from '@/components/automations/FlowCanvas'
import type { AutomationNode, AutomationEdge } from '@/types'

const NODE_TEMPLATES: Array<{
  type: AutomationNode['type']
  label: string
  Icon: React.ElementType
  color: string
  description: string
  defaultConfig: Record<string, unknown>
}> = [
  // Triggers
  { type: 'trigger', label: 'New Contact', Icon: UserPlus, color: '#8b5cf6', description: 'When a contact is created', defaultConfig: { event: 'contact.created' } },
  { type: 'trigger', label: 'Message Received', Icon: MessageCircle, color: '#8b5cf6', description: 'On any inbound message', defaultConfig: { event: 'message.received' } },
  { type: 'trigger', label: 'Keyword Match', Icon: Zap, color: '#8b5cf6', description: 'When keywords are detected', defaultConfig: { keywords: [] } },
  // Actions
  { type: 'action', label: 'Send WhatsApp', Icon: MessageCircle, color: '#10b981', description: 'Send a WhatsApp message', defaultConfig: { channel: 'whatsapp' } },
  { type: 'action', label: 'Send Email', Icon: Mail, color: '#10b981', description: 'Send an email message', defaultConfig: { channel: 'email' } },
  { type: 'action', label: 'Send SMS', Icon: MessageSquare, color: '#10b981', description: 'Send an SMS message', defaultConfig: { channel: 'sms' } },
  { type: 'action', label: 'Add Tag', Icon: Tag, color: '#10b981', description: 'Tag the contact', defaultConfig: { action: 'add_tag', tag: '' } },
  { type: 'action', label: 'Notify Agent', Icon: UserPlus, color: '#10b981', description: 'Create agent notification', defaultConfig: { action: 'notify_agent' } },
  // Conditions
  { type: 'condition', label: 'Check Purchase', Icon: GitBranch, color: '#3b82f6', description: 'Branch on order created', defaultConfig: { check: 'order.created' } },
  { type: 'condition', label: 'Has Tag?', Icon: GitBranch, color: '#3b82f6', description: 'Branch by tag existence', defaultConfig: { check: 'tag.exists', tag: '' } },
  // Delays
  { type: 'delay', label: 'Wait', Icon: Clock, color: '#f59e0b', description: 'Pause before next step', defaultConfig: { duration: 3600 } },
  // AI
  { type: 'ai', label: 'AI Classify', Icon: Sparkles, color: '#d946ef', description: 'Classify message intent', defaultConfig: { action: 'classify_intent' } },
  { type: 'ai', label: 'AI Reply', Icon: Sparkles, color: '#d946ef', description: 'Generate smart reply', defaultConfig: { action: 'generate_reply' } },
]

const GROUP_LABELS = ['Triggers', 'Actions', 'Logic', 'AI']
const GROUP_TYPES: Record<string, AutomationNode['type'][]> = {
  Triggers: ['trigger'],
  Actions: ['action'],
  Logic: ['condition', 'delay'],
  AI: ['ai'],
}

let nodeCounter = 2

function NodeConfigPanel({ node, onUpdate }: {
  node: AutomationNode
  onUpdate: (update: Partial<AutomationNode>) => void
}) {
  const cfg = node.config

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-xs">Step name</Label>
        <Input
          value={node.label}
          onChange={e => onUpdate({ label: e.target.value })}
          className="h-8 text-xs mt-1"
        />
      </div>

      {node.type === 'trigger' && (
        <div>
          <Label className="text-xs">Trigger event</Label>
          <select
            value={String(cfg.event ?? '')}
            onChange={e => onUpdate({ config: { ...cfg, event: e.target.value } })}
            className="mt-1 flex h-8 w-full rounded-md border bg-background px-2 py-1 text-xs outline-none focus:border-primary/60"
          >
            <option value="">Select event…</option>
            <option value="contact.created">Contact Created</option>
            <option value="message.received">Message Received</option>
            <option value="cart.abandoned">Cart Abandoned</option>
            <option value="contact.inactive">No Activity (30d)</option>
            <option value="tag.added">Tag Added</option>
          </select>
        </div>
      )}

      {node.type === 'action' && (
        <>
          <div>
            <Label className="text-xs">Channel</Label>
            <select
              value={String(cfg.channel ?? '')}
              onChange={e => onUpdate({ config: { ...cfg, channel: e.target.value } })}
              className="mt-1 flex h-8 w-full rounded-md border bg-background px-2 py-1 text-xs outline-none focus:border-primary/60"
            >
              <option value="">Select channel…</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
              <option value="telegram">Telegram</option>
            </select>
          </div>
          <div>
            <Label className="text-xs">Message / Template</Label>
            <textarea
              value={String(cfg.message ?? '')}
              onChange={e => onUpdate({ config: { ...cfg, message: e.target.value } })}
              placeholder="Hi {{name}}, …"
              rows={3}
              className="mt-1 w-full resize-none rounded-md border bg-background px-2.5 py-2 text-xs outline-none focus:border-primary/60 placeholder:text-muted-foreground/60"
            />
          </div>
        </>
      )}

      {node.type === 'delay' && (
        <div className="flex gap-2">
          <div className="flex-1">
            <Label className="text-xs">Duration</Label>
            <Input
              type="number"
              value={String(cfg.amount ?? 1)}
              onChange={e => onUpdate({ config: { ...cfg, amount: Number(e.target.value) } })}
              className="h-8 text-xs mt-1"
              min={1}
            />
          </div>
          <div className="flex-1">
            <Label className="text-xs">Unit</Label>
            <select
              value={String(cfg.unit ?? 'hours')}
              onChange={e => onUpdate({ config: { ...cfg, unit: e.target.value } })}
              className="mt-1 flex h-8 w-full rounded-md border bg-background px-2 py-1 text-xs outline-none focus:border-primary/60"
            >
              <option value="minutes">Minutes</option>
              <option value="hours">Hours</option>
              <option value="days">Days</option>
            </select>
          </div>
        </div>
      )}

      {node.type === 'condition' && (
        <div>
          <Label className="text-xs">Condition</Label>
          <select
            value={String(cfg.check ?? '')}
            onChange={e => onUpdate({ config: { ...cfg, check: e.target.value } })}
            className="mt-1 flex h-8 w-full rounded-md border bg-background px-2 py-1 text-xs outline-none focus:border-primary/60"
          >
            <option value="">Select condition…</option>
            <option value="order.created">Has placed an order?</option>
            <option value="tag.exists">Has specific tag?</option>
            <option value="channel.is">Channel is?</option>
          </select>
        </div>
      )}

      {node.type === 'ai' && (
        <div>
          <Label className="text-xs">AI Action</Label>
          <select
            value={String(cfg.action ?? '')}
            onChange={e => onUpdate({ config: { ...cfg, action: e.target.value } })}
            className="mt-1 flex h-8 w-full rounded-md border bg-background px-2 py-1 text-xs outline-none focus:border-primary/60"
          >
            <option value="">Select AI action…</option>
            <option value="classify_intent">Classify intent</option>
            <option value="generate_reply">Generate reply</option>
            <option value="sentiment_check">Sentiment check</option>
            <option value="extract_data">Extract data</option>
          </select>
        </div>
      )}
    </div>
  )
}

export default function NewAutomationPage() {
  const router = useRouter()
  const [name, setName] = useState('Untitled Automation')
  const [nodes, setNodes] = useState<AutomationNode[]>([
    { id: 'n1', type: 'trigger', label: 'Select trigger…', config: {}, position: { x: 100, y: 150 } },
  ])
  const [edges, setEdges] = useState<AutomationEdge[]>([])
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('n1')
  const [pickerAfterId, setPickerAfterId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const selectedNode = nodes.find(n => n.id === selectedNodeId)

  const addNode = (afterId: string, template: typeof NODE_TEMPLATES[0]) => {
    const newId = `n${++nodeCounter}`
    const afterNode = nodes.find(n => n.id === afterId)
    const afterX = afterNode?.position.x ?? 100
    const newNode: AutomationNode = {
      id: newId,
      type: template.type,
      label: template.label,
      config: { ...template.defaultConfig },
      position: { x: afterX + 250, y: 150 },
    }
    // Push positions of nodes after afterId
    setNodes(prev => {
      const sorted = [...prev].sort((a, b) => a.position.x - b.position.x)
      const afterIdx = sorted.findIndex(n => n.id === afterId)
      return prev.map(n => {
        const idx = sorted.findIndex(s => s.id === n.id)
        if (idx > afterIdx) return { ...n, position: { ...n.position, x: n.position.x + 250 } }
        return n
      }).concat(newNode)
    })
    setEdges(prev => [...prev, { id: `e${newId}`, source: afterId, target: newId }])
    setSelectedNodeId(newId)
    setPickerAfterId(null)
  }

  const deleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id))
    setEdges(prev => prev.filter(e => e.source !== id && e.target !== id))
    if (selectedNodeId === id) setSelectedNodeId(null)
  }

  const updateNode = (id: string, update: Partial<AutomationNode>) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, ...update } : n))
  }

  const handleSave = async (publish: boolean) => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success(publish ? 'Automation published!' : 'Saved as draft', {
      description: `"${name}" is now ${publish ? 'active and running' : 'saved to drafts'}.`,
    })
    router.push('/automations')
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col -m-4 md:-m-6 overflow-hidden">
      {/* Top bar */}
      <div className="flex shrink-0 items-center gap-3 border-b bg-background/90 backdrop-blur-sm px-4 py-3">
        <Link href="/automations" className="flex h-8 w-8 items-center justify-center rounded-lg border text-muted-foreground hover:bg-accent transition-colors">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <Input
          value={name}
          onChange={e => setName(e.target.value)}
          className="h-8 w-64 text-sm font-semibold border-transparent bg-transparent shadow-none focus:border-border focus:bg-card transition-all"
        />
        <div className="flex-1" />
        <button
          onClick={() => handleSave(false)}
          disabled={saving}
          className="flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium hover:bg-accent transition-colors disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" /> Save draft
        </button>
        <GradientButton onClick={() => handleSave(true)} disabled={saving} className="h-8 px-3 text-xs">
          <Rocket className="h-3.5 w-3.5" /> Publish
        </GradientButton>
      </div>

      {/* Main builder area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Canvas area */}
        <div className="flex-1 overflow-hidden bg-muted/10 flex flex-col">
          {/* Flow canvas */}
          <div className="flex-1 overflow-auto p-6">
            <div className="mb-4">
              <p className="text-xs text-muted-foreground">Click a node to configure it. Press + to add a new step.</p>
            </div>
            <FlowCanvas
              nodes={nodes}
              edges={edges}
              interactive
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
              onDeleteNode={deleteNode}
              onAddNodeAfter={id => setPickerAfterId(id)}
            />
          </div>

          {/* Node picker */}
          {pickerAfterId !== null && (
            <div className="shrink-0 border-t bg-background shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b">
                <p className="text-xs font-bold">Add a step</p>
                <button onClick={() => setPickerAfterId(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-x-auto p-3">
                <div className="flex gap-4 min-w-max">
                  {GROUP_LABELS.map(group => {
                    const types = GROUP_TYPES[group]
                    const items = NODE_TEMPLATES.filter(t => types.includes(t.type))
                    return (
                      <div key={group} className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-1">{group}</p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {items.map(item => {
                            const Icon = item.Icon
                            return (
                              <button
                                key={item.label}
                                onClick={() => addNode(pickerAfterId, item)}
                                className="flex items-center gap-2 rounded-lg border bg-card px-2.5 py-2 text-left hover:border-primary/40 hover:bg-accent/30 transition-all"
                              >
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md" style={{ background: `${item.color}18` }}>
                                  <Icon className="h-3.5 w-3.5" style={{ color: item.color }} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[11px] font-semibold truncate">{item.label}</p>
                                  <p className="text-[10px] text-muted-foreground truncate">{item.description}</p>
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right config panel */}
        {selectedNode && !pickerAfterId && (
          <div className="w-64 shrink-0 border-l bg-background overflow-y-auto scrollbar-thin">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <div>
                <p className="text-xs font-bold">Configure node</p>
                <p className="text-[10px] text-muted-foreground capitalize">{selectedNode.type} step</p>
              </div>
              <button onClick={() => setSelectedNodeId(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="p-4">
              <NodeConfigPanel
                node={selectedNode}
                onUpdate={update => updateNode(selectedNode.id, update)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
