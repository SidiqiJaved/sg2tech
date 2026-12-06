import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

const nodes = [
  { label: 'People', x: 110, y: 80 },
  { label: 'Processes', x: 314, y: 89 },
  { label: 'Decisions', x: 210, y: 291 },
]

/** What we study before choosing any technology. */
export function ThinkingDiagram() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div ref={ref} className="mx-auto w-full max-w-md">
      <svg
        className="dg think"
        viewBox="55 25 320 320"
        role="img"
        aria-label="People, processes and decisions all lead back to the problem at the center."
      >
        <g fill="none" stroke="#8b8e95" strokeWidth={1.4}>
          <circle cx={210} cy={170} r={126} strokeDasharray="2 8" />
          <circle cx={210} cy={170} r={86} />
          <path d="M110 80 L314 89 L210 291 Z" strokeDasharray="3 6" className="dg-dash" />
          {nodes.map(({ label, x, y }) => (
            <path key={label} d={`M210 170 L${x} ${y}`} />
          ))}
        </g>
        {nodes.map(({ label, x, y }, i) => (
          <Signal key={label} path={`M${x} ${y} L210 170`} duration={2.8} delay={i * 0.9} r={4} />
        ))}
        {nodes.map(({ label, x, y }) => (
          <g key={label}>
            <circle cx={x} cy={y} r={46} fill="#fff" stroke="#6a6d73" />
            <text x={x} y={y + 5} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
        <circle cx={210} cy={170} r={38} fill="#171717" />
        <circle cx={210} cy={170} r={8} fill="#ff5900" />
      </svg>
    </div>
  )
}
