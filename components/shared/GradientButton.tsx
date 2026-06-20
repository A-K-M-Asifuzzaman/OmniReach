import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'ghost'
}

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, size = 'md', variant = 'default', children, ...props }, ref) => {
    const sizes = { sm: 'h-7 px-3 text-xs gap-1.5', md: 'h-9 px-4 text-sm gap-2', lg: 'h-11 px-6 text-base gap-2.5' }
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
          'disabled:pointer-events-none disabled:opacity-50',
          variant === 'default' && 'brand-gradient text-white hover:opacity-90 shadow-sm hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-px',
          variant === 'outline' && 'border-2 border-purple-500 text-purple-400 hover:bg-purple-500/10',
          variant === 'ghost' && 'text-purple-400 hover:bg-purple-500/10',
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
GradientButton.displayName = 'GradientButton'
