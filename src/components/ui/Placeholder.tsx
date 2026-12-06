import { isProduction } from '@/lib/env'
import { cn } from '@/lib/cn'

const box =
  'grid min-h-40 place-items-center border border-dashed border-ink-mute p-6 text-center text-ink-soft'

/**
 * Content that must be supplied before release. It renders everywhere, and a production build
 * fails while one is present (scripts/prerender.mjs).
 */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div data-placeholder={label} className={cn(box, className)}>
      <p className="t-label">{label}</p>
    </div>
  )
}

/**
 * An optional block awaiting approval. Reviewers see it on previews; production renders nothing.
 */
export function DraftSlot({ label, className }: { label: string; className?: string }) {
  if (isProduction) return null
  return (
    <div data-draft={label} className={cn(box, 'bg-paper', className)}>
      <p>
        <span className="t-label block">{label}</span>
        <span className="t-caption mt-2 block">
          Visible on previews only. Hidden in production until content is approved.
        </span>
      </p>
    </div>
  )
}
