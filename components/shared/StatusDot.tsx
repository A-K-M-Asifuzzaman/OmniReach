import { cn } from '@/lib/utils'

type Status = 'online' | 'offline' | 'away' | 'busy' | 'connected' | 'disconnected' | 'error' | 'pending'

const colors: Record<Status, string> = {
  online: 'bg-green-500',
  connected: 'bg-green-500',
  offline: 'bg-gray-400',
  disconnected: 'bg-gray-400',
  away: 'bg-yellow-500',
  busy: 'bg-red-500',
  error: 'bg-red-500',
  pending: 'bg-orange-400',
}

interface StatusDotProps {
  status: Status
  pulse?: boolean
  className?: string
}

export function StatusDot({ status, pulse, className }: StatusDotProps) {
  return (
    <span className={cn('relative inline-flex rounded-full', colors[status], className ?? 'h-2 w-2')}>
      {pulse && (status === 'online' || status === 'connected') && (
        <span className={cn('absolute inset-0 rounded-full animate-ping opacity-75', colors[status])} />
      )}
    </span>
  )
}
