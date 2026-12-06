import { useDiagramMotion } from '@/components/diagrams/motion'
import { perspectives } from '@/content/identity'

/** Four disciplines ask four questions of the same problem, and the answers converge. */
export function Perspectives() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div ref={ref} className="perspectives">
      <ul>
        {perspectives.map(({ discipline, question }) => (
          <li key={discipline}>
            <p className="t-label text-copper-deep">{discipline}</p>
            <p className="t-h3 mt-1">{question}</p>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[12.5, 37.5, 62.5, 87.5].map((y) => (
          <path key={y} d={`M0 ${y} C55 ${y} 45 50 100 50`} className="dg-dash" />
        ))}
      </svg>
      <p className="perspectives-core">
        <strong>One purpose</strong>
        Understand the real problem, then engineer something better.
      </p>
    </div>
  )
}
