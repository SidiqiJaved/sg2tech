import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

const channels = ['Search', 'Social', 'Email', 'Display', 'Web', 'CRM'].map((label, i) => {
  const y = 34 + i * 66
  return { label, y, path: `M122 ${y} C172 ${y},160 199,206 199` }
})
const results = [
  { label: ['Performance', 'dashboards'], y: 78 },
  { label: ['Campaign', 'attribution'], y: 199 },
  { label: ['Customer', 'journeys'], y: 320 },
].map((result) => ({ ...result, path: `M274 199 C310 199,298 ${result.y},330 ${result.y}` }))

const description =
  'Search, social, email, display, web and CRM information flows into one measurement model, which produces performance dashboards, campaign attribution and customer journeys.'

export function MarketingFlow() {
  const ref = useDiagramMotion<HTMLElement>()
  return (
    <figure ref={ref}>
      <svg
        className="dg mx-auto max-w-[32rem]"
        viewBox="0 0 480 398"
        role="img"
        aria-label={description}
      >
        {channels.map(({ label, path }, i) => (
          <path key={label} d={path} className={i % 2 ? 'dg-line' : 'dg-link'} />
        ))}
        {results.map(({ path }) => (
          <path key={path} d={path} className="dg-link" />
        ))}
        {[...channels, ...results].map(({ path }, i) => (
          <Signal key={path} path={path} duration={2.8} delay={i * 0.4} r={4} />
        ))}
        {channels.map(({ label, y }) => (
          <g key={label}>
            <rect x={2} y={y - 22} width={120} height={44} rx={2} className="dg-module" />
            <text
              x={62}
              y={y + 6}
              textAnchor="middle"
              className="fill-on-dark"
              fontSize={18}
              fontWeight={600}
            >
              {label}
            </text>
          </g>
        ))}
        <rect x={206} y={165} width={68} height={68} rx={2} className="dg-core" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={219 + col * 16}
              y={178 + row * 16}
              width={10}
              height={10}
              className="dg-hot dg-pulse"
              style={{ '--i': row + col } as React.CSSProperties}
            />
          )),
        )}
        {results.map(({ label, y }) => (
          <g key={label[0]}>
            <rect x={330} y={y - 32} width={148} height={64} rx={2} className="fill-on-dark" />
            <text
              x={404}
              y={y - 3}
              textAnchor="middle"
              className="fill-dark"
              fontSize={17}
              fontWeight={700}
            >
              {label[0]}
              <tspan x={404} dy={21}>
                {label[1]}
              </tspan>
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="dg-caption" aria-hidden="true">
        <span>Fragmented channels</span>
        <i />
        <span>One measured view</span>
      </figcaption>
    </figure>
  )
}
