import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

/** Page-closing invitation. */
export function CtaBand({
  eyebrow = 'Start a conversation',
  title = 'What challenge are you trying to solve?',
  lead = 'Tell us what is not working, what could work better or what you want to make possible. You do not need a finished brief.',
  primary = { label: 'Start a conversation', to: '/contact/' },
  secondary,
  id,
  visual,
}: {
  eyebrow?: string
  title?: ReactNode
  lead?: ReactNode
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
  id?: string
  visual?: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        'on-dark section-y border-t border-edge-dark bg-dark text-on-dark',
        !!visual && '!pt-0',
      )}
    >
      <div className="container-page">
        {visual}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            {eyebrow && <p className="t-label mb-5 text-accent-lift">{eyebrow}</p>}
            <h2 className="t-h1 max-w-3xl">{title}</h2>
          </div>
          <div>
            <p className="t-lead">{lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to={primary.to}>{primary.label}</Button>
              {secondary && (
                <Button to={secondary.to} variant="secondary">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Opening block for interior pages: the same charcoal stage as the homepage hero. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  actions,
  aside,
  wideAside = false,
  compact = false,
}: {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  aside?: ReactNode
  /** Gives the aside more than half of the width, for a picture that carries small text. */
  wideAside?: boolean
  /** Tighter spacing for pages that lead straight into their content. */
  compact?: boolean
}) {
  return (
    <section
      className={cn(
        'on-dark bg-dark text-on-dark',
        compact ? 'py-10 sm:py-12 lg:py-14' : 'py-14 sm:py-20 lg:py-24',
      )}
    >
      <div
        className={cn(
          'container-page grid gap-10',
          !!aside && 'lg:items-center lg:gap-16',
          !!aside && (wideAside ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'lg:grid-cols-2'),
        )}
      >
        <div className="min-w-0">
          <p className="t-label mb-5 text-accent-lift">{eyebrow}</p>
          <h1 className="t-h1 max-w-3xl">{title}</h1>
          <p className={cn('t-lead max-w-2xl', compact ? 'mt-4' : 'mt-6')}>{lead}</p>
          {actions && (
            <div className={cn('flex flex-wrap gap-3', compact ? 'mt-6' : 'mt-8')}>{actions}</div>
          )}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  )
}
