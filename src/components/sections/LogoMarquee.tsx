import { LogoRow, type LogoItem } from './LogoRow'

/**
 * A slow, endless row of logos. The list appears four times so each half of the track is wider than
 * the screen, and the track slides by exactly one half for a seamless loop. Only the first copy is
 * read by assistive technology. It rests under reduced motion and while hovered or focused.
 */
export function LogoMarquee({
  items,
  labelledBy,
}: {
  items: readonly LogoItem[]
  labelledBy: string
}) {
  return (
    <div className="logo-marquee">
      <div className="logo-marquee-track">
        <LogoRow items={items} labelledBy={labelledBy} />
        {[1, 2, 3].map((n) => (
          <div key={n} aria-hidden="true">
            <LogoRow items={items} />
          </div>
        ))}
      </div>
    </div>
  )
}
