import type { Contact, Segment } from '@/types'
import { mockContacts, mockSegments } from '@/lib/mock/contacts'

export async function getContacts(_workspaceId: string): Promise<Contact[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockContacts
}

export async function getContact(id: string): Promise<Contact | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockContacts.find(c => c.id === id)
}

export async function createContact(data: Partial<Contact>): Promise<Contact> {
  await new Promise(r => setTimeout(r, 600))
  return { ...mockContacts[0], ...data, id: `contact_${Date.now()}` }
}

export async function updateContact(id: string, data: Partial<Contact>): Promise<Contact> {
  await new Promise(r => setTimeout(r, 400))
  const contact = mockContacts.find(c => c.id === id)!
  return { ...contact, ...data }
}

export async function deleteContacts(_ids: string[]): Promise<void> {
  await new Promise(r => setTimeout(r, 500))
}

export async function getSegments(_workspaceId: string): Promise<Segment[]> {
  await new Promise(r => setTimeout(r, 200))
  return mockSegments
}

export async function createSegment(data: Partial<Segment>): Promise<Segment> {
  await new Promise(r => setTimeout(r, 500))
  return { ...mockSegments[0], ...data, id: `seg_${Date.now()}` }
}
