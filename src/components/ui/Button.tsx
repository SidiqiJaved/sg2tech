import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'copper' | 'ghost-dark'

const base =
  'group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-control px-6 py-3.5 text-[0.95rem] font-bold leading-snug transition-[background,color,box-shadow,transform] duration-300 active:translate-y-px'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  copper: 'bg-accent text-on-accent hover:bg-on-dark hover:text-dark',
  secondary:
    'border border-fg/70 text-fg hover:bg-fg hover:text-page [.on-dark_&]:border-on-dark/40 [.on-dark_&]:text-on-dark [.on-dark_&]:hover:bg-on-dark [.on-dark_&]:hover:text-dark',
  'ghost-dark': 'border border-on-dark/50 text-on-dark hover:bg-on-dark hover:text-dark',
}

interface Props {
  to: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}

export function Button({ to, children, variant = 'primary', arrow = true, className }: Props) {
  return (
    <Link to={to} className={cn(base, variants[variant], className)}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        />
      )}
    </Link>
  )
}

export function TextLink({
  to,
  children,
  className,
}: {
  to: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link
      to={to}
      className={cn(
        // Padding with an equal negative margin enlarges the tap area (24px+, 44px on phones) without moving the layout.
        'group -my-1.5 inline-flex items-center gap-2 py-1.5 font-medium text-accent-text underline decoration-accent/40 underline-offset-[6px] hover:decoration-accent-text max-sm:-my-3 max-sm:py-3',
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  )
}
