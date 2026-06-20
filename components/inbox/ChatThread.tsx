'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Check, CheckCheck, ChevronLeft, Loader2, Paperclip, Send,
  Smile, Sparkles, MoreVertical, Phone, Video, UserCheck, X,
  MessageCircle, Mail, Globe, Camera, MessageSquare,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { mockMessages } from '@/lib/mock/conversations'
import type { Conversation, Message } from '@/types'

const CHANNEL_CONFIG: Record<string, { Icon: React.ElementType; color: string; label: string }> = {
  whatsapp: { Icon: MessageCircle, color: '#25D366', label: 'WhatsApp' },
  email: { Icon: Mail, color: '#8b5cf6', label: 'Email' },
  facebook: { Icon: Globe, color: '#1877f2', label: 'Facebook' },
  instagram: { Icon: Camera, color: '#e1306c', label: 'Instagram' },
  sms: { Icon: MessageSquare, color: '#f59e0b', label: 'SMS' },
}

const STATUS_BADGE: Record<string, string> = {
  open: 'bg-green-500/10 text-green-500',
  pending: 'bg-amber-500/10 text-amber-500',
  closed: 'bg-muted text-muted-foreground',
}

const AI_SUGGESTIONS = [
  "Your order is confirmed and being packed! You'll receive a shipping notification within 24 hours with full tracking details.",
  "I've checked on your order — great news! It's confirmed and will ship shortly. Is there anything else I can help with?",
  "Thanks for following up! Your order is in our system and on its way to dispatch. Expect an update by tomorrow morning.",
]

