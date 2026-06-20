import type { Conversation, Message } from '@/types'
import { mockConversations, mockMessages } from '@/lib/mock/conversations'

export async function getConversations(_workspaceId: string): Promise<Conversation[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockConversations
}

export async function getConversation(id: string): Promise<Conversation | undefined> {
  await new Promise(r => setTimeout(r, 200))
  return mockConversations.find(c => c.id === id)
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockMessages[conversationId] ?? []
}

export async function sendMessage(conversationId: string, content: string, type: Message['type'] = 'text'): Promise<Message> {
  await new Promise(r => setTimeout(r, 400))
  return {
    id: `msg_${Date.now()}`,
    conversationId,
    content,
    type,
    status: 'sending',
    sender: 'agent',
    senderId: 'user_1',
    createdAt: new Date().toISOString(),
  }
}

export async function closeConversation(_id: string): Promise<void> {
  await new Promise(r => setTimeout(r, 300))
}

export async function assignConversation(_id: string, _agentId: string): Promise<void> {
  await new Promise(r => setTimeout(r, 300))
}
