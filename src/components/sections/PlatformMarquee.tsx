import { MotionToggle } from '@/components/diagrams/MotionToggle'
import { useDiagramMotion } from '@/components/diagrams/motion'
import { platforms } from '@/content/platforms'

/* Each half of the loop must be wider than the widest screen, or a gap would show. */
const REPEAT = 4

/** Continuous logo band: two identical halves slide by exactly one half, so there is no seam. */
export function PlatformMarquee() {
  const ref = useDiagramMotion<HTMLDivElement>()
  const half = Array.from({ length: REPEAT }, () => platforms).flat()
  return (
    <section id="platforms" aria-labelledby="platforms-title" className="platforms">
      <div className="container-page platforms-head">
        <h2 id="platforms-title">Experience across leading platforms</h2>
        <p>
          Connecting commerce, payments and operational systems to create unified business
          visibility.
        </p>
      </div>
      <div ref={ref} className="marquee">
        <ul className="sr-only">
          {platforms.map(({ name }) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-group">
              {half.map(({ name, logo, ratio, height }, i) => (
                <span key={i} className="marquee-item" data-extra={i >= platforms.length}>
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
      <div className="container-page platforms-foot">
        <p>Logos are trademarks of their respective owners.</p>
        <MotionToggle light />
      </div>
    </section>
  )
}
