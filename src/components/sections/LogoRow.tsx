import { cn } from '@/lib/cn'

/** Rendered logo height in pixels (see .logo-row in narrative.css), used to set the image's size. */
const LOGO_HEIGHT = 32

export interface LogoItem {
  name: string
  /** Missing when the file has not been added yet: the name is shown as text instead. */
  logo?: string
  /** viewBox width divided by height */
  ratio?: number
  /** Multiplies the row height for artwork that reads small at the standard height. */
  scale?: number
}

/**
 * One row of logos. Every row on the site uses this, so all logos share one height, one muted
 * tone and one baseline.
 */
export function LogoRow({
  items,
  label,
  labelledBy,
  className,
}: {
  items: readonly LogoItem[]
  label?: string
  labelledBy?: string
  className?: string
}) {
  return (
    <ul aria-label={label} aria-labelledby={labelledBy} className={cn('logo-row', className)}>
      {items.map(({ name, logo, ratio, scale }) => (
        <li key={name}>
          {logo ? (
            <img
              src={logo}
              alt={name}
              width={ratio ? Math.round(LOGO_HEIGHT * ratio) : undefined}
              height={LOGO_HEIGHT}
              loading="lazy"
              style={scale ? { height: `calc(var(--logo-h) * ${scale})` } : undefined}
            />
          ) : (
            <span className="logo-name">{name}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