function MessageStatusIcon({ status }: { status: string }) {
  if (status === 'read') return <CheckCheck className="h-3 w-3 text-blue-400" />
  if (status === 'delivered') return <CheckCheck className="h-3 w-3 text-muted-foreground/60" />
  return <Check className="h-3 w-3 text-muted-foreground/60" />
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

function formatDateSep(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000)
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

function groupMessages(messages: Message[]) {
  const groups: Array<{ date: string; messages: Message[] }> = []
  for (const msg of messages) {
    const date = new Date(msg.createdAt).toDateString()
    const last = groups[groups.length - 1]
    if (last && last.date === date) {
      last.messages.push(msg)
    } else {
      groups.push({ date, messages: [msg] })
    }
  }
  return groups
}

interface ChatThreadProps {
  conversation: Conversation | undefined
  sentMessages: Message[]
  onBack: () => void
  onSend: (text: string) => void
  onShowContact: () => void
}

export function ChatThread({ conversation, sentMessages, onBack, onSend, onShowContact }: ChatThreadProps) {
  const [inputText, setInputText] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([])
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const baseMessages = conversation ? (mockMessages[conversation.id] ?? []) : []
  const allMessages = [...baseMessages, ...sentMessages]
  const groups = groupMessages(allMessages)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [allMessages.length])

  const autoResize = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`
  }

  const handleSend = useCallback(() => {
    const text = inputText.trim()
    if (!text) return
    onSend(text)
    setInputText('')
    setAiSuggestions([])
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }, [inputText, onSend])

  const handleAiSuggest = async () => {
    setAiLoading(true)
    setAiSuggestions([])
    await new Promise(r => setTimeout(r, 900))
    setAiSuggestions(AI_SUGGESTIONS)
    setAiLoading(false)
  }

  if (!conversation) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-muted/20">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-card border shadow-sm">
          <MessageCircle className="h-7 w-7 text-muted-foreground/40" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">No conversation selected</p>
          <p className="mt-1 text-xs text-muted-foreground">Pick a conversation from the left to start chatting</p>
        </div>
      </div>
    )
  }

  const ch = CHANNEL_CONFIG[conversation.channel] ?? CHANNEL_CONFIG.whatsapp
  const ChIcon = ch.Icon
  const initials = conversation.contact?.name?.split(' ').map(n => n[0]).join('') ?? 'U'

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Chat header */}
      <div className="flex shrink-0 items-center gap-3 border-b bg-background/90 backdrop-blur-sm px-4 py-3">
        <button
          onClick={onBack}
          className="md:hidden flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <Avatar className="h-9 w-9 shrink-0">
          <AvatarImage src={conversation.contact?.avatar} />
          <AvatarFallback className="text-xs brand-gradient text-white font-bold">{initials}</AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold truncate">{conversation.contact?.name}</p>
            <div className="flex items-center gap-1 shrink-0 rounded-full px-1.5 py-0.5 border text-[10px] font-medium" style={{ color: ch.color, borderColor: `${ch.color}40`, background: `${ch.color}12` }}>
              <ChIcon className="h-2.5 w-2.5" />
              {ch.label}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={cn('rounded-md px-1.5 py-0.5 text-[9px] font-semibold capitalize', STATUS_BADGE[conversation.status])}>
              {conversation.status}
            </span>
            {conversation.assignedTo && (
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <UserCheck className="h-3 w-3" /> Assigned
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button onClick={onShowContact} className="hidden sm:flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" title="Contact info">
            <UserCheck className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
            <Phone className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-4">
        {groups.map((group, gi) => (
          <div key={gi} className="space-y-2">
            {/* Date separator */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border/40" />
              <span className="shrink-0 text-[10px] text-muted-foreground bg-background px-2">{formatDateSep(group.messages[0].createdAt)}</span>
              <div className="flex-1 h-px bg-border/40" />
            </div>

            {group.messages.map((msg, mi) => {
              const isAgent = msg.sender === 'agent'
              const prevMsg = group.messages[mi - 1]
              const showAvatar = !prevMsg || prevMsg.sender !== msg.sender

              return (
                <div key={msg.id} className={cn('flex items-end gap-2', isAgent ? 'flex-row-reverse' : 'flex-row')}>
                  {/* Avatar placeholder to maintain spacing */}
                  <div className="w-7 shrink-0">
                    {!isAgent && showAvatar && (
                      <Avatar className="h-7 w-7">
                        <AvatarImage src={conversation.contact?.avatar} />
                        <AvatarFallback className="text-[9px] brand-gradient text-white font-bold">{initials}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>

                  <div className={cn('flex max-w-[70%] flex-col gap-1', isAgent ? 'items-end' : 'items-start')}>
                    <div
                      className={cn(
                        'rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm',
                        isAgent
                          ? 'brand-gradient text-white rounded-br-sm'
                          : 'bg-card border text-foreground rounded-bl-sm',
                      )}
                    >
                      {msg.content}
                    </div>
                    <div className={cn('flex items-center gap-1 text-[10px] text-muted-foreground', isAgent && 'flex-row-reverse')}>
                      <span>{formatTime(msg.createdAt)}</span>
                      {isAgent && msg.status && <MessageStatusIcon status={msg.status} />}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* AI Suggestions */}
      {aiSuggestions.length > 0 && (
        <div className="shrink-0 border-t bg-muted/20 px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-400">
              <Sparkles className="h-3 w-3" />
              AI Suggested Replies
            </div>
            <button onClick={() => setAiSuggestions([])} className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-1.5">
            {aiSuggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => { setInputText(s); setAiSuggestions([]); textareaRef.current?.focus() }}
                className="w-full rounded-lg border bg-background px-3 py-2 text-left text-xs text-foreground/80 hover:border-primary/40 hover:bg-primary/5 hover:text-foreground transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message input */}
      <div className="shrink-0 border-t bg-background px-4 pt-3 pb-4">
        <div className="rounded-xl border bg-card overflow-hidden focus-within:border-primary/50 transition-colors shadow-sm">
          <textarea
            ref={textareaRef}
            value={inputText}
            onChange={e => { setInputText(e.target.value); autoResize() }}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            placeholder={`Message via ${ch.label}…`}
            rows={1}
            className="w-full resize-none bg-transparent px-4 pt-3 pb-1 text-sm outline-none placeholder:text-muted-foreground/60 max-h-32 leading-relaxed"
          />
          <div className="flex items-center justify-between px-3 pb-2.5">
            <div className="flex items-center gap-0.5">
              <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                <Smile className="h-4 w-4" />
              </button>
              <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                <Paperclip className="h-4 w-4" />
              </button>
              <button
                onClick={handleAiSuggest}
                disabled={aiLoading}
                className="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-purple-400 hover:bg-purple-500/10 transition-colors disabled:opacity-50"
              >
                {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                AI Suggest
              </button>
            </div>
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient text-white shadow-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <p className="mt-1.5 text-center text-[10px] text-muted-foreground/50">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  )
}
