import { useDiagramMotion } from '@/components/diagrams/motion'
import { integrations } from '@/content/platforms'

/* Each half of the loop must be wider than the widest screen, or a gap would show. */
const REPEAT = 4

/**
 * Continuous logo band: two identical halves slide by exactly one half, so there is no seam.
 * Without JavaScript or under reduced motion it is a still row with each logo once.
 */
export function LogoMarquee() {
  const ref = useDiagramMotion<HTMLDivElement>()
  const half = Array.from({ length: REPEAT }, () => integrations).flat()
  return (
    <div ref={ref} className="marquee">
      <ul className="sr-only">
        {integrations.map(({ name }) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-group">
            {half.map(({ name, logo, ratio, height }, i) => (
              <span key={i} className="marquee-item" data-extra={i >= integrations.length}>
                <img
                  src={logo}
                  alt=""
                  title={name}
                  width={Math.round(height * ratio)}
                  height={height}
                  style={{ height: `calc(${height}px * var(--logo-scale))` }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
