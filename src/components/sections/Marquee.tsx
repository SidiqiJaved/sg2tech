import type { ReactNode } from 'react'

/**
 * A slow, endless row. The list is repeated once, aria-hidden, so the loop has no seam. Reduced
 * motion shows the single list as a still, wrapped row. The parent supplies the pause control.
 */
export function Marquee({
  label,
  reverse = false,
  children,
}: {
  label: string
  reverse?: boolean
  children: ReactNode[]
}) {
  return (
    <div className="marquee" data-reverse={reverse || undefined}>
      <div className="marquee-track">
        <ul aria-label={label}>{children}</ul>
        <ul aria-hidden="true">{children}</ul>
      </div>
    </div>
  )
}
