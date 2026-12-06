import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

const nodes = [
  { label: ['Sales and', 'delivery'], x: 260, y: 36 },
  { label: ['Financial', 'intelligence'], x: 90, y: 112 },
  { label: ['Purchases', 'and inventory'], x: 430, y: 112 },
  { label: ['Workforce', 'and HR'], x: 90, y: 300 },
  { label: ['Operations', 'and inspections'], x: 430, y: 300 },
  { label: ['Customer', 'intelligence'], x: 260, y: 380 },
].map((node) => ({ ...node, path: `M${node.x} ${node.y} C${node.x} 206 260 206 260 206` }))

const description =
  'Sales and delivery, financial intelligence, purchases and inventory, workforce and HR, operations and inspections, and customer intelligence all connect to one view of the business.'

/** A franchise as one connected business: every area feeds the same centre. */
export function Ecosystem() {
  const ref = useDiagramMotion<HTMLElement>()
  return (
    <figure ref={ref}>
      <svg className="dg hidden sm:block" viewBox="0 0 520 416" role="img" aria-label={description}>
        {nodes.map(({ label, path }, i) => (
          <path key={label[0]} d={path} className={i < 2 ? 'dg-link' : 'dg-line'} />
        ))}
        {nodes.map(({ label, path }, i) => (
          <Signal key={label[0]} path={path} duration={3.2} delay={i * 0.55} r={4} />
        ))}
        {nodes.map(({ label, x, y }, i) => (
          <g key={label[0]}>
            <rect
              x={x - 76}
              y={y - 29}
              width={152}
              height={58}
              rx={3}
              className={i < 2 ? 'dg-core' : 'dg-module'}
            />
            <text x={x} y={y - 3} textAnchor="middle" fill="#fff" fontSize={14} fontWeight={600}>
              {label[0]}
              <tspan x={x} dy={18}>
                {label[1]}
              </tspan>
            </text>
          </g>
        ))}
        <rect x={180} y={172} width={160} height={68} rx={3} fill="#fff" />
        <text x={260} y={202} textAnchor="middle" fill="#171717" fontSize={14} fontWeight={700}>
          One connected
          <tspan x={260} dy={19}>
            business
          </tspan>
        </text>
      </svg>
      <ul
        className="border-t border-line-dark sm:hidden"
        aria-label="Areas of one connected business"
      >
        {nodes.map(({ label }) => (
          <li key={label[0]} className="border-b border-line-dark py-3 font-semibold text-white">
            {label.join(' ')}
          </li>
        ))}
      </ul>
    </figure>
  )
}
