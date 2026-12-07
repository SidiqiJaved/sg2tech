import type { ReactNode } from 'react'

/**
 * A slow, endless row. The list is repeated once, aria-hidden, so the loop has no seam. Reduced
 * motion shows the single list as a still, wrapped row. Hovering or focusing the row pauses it.
 */
export function Marquee({ label, children }: { label: string; children: ReactNode[] }) {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <ul aria-label={label}>{children}</ul>
        <ul aria-hidden="true">{children}</ul>
      </div>
    </div>
  )
}
