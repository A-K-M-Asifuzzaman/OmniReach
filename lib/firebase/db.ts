import { db } from '@/lib/firebase'
import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, where, orderBy, limit,
  serverTimestamp, type Unsubscribe,
} from 'firebase/firestore'
import type { Contact, Conversation, Campaign, Template } from '@/types'

/* ── Contacts ────────────────────────────────────────────────────── */
export function listenContacts(
  workspaceId: string,
  cb: (data: Contact[]) => void,
  onErr: (e: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'contacts'),
    where('workspaceId', '==', workspaceId),
    orderBy('createdAt', 'desc'),
  )
  return onSnapshot(q, snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }) as Contact)), onErr)
}

export const addContact = (data: Omit<Contact, 'id' | 'createdAt'>) =>
  addDoc(collection(db, 'contacts'), { ...data, createdAt: serverTimestamp() })

export const updateContact = (id: string, patch: Partial<Contact>) =>
  updateDoc(doc(db, 'contacts', id), patch)

export const deleteContact = (id: string) =>
  deleteDoc(doc(db, 'contacts', id))

/* ── Conversations ───────────────────────────────────────────────── */
export function listenConversations(
  workspaceId: string,
  cb: (data: Conversation[]) => void,
  onErr: (e: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'conversations'),
    where('workspaceId', '==', workspaceId),
    orderBy('lastMessageAt', 'desc'),
    limit(60),
  )
  return onSnapshot(q, snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }) as Conversation)), onErr)
}

export const updateConversation = (id: string, patch: Partial<Conversation>) =>
  updateDoc(doc(db, 'conversations', id), patch)

/* ── Campaigns ───────────────────────────────────────────────────── */
export function listenCampaigns(
  workspaceId: string,
  cb: (data: Campaign[]) => void,
  onErr: (e: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'campaigns'),
    where('workspaceId', '==', workspaceId),
    orderBy('createdAt', 'desc'),
  )
  return onSnapshot(q, snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }) as Campaign)), onErr)
}

export const addCampaign = (data: Omit<Campaign, 'id' | 'createdAt'>) =>
  addDoc(collection(db, 'campaigns'), { ...data, createdAt: serverTimestamp() })

export const deleteCampaign = (id: string) =>
  deleteDoc(doc(db, 'campaigns', id))

/* ── Templates ───────────────────────────────────────────────────── */
export function listenTemplates(
  workspaceId: string,
  cb: (data: Template[]) => void,
  onErr: (e: Error) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'templates'),
    where('workspaceId', '==', workspaceId),
    orderBy('createdAt', 'desc'),
  )
  return onSnapshot(q, snap => cb(snap.docs.map(d => ({ ...d.data(), id: d.id }) as Template)), onErr)
}

export const addTemplate = (data: Omit<Template, 'id' | 'createdAt'>) =>
  addDoc(collection(db, 'templates'), { ...data, createdAt: serverTimestamp() })

export const deleteTemplate = (id: string) =>
  deleteDoc(doc(db, 'templates', id))
