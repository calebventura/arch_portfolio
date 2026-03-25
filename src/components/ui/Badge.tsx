interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'success' | 'outline'
  className?: string
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-surface border border-border text-text-secondary',
    accent:  'bg-accent/10 border border-accent/30 text-accent',
    success: 'bg-accent-success/10 border border-accent-success/30 text-accent-success',
    outline: 'border border-border text-text-secondary hover:border-accent hover:text-accent transition-colors',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
