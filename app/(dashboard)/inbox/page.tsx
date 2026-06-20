'use client'

import { useState, useCallback } from 'react'
import { ConversationList } from '@/components/inbox/ConversationList'
import { ChatThread } from '@/components/inbox/ChatThread'
import { ContactInfoPanel } from '@/components/inbox/ContactInfoPanel'
import { useConversations } from '@/lib/hooks/useConversations'
import { db } from '@/lib/firebase'
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore'
import { toast } from 'sonner'
import type { Message } from '@/types'

async function dispatchMessage(channel: string, conv: { id: string; contactPhone?: string; contactEmail?: string; telegramChatId?: string; contact?: { phone?: string; email?: string } }, text: string) {
  const phone = conv.contactPhone ?? conv.contact?.phone
  const email = conv.contactEmail ?? conv.contact?.email
  const chatId = conv.telegramChatId

  if (channel === 'whatsapp' && phone) {
    await fetch('/api/send/whatsapp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: phone, text }),
    })
  } else if (channel === 'email' && email) {
    await fetch('/api/send/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: email, subject: 'Message from OmniReach', text }),
    })
  } else if (channel === 'telegram' && chatId) {
    await fetch('/api/send/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatId, text }),
    })
  }
}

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

  const handleSend = useCallback(async (text: string) => {
    if (!selectedId || !selectedConv) return

    const optimistic: Message = {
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
      [selectedId]: [...(prev[selectedId] ?? []), optimistic],
    }))

    try {
      // Persist to Firestore
      await Promise.all([
        addDoc(collection(db, 'conversations', selectedId, 'messages'), {
          body: text,
          direction: 'outbound',
          status: 'sent',
          createdAt: serverTimestamp(),
        }),
        updateDoc(doc(db, 'conversations', selectedId), {
          lastMessage: text,
          lastMessageAt: serverTimestamp(),
        }),
      ])

      // Dispatch through the real channel
      await dispatchMessage(selectedConv.channel, selectedConv as Parameters<typeof dispatchMessage>[1], text)
    } catch (err) {
      console.error('Send failed:', err)
      toast.error('Message saved but delivery failed — check channel config')
    }
  }, [selectedId, selectedConv])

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
