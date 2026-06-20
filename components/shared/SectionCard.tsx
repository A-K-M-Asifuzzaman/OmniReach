import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface SectionCardProps {
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
  noPadding?: boolean
}

export function SectionCard({ title, description, action, children, className, contentClassName, noPadding }: SectionCardProps) {
  return (
    <div className={cn('rounded-xl border bg-card overflow-hidden card-top-highlight', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b px-5 py-3.5">
          <div>
            {title && <h3 className="text-sm font-semibold">{title}</h3>}
            {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={cn(!noPadding && 'p-5', contentClassName)}>{children}</div>
    </div>
  )
}
