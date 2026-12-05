import type { CSSProperties } from 'react'
import '@/styles/v91-ecosystem.css'

const nodes = [
  { label: ['Financial', 'Intelligence'], x: 90, y: 55, path: 'M90 55 C90 190 260 190 260 190' },
  { label: ['Purchases', '& Inventory'], x: 430, y: 55, path: 'M430 55 C430 190 260 190 260 190' },
  { label: ['Workforce', '& HR'], x: 90, y: 320, path: 'M90 320 C90 190 260 190 260 190' },
  {
    label: ['Operations', '& Inspections'],
    x: 430,
    y: 320,
    path: 'M430 320 C430 190 260 190 260 190',
  },
  {
    label: ['Predictive', 'Intelligence'],
    x: 260,
    y: 392,
    path: 'M260 392 C260 190 260 190 260 190',
  },
]

const description =
  'Five franchise management solution areas connected around one business: Financial Intelligence, Purchases & Inventory, Workforce & HR, Operations & Inspections, and Predictive Intelligence.'

export function Ecosystem({ tone }: { tone: 'light' | 'dark' }) {
  return (
    <figure className="v91-ecosystem" data-tone={tone}>
      <svg
        className="v91-ecosystem-diagram"
        viewBox="0 0 520 435"
        role="img"
        aria-label={description}
      >
        <g className="v91-ecosystem-connections" fill="none" strokeWidth="1.4">
          {nodes.map(({ label, path }) => (
            <path key={label[0]} d={path} />
          ))}
        </g>
        {nodes.map(({ label, x, y }, index) => (
          <g
            className="v91-ecosystem-node"
            key={label[0]}
            style={{ '--ecosystem-order': index } as CSSProperties}
          >
            <rect x={x - 75} y={y - 28} width="150" height="56" rx="8" />
            <text x={x} y={y - 3}>
              {label[0]}
              <tspan x={x} dy="19">
                {label[1]}
              </tspan>
            </text>
          </g>
        ))}
        <rect className="v91-ecosystem-hub" x="173" y="154" width="174" height="72" rx="9" />
        <text className="v91-ecosystem-accent" x="260" y="183">
          SG2
        </text>
        <text x="260" y="204">
          One connected business
        </text>
      </svg>
      <div className="v91-ecosystem-stack">
        <p className="v91-ecosystem-stack-hub">
          <strong>SG2</strong> One connected business
        </p>
        <ul role="list">
          {nodes.map(({ label }) => (
            <li key={label[0]}>{label.join(' ')}</li>
          ))}
        </ul>
      </div>
      <figcaption>Illustrative solution architecture</figcaption>
    </figure>
  )
}
