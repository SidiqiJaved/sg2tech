import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

/** Native <details> accordion: accessible and works without JavaScript. */
export function Faq({ items }: { items: Array<{ q: string; a: ReactNode }> }) {
  return (
    <div className="border-t border-ink/80">
      {items.map((it) => (
        <details key={it.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl tracking-tight marker:hidden [&::-webkit-details-marker]:hidden sm:text-2xl">
            {it.q}
            <Plus
              aria-hidden
              size={22}
              className="shrink-0 text-copper-deep transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="t-body max-w-3xl space-y-3 pb-8">{it.a}</div>
        </details>
      ))}
    </div>
  )
}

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
        'on-dark section-y border-t border-line-dark bg-ink text-white',
        !!visual && '!pt-0',
      )}
    >
      <div className="container-page">
        {visual}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            {eyebrow && <p className="t-label mb-5 text-copper-lift">{eyebrow}</p>}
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
}: {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  actions?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="on-dark bg-ink py-14 text-white sm:py-20 lg:py-24">
      <div
        className={cn(
          'container-page grid gap-10',
          !!aside && 'lg:grid-cols-2 lg:items-center lg:gap-16',
        )}
      >
        <div className="min-w-0">
          <p className="t-label mb-5 text-copper-lift">{eyebrow}</p>
          <h1 className="t-h1 max-w-3xl">{title}</h1>
          <p className="t-lead mt-6 max-w-2xl">{lead}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  )
}
