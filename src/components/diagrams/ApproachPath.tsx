import { Reveal } from '@/components/ui/Reveal'
import { approach } from '@/content/identity'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

/* A knot that unwinds into a straight line: loops, then waves, then a clear direction. */
function strand(radius: number, height: number, phase: number) {
  const points = Array.from({ length: 421 }, (_, i) => {
    const t = i / 420
    const decay = Math.max(0, 1 - t / 0.74) ** 2
    const turn = t * 48 + phase
    const x = 62 + 1130 * t + radius * decay * Math.cos(turn)
    const y = 80 + height * decay * Math.sin(turn)
    return `${x.toFixed(1)} ${y.toFixed(1)}`
  })
  return `M${points.join(' L')}`
}
const main = strand(54, 64, 3.1)
const ghost = strand(40, 74, 0.6)

/* Marker positions line up with the four text columns below. */
const markers = approach.map((_, i) => 12 + i * 308)

export function ApproachPath() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div>
      <div ref={ref} className="approach-path">
        <svg
          className="dg"
          viewBox="0 0 1200 160"
          preserveAspectRatio="none"
          role="img"
          aria-label="A tangled line gradually unwinds into one clear, straight path as the work moves from understanding the problem to engineering the solution."
        >
          <defs>
            <linearGradient id="unwind" gradientUnits="userSpaceOnUse" x1="0" x2="1200">
              <stop offset="0" stopColor="#8b8f97" />
              <stop offset="0.7" stopColor="#ff5900" />
            </linearGradient>
          </defs>
          <path d={ghost} className="approach-ghost" />
          <path d={main} className="approach-line" pathLength={1} />
          <g className="hidden md:inline">
            {markers.map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={80}
                r={i === 3 ? 9 : 7}
                className="approach-marker"
                data-last={i === 3}
              />
            ))}
          </g>
          <Signal path={main} duration={11} r={5} />
          <Signal path={main} duration={11} delay={5.5} r={4} />
        </svg>
      </div>
      <ol className="approach-steps">
        {approach.map(({ title, detail }, i) => (
          <Reveal as="li" key={title} delay={i * 90}>
            <p className="t-label text-copper-deep">0{i + 1}</p>
            <h3 className="t-h3 mt-2">{title}</h3>
            <p className="t-body mt-2">{detail}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
