import { cn } from '@/lib/cn'

/** Labels a visual or capability. Public pages do not publish internal delivery status. */
export type Status = 'available' | 'illustrative'

const labels: Record<Status, string> = {
  available: 'Available now',
  illustrative: 'Illustrative',
}
const styles: Record<Status, string> = {
  available: 'bg-sage text-sage-deep',
  illustrative: 'border border-dashed border-ink-mute/60 text-ink-soft',
}

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        't-label inline-block rounded-full px-2.5 py-1 text-[0.75rem]',
        styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  )
}
