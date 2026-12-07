import {
  flowLines,
  modules,
  outcomes,
  sharedFoundation,
  sources,
  type ModuleSlug,
} from '@/content/product'

/**
 * How data moves through the platform: where it comes from, the four modules, what comes out.
 * Static by default. Choosing a module highlights its sources and outputs and shows one line,
 * with plain radio buttons and CSS only, so it works without JavaScript and the whole text is in
 * the page. Nothing loops or moves on its own. Styles: .flow in narrative.css.
 */
const lineY = (index: number, count: number) => ((index + 0.5) / count) * 100

function Edges({ side }: { side: 'in' | 'out' }) {
  const paths: { key: string; slug: ModuleSlug; d: string }[] = []
  if (side === 'in') {
    sources.forEach((source, i) =>
      source.modules.forEach((slug) => {
        const to = modules.findIndex((m) => m.slug === slug)
        const a = lineY(i, sources.length)
        const b = lineY(to, modules.length)
        paths.push({ key: `${i}-${slug}`, slug, d: `M0 ${a} C50 ${a}, 50 ${b}, 100 ${b}` })
      }),
    )
  } else {
    outcomes.forEach((outcome, i) =>
      outcome.modules.forEach((slug) => {
        const from = modules.findIndex((m) => m.slug === slug)
        const a = lineY(from, modules.length)
        const b = lineY(i, outcomes.length)
        paths.push({ key: `${i}-${slug}`, slug, d: `M0 ${a} C50 ${a}, 50 ${b}, 100 ${b}` })
      }),
    )
  }
  return (
    <svg className="flow-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((p) => (
        <path key={p.key} d={p.d} data-modules={p.slug} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

export function DataFlow() {
  return (
    <div className="flow">
      <fieldset className="flow-fieldset">
        <legend className="flow-legend">Choose a module to follow its data</legend>
        <label className="flow-all">
          <input type="radio" name="flow-module" id="flow-all" defaultChecked />
          <span>Show everything</span>
        </label>

        <h3 className="flow-head flow-head-sources t-label">Where data comes from</h3>
        <h3 className="flow-head flow-head-platform t-label">The platform</h3>
        <h3 className="flow-head flow-head-outcomes t-label">What you get</h3>

        <ul className="flow-col flow-sources" aria-label="Where data comes from">
          {sources.map((s) => (
            <li key={s.label} className="flow-item" data-modules={s.modules.join(' ')}>
              <strong>{s.label}</strong>
              <span>{s.how}</span>
            </li>
          ))}
        </ul>
        <Edges side="in" />
        <div className="flow-col flow-modules">
          {modules.map((m) => (
            <label key={m.slug} className="flow-node">
              <input
                type="radio"
                name="flow-module"
                id={`flow-${m.slug}`}
                aria-describedby={`flow-line-${m.slug}`}
              />
              <span>{m.name}</span>
            </label>
          ))}
        </div>
        <Edges side="out" />
        <ul className="flow-col flow-outcomes" aria-label="What you get">
          {outcomes.map((o) => (
            <li key={o.label} className="flow-item" data-modules={o.modules.join(' ')}>
              <strong>{o.label}</strong>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="flow-info" aria-live="polite">
        <p data-line="all">Choose a module to see what goes in and what comes out.</p>
        {modules.map((m) => (
          <p key={m.slug} id={`flow-line-${m.slug}`} data-line={m.slug}>
            <strong>{m.name}.</strong> <span>In:</span> {flowLines[m.slug].in} <span>Out:</span>{' '}
            {flowLines[m.slug].out}
          </p>
        ))}
      </div>
      <p className="flow-foundation">{sharedFoundation}</p>
    </div>
  )
}
