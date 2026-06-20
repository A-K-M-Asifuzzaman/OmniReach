'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '@/lib/store/app'
import { listenCampaigns, addCampaign as fbAdd, deleteCampaign as fbDelete } from '@/lib/firebase/db'
import { mockCampaigns } from '@/lib/mock/campaigns'
import type { Campaign } from '@/types'

export function useCampaigns() {
  const { workspace } = useAppStore()
  const workspaceId = workspace?.id ?? 'ws_1'

  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const unsub = listenCampaigns(
      workspaceId,
      data => { setCampaigns(data); setLoading(false) },
      () => { setCampaigns(mockCampaigns); setLoading(false) },
    )
    return () => unsub()
  }, [workspaceId])

  const create = useCallback((data: Omit<Campaign, 'id' | 'createdAt'>) =>
    fbAdd({ ...data, workspaceId }), [workspaceId])

  const remove = useCallback((id: string) =>
    fbDelete(id), [])

  return { campaigns, loading, create, remove }
}
