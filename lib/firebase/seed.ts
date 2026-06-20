import { db } from '@/lib/firebase'
import { collection, getDocs, addDoc, query, where, limit } from 'firebase/firestore'
import { mockContacts } from '@/lib/mock/contacts'
import { mockCampaigns } from '@/lib/mock/campaigns'
import { mockTemplates } from '@/lib/mock/templates'
import { mockConversations } from '@/lib/mock/conversations'

export async function seedWorkspaceIfEmpty(workspaceId: string): Promise<void> {
  try {
    const check = await getDocs(
      query(collection(db, 'contacts'), where('workspaceId', '==', workspaceId), limit(1))
    )
    if (!check.empty) return // already seeded

    await Promise.all([
      ...mockContacts.map(c => addDoc(collection(db, 'contacts'), { ...c, workspaceId })),
      ...mockCampaigns.map(c => addDoc(collection(db, 'campaigns'), { ...c, workspaceId })),
      ...mockTemplates.map(t => addDoc(collection(db, 'templates'), { ...t, workspaceId })),
      ...mockConversations.map(c => addDoc(collection(db, 'conversations'), { ...c, workspaceId })),
    ])
    console.info('[OmniReach] Workspace seeded with mock data')
  } catch (err) {
    // Firestore not configured or offline — silent failure, app uses mock data
    console.warn('[OmniReach] Seed skipped (Firestore unavailable):', (err as Error).message)
  }
}
