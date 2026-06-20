'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '@/lib/store/app'
import { listenTemplates, addTemplate as fbAdd, deleteTemplate as fbDelete } from '@/lib/firebase/db'
import { mockTemplates } from '@/lib/mock/templates'
import type { Template } from '@/types'

export function useTemplates() {
  const { workspace } = useAppStore()
  const workspaceId = workspace?.id ?? 'ws_1'

  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const unsub = listenTemplates(
      workspaceId,
      data => { setTemplates(data); setLoading(false) },
      () => { setTemplates(mockTemplates); setLoading(false) },
    )
    return () => unsub()
  }, [workspaceId])

  const create = useCallback((data: Omit<Template, 'id' | 'createdAt'>) =>
    fbAdd({ ...data, workspaceId }), [workspaceId])

  const remove = useCallback((id: string) =>
    fbDelete(id), [])

  return { templates, loading, create, remove }
}
