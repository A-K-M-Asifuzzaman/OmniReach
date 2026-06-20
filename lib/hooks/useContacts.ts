'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '@/lib/store/app'
import {
  listenContacts, addContact as fbAdd,
  updateContact as fbUpdate, deleteContact as fbDelete,
} from '@/lib/firebase/db'
import { mockContacts } from '@/lib/mock/contacts'
import type { Contact } from '@/types'

export function useContacts() {
  const { workspace } = useAppStore()
  const workspaceId = workspace?.id ?? 'ws_1'

  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [usingMock, setUsingMock] = useState(false)

  useEffect(() => {
    setLoading(true)
    const unsub = listenContacts(
      workspaceId,
      data => { setContacts(data); setLoading(false) },
      () => { setContacts(mockContacts); setUsingMock(true); setLoading(false) },
    )
    return () => unsub()
  }, [workspaceId])

  const add = useCallback((data: Omit<Contact, 'id' | 'createdAt'>) =>
    fbAdd({ ...data, workspaceId }), [workspaceId])

  const update = useCallback((id: string, patch: Partial<Contact>) =>
    fbUpdate(id, patch), [])

  const remove = useCallback((id: string) =>
    fbDelete(id), [])

  return { contacts, loading, usingMock, add, update, remove }
}
