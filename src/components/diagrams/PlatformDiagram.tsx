import { modules } from '@/content/product'

const foundation = ['Organization', 'Locations', 'People', 'One sign-in']
const label =
  'A shared foundation of organization, locations, people and one sign-in supports four modules: Financial Analytics, Purchases, Inspections and Team & Hours. A business overview reads across all four.'

/**
 * How the platform fits together: a shared foundation, four modules, one overview.
 * A diagram of the structure, not a picture of the interface. It does not move.
 */
export function PlatformDiagram() {
  const w = 216
  const gap = 32
  const x = (i: number) => i * (w + gap)
  return (
    <div className="platform-diagram">
      <svg className="dg hidden md:block" viewBox="0 0 960 330" role="img" aria-label={label}>
        <text x={0} y={14} className="platform-label is-muted" fontSize={13}>
          SHARED FOUNDATION
        </text>
        {foundation.map((name, i) => (
          <g key={name}>
            <rect x={x(i)} y={28} width={w} height={52} className="dg-module" />
            <text
              x={x(i) + w / 2}
              y={60}
              textAnchor="middle"
              className="platform-label"
              fontSize={17}
            >
              {name}
            </text>
          </g>
        ))}
        {modules.map((m, i) => (
          <g key={m.slug}>
            <path d={`M${x(i) + w / 2} 80 V150`} className="dg-line" />
            <rect x={x(i)} y={150} width={w} height={64} className="dg-core" />
            <text
              x={x(i) + w / 2}
              y={188}
              textAnchor="middle"
              className="platform-label"
              fontSize={18}
            >
              {m.name}
            </text>
            <path d={`M${x(i) + w / 2} 214 V268`} className="dg-link" />
          </g>
        ))}
        <rect x={0} y={268} width={960} height={52} className="dg-module" />
        <text x={480} y={300} textAnchor="middle" className="platform-label" fontSize={18}>
          Business overview
        </text>
      </svg>
      <ol className="platform-list md:hidden" aria-label="How the platform fits together">
        <li>
          <strong>Shared foundation</strong>
          <span>{foundation.join(', ')}</span>
        </li>
        <li>
          <strong>Four modules</strong>
          <span>{modules.map((m) => m.name).join(', ')}</span>
        </li>
        <li>
          <strong>Business overview</strong>
          <span>One view across all four</span>
        </li>
      </ol>
    </div>
  )
}
