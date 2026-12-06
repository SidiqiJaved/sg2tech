import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

/* Barriers with ever wider openings: the path passes through and the space beyond opens up. */
const walls = [
  [210, 11],
  [350, 20],
  [490, 31],
  [630, 45],
  [770, 62],
] as const
const through = 'M0 100 H800'
const beyond = [18, 59, 100, 141, 182].map((y) => `M800 100 C930 100 960 ${y} 1196 ${y}`)

export function Horizon() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div ref={ref} className="horizon">
      <svg
        className="dg"
        viewBox="0 0 1200 200"
        role="img"
        aria-label="A path passes through a series of barriers whose openings grow wider, then fans out into open possibilities."
      >
        <path d="M0 44 L210 76 M0 160 L210 126" className="dg-line dg-faint dg-dash" />
        {walls.map(([x, gap]) => (
          <path
            key={x}
            d={`M${x} 8 V${100 - gap} M${x} ${100 + gap} V192`}
            className="horizon-wall"
          />
        ))}
        <path d={through} className="dg-link" />
        {beyond.map((d, i) => (
          <path key={d} d={d} className={i === 2 ? 'dg-link' : 'dg-line'} />
        ))}
        <Signal path={through} duration={4} r={5} />
        <Signal path={through} duration={4} delay={2} r={4} />
        {beyond.map((d, i) => (
          <Signal key={d} path={d} duration={3} delay={i * 0.6} r={4} />
        ))}
        {[18, 59, 100, 141, 182].map((y) => (
          <circle key={y} cx={1196} cy={y} r={4.5} className="dg-hot" />
        ))}
      </svg>
    </div>
  )
}
