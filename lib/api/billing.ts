import type { Transaction } from '@/types'
import { mockTransactions } from '@/lib/mock/tickets'

export async function getTransactions(_workspaceId: string): Promise<Transaction[]> {
  await new Promise(r => setTimeout(r, 300))
  return mockTransactions
}

export async function topUpWallet(_amount: number, _method: string): Promise<void> {
  await new Promise(r => setTimeout(r, 1500))
}

export async function getInvoices(_workspaceId: string) {
  await new Promise(r => setTimeout(r, 300))
  return [
    { id: 'inv_1', period: 'June 2024', amount: 99.0, status: 'paid', pdfUrl: '#', createdAt: '2024-06-01T00:00:00Z' },
    { id: 'inv_2', period: 'May 2024', amount: 99.0, status: 'paid', pdfUrl: '#', createdAt: '2024-05-01T00:00:00Z' },
    { id: 'inv_3', period: 'April 2024', amount: 79.0, status: 'paid', pdfUrl: '#', createdAt: '2024-04-01T00:00:00Z' },
  ]
}
