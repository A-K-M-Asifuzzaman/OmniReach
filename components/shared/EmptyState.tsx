import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { GradientButton } from './GradientButton'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: { label: string; onClick: () => void }
  className?: string
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center px-4', className)}>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
        <Icon className="h-7 w-7 text-muted-foreground" />
      </div>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground max-w-xs leading-relaxed">{description}</p>
        )}
      </div>
      {action && (
        <GradientButton size="sm" onClick={action.onClick}>{action.label}</GradientButton>
      )}
    </div>
  )
}
