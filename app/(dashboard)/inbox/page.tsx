'use client'

import { useState, useCallback } from 'react'
import { ConversationList } from '@/components/inbox/ConversationList'
import { ChatThread } from '@/components/inbox/ChatThread'
import { ContactInfoPanel } from '@/components/inbox/ContactInfoPanel'
import { useConversations } from '@/lib/hooks/useConversations'
import type { Message } from '@/types'

export default function InboxPage() {
  const { conversations, markRead, changeStatus } = useConversations()
  const [selectedId, setSelectedId] = useState<string | null>('conv_1')
  const [sentMessages, setSentMessages] = useState<Record<string, Message[]>>({})
  const [showContactPanel, setShowContactPanel] = useState(true)
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list')

  const selectedConv = conversations.find(c => c.id === selectedId)
  const convSentMessages = selectedId ? (sentMessages[selectedId] ?? []) : []

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
    setMobileView('chat')
    markRead(id)
  }, [markRead])

  const handleBack = useCallback(() => {
    setMobileView('list')
  }, [])

  const handleSend = useCallback((text: string) => {
    if (!selectedId) return
    const newMsg: Message = {
      id: `msg_sent_${Date.now()}`,
      conversationId: selectedId,
      content: text,
      type: 'text',
      status: 'sent',
      sender: 'agent',
      senderId: 'user_1',
      createdAt: new Date().toISOString(),
    }
    setSentMessages(prev => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), newMsg],
    }))
  }, [selectedId])

  return (
    <div className="-m-4 md:-m-6 h-[calc(100vh-3.5rem)] flex overflow-hidden">
      {/* Left — Conversation list */}
      <div className={`
        w-full md:w-72 lg:w-80 border-r flex-shrink-0 flex flex-col overflow-hidden
        ${mobileView === 'chat' ? 'hidden md:flex' : 'flex'}
      `}>
        <ConversationList
          conversations={conversations}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </div>

      {/* Middle — Chat thread */}
      <div className={`
        flex-1 flex flex-col overflow-hidden min-w-0
        ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}
      `}>
        <ChatThread
          conversation={selectedConv}
          sentMessages={convSentMessages}
          onBack={handleBack}
          onSend={handleSend}
          onShowContact={() => setShowContactPanel(v => !v)}
        />
      </div>

      {/* Right — Contact info panel */}
      {showContactPanel && (
        <div className="hidden xl:flex w-72 2xl:w-80 border-l flex-col flex-shrink-0 overflow-hidden">
          <ContactInfoPanel
            conversation={selectedConv}
            onClose={() => setShowContactPanel(false)}
          />
        </div>
      )}
    </div>
  )
}
