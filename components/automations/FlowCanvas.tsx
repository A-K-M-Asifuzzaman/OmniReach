'use client'

import { useState } from 'react'
import {
  Zap, Play, GitBranch, Clock, Sparkles, Plus, Trash2,
  MessageCircle, Mail, MessageSquare, Tag, UserPlus,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { AutomationNode, AutomationEdge } from '@/types'

export const NODE_TYPE_CFG = {
  trigger: { color: '#8b5cf6', Icon: Zap, label: 'Trigger', badge: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
  action: { color: '#10b981', Icon: Play, label: 'Action', badge: 'bg-green-500/15 text-green-500 border-green-500/30' },
  condition: { color: '#3b82f6', Icon: GitBranch, label: 'Condition', badge: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  delay: { color: '#f59e0b', Icon: Clock, label: 'Delay', badge: 'bg-amber-500/15 text-amber-500 border-amber-500/30' },
  ai: { color: '#d946ef', Icon: Sparkles, label: 'AI Step', badge: 'bg-pink-500/15 text-pink-400 border-pink-500/30' },
} as const

const ACTION_ICONS: Record<string, React.ElementType> = {
  whatsapp: MessageCircle,
  email: Mail,
  sms: MessageSquare,
  add_tag: Tag,
  remove_tag: Tag,
  notify_agent: UserPlus,
}

export function getNodeSummary(node: AutomationNode): string {
  const cfg = node.config
  if (node.type === 'trigger') {
    if (cfg.event) return String(cfg.event).replace('.', ' ').replace(/_/g, ' ')
    if (cfg.keywords) return `keywords: ${(cfg.keywords as string[]).slice(0, 2).join(', ')}...`
    return 'Configure trigger…'
  }
  if (node.type === 'action') {
    const ch = String(cfg.channel ?? '')
    return ch ? `via ${ch}${cfg.templateId ? ` · ${cfg.templateId}` : ''}` : 'Configure action…'
  }
  if (node.type === 'delay') {
    const secs = Number(cfg.duration ?? 0)
    if (!secs) return 'Set duration…'
    if (secs < 3600) return `${Math.round(secs / 60)} minutes`
    if (secs < 86400) return `${Math.round(secs / 3600)} hours`
    return `${Math.round(secs / 86400)} days`
  }
  if (node.type === 'condition') return String(cfg.check ?? 'Define condition…').replace('.', ' ')
  if (node.type === 'ai') return String(cfg.action ?? 'AI action').replace(/_/g, ' ')
  return 'Configure…'
}

interface FlowCanvasProps {
  nodes: AutomationNode[]
  edges: AutomationEdge[]
  interactive?: boolean
  selectedNodeId?: string | null
  onSelectNode?: (id: string) => void
  onDeleteNode?: (id: string) => void
  onAddNodeAfter?: (afterId: string) => void
}

function NodeCard({
  node, edges, selected, interactive, onSelect, onDelete,
}: {
  node: AutomationNode
  edges: AutomationEdge[]
  selected?: boolean
  interactive?: boolean
  onSelect?: () => void
  onDelete?: () => void
}) {
  const typeCfg = NODE_TYPE_CFG[node.type as keyof typeof NODE_TYPE_CFG] ?? NODE_TYPE_CFG.action
  const Icon = typeCfg.Icon
  const ActionIcon = node.type === 'action' && node.config.channel
    ? (ACTION_ICONS[String(node.config.channel)] ?? Play)
    : Icon

  return (
    <div
      onClick={onSelect}
      className={cn(
        'relative flex min-w-44 max-w-52 flex-col gap-2.5 rounded-xl border bg-card p-4 transition-all duration-150 shadow-sm',
        interactive && 'cursor-pointer',
        selected
          ? 'border-primary ring-1 ring-primary/30 shadow-md shadow-primary/10'
          : interactive && 'hover:border-primary/40 hover:shadow-md',
      )}
    >
      {/* Type badge */}
      <div className="flex items-center justify-between gap-1">
        <span className={cn('rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide', typeCfg.badge)}>
          {typeCfg.label}
        </span>
        {interactive && (
          <button
            onClick={e => { e.stopPropagation(); onDelete?.() }}
            className="flex h-5 w-5 items-center justify-center rounded-md text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Icon + label */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: `${typeCfg.color}18` }}>
          <ActionIcon className="h-4 w-4" style={{ color: typeCfg.color }} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold leading-tight truncate">{node.label}</p>
          <p className="text-[10px] text-muted-foreground truncate mt-0.5 capitalize">{getNodeSummary(node)}</p>
        </div>
      </div>

      {/* Outgoing edge labels */}
      {edges.filter(e => e.source === node.id && e.label).map(e => (
        <div key={e.id} className="flex items-center gap-1 text-[9px] text-muted-foreground">
          <ChevronRight className="h-3 w-3 text-blue-400 shrink-0" />
          <span className="font-medium text-blue-400">{e.label}</span>
        </div>
      ))}
    </div>
  )
}

function AddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-border bg-background text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
    >
      <Plus className="h-3.5 w-3.5" />
    </button>
  )
}

function Connector({ label }: { label?: string }) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      <div className="h-px w-4 bg-border" />
      <svg width="12" height="8" viewBox="0 0 12 8" className="text-border shrink-0">
        <path d="M0 4 H8 M6 1 L10 4 L6 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && (
        <span className="text-[9px] font-semibold text-blue-400 bg-blue-500/10 rounded px-1 py-0.5">{label}</span>
      )}
      <div className="h-px w-4 bg-border" />
    </div>
  )
}

export function FlowCanvas({
  nodes, edges, interactive = false, selectedNodeId,
  onSelectNode, onDeleteNode, onAddNodeAfter,
}: FlowCanvasProps) {
  // Sort nodes by x position for display order
  const sorted = [...nodes].sort((a, b) => a.position.x - b.position.x)

  return (
    <div className="overflow-x-auto scrollbar-thin pb-4">
      <div className="flex items-center gap-0 min-w-max px-2 py-4">
        {sorted.map((node, i) => {
          // Find edge connecting prev node to this one
          const inEdge = i > 0 ? edges.find(e => e.target === node.id) : null

          return (
            <div key={node.id} className="flex items-center gap-0">
              {i > 0 && (
                <>
                  <Connector label={inEdge?.label} />
                  {interactive && (
                    <>
                      <AddButton onClick={() => onAddNodeAfter?.(sorted[i - 1].id)} />
                      <div className="h-px w-3 bg-border" />
                    </>
                  )}
                </>
              )}
              <NodeCard
                node={node}
                edges={edges}
                selected={selectedNodeId === node.id}
                interactive={interactive}
                onSelect={() => onSelectNode?.(node.id)}
                onDelete={() => onDeleteNode?.(node.id)}
              />
            </div>
          )
        })}

        {/* Add first node or end node */}
        {interactive && (
          <>
            <Connector />
            <AddButton onClick={() => onAddNodeAfter?.(sorted[sorted.length - 1]?.id ?? '')} />
          </>
        )}

        {/* End cap */}
        {!interactive && nodes.length > 0 && (
          <>
            <Connector />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-green-500/40 bg-green-500/10">
              <div className="h-2 w-2 rounded-full bg-green-500" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
