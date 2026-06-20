'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '@/lib/store/app'
import { listenConversations, updateConversation as fbUpdate } from '@/lib/firebase/db'
import { mockConversations } from '@/lib/mock/conversations'
import type { Conversation } from '@/types'

export function useConversations() {
  const { workspace } = useAppStore()
  const workspaceId = workspace?.id ?? 'ws_1'

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const unsub = listenConversations(
      workspaceId,
      data => { setConversations(data); setLoading(false) },
      () => { setConversations(mockConversations); setLoading(false) },
    )
    return () => unsub()
  }, [workspaceId])

  const markRead = useCallback((id: string) =>
    fbUpdate(id, { unreadCount: 0 }), [])

  const changeStatus = useCallback((id: string, status: Conversation['status']) =>
    fbUpdate(id, { status }), [])

  return { conversations, loading, markRead, changeStatus }
}
