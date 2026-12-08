import { useEffect, useState } from 'react'
import { layers } from '@/content/layers'
import { cn } from '@/lib/cn'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

const STEP_Y = [44, 140, 236, 332]
const FLOW_PATH = `M44 ${STEP_Y[0]} V${STEP_Y[3]}`

/**
 * One customer request, followed through the four layers: it arrives, is matched to the account,
 * is routed to the team and, when unusual, is flagged for a person. The drawing is a four-step flow.
 */
export function ConnectedLayers() {
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [live, setLive] = useState(false)
  const ref = useDiagramMotion<HTMLDivElement>(setLive)

  useEffect(() => {
    if (!live || chosen) return
    const timer = window.setInterval(() => setActive((i) => (i + 1) % layers.length), 2800)
    return () => window.clearInterval(timer)
  }, [live, chosen])

  return (
    <>
      <p className="t-label mb-6 text-accent-lift">Follow one customer request</p>
      {/* Narrow screens: every layer as its own card, nothing hidden behind interaction. */}
      <ol className="layer-cards">
        {layers.map(({ name, does, without, step, example }, i) => (
          <li key={name}>
            <p className="t-label text-accent-lift">0{i + 1}</p>
            <h3 className="t-h3 mt-1 text-on-dark">{name}</h3>
            <p className="mt-2 text-on-dark-soft">{does}</p>
            <p className="t-caption mt-2">Without it: {without}</p>
            <p className="layer-card-example">
              <span className="t-label text-accent-lift">{step}</span>
              {example}
            </p>
          </li>
        ))}
      </ol>
      <div ref={ref} className="layer-wide">
        <div>
          <svg className="dg mx-auto max-w-[24rem]" viewBox="0 0 360 376" aria-hidden="true">
            <path d={FLOW_PATH} className="dg-line dg-dash" />
            {layers.map(({ step }, i) => (
              <g
                key={step}
                transform={`translate(0 ${STEP_Y[i]})`}
                className={cn('flow-step', i === active && 'is-active')}
              >
                <circle cx="44" cy="0" r="14" className={i === active ? 'dg-hot' : 'dg-ring'} />
                <text x="44" y="5" textAnchor="middle" className="flow-step-num">
                  {i + 1}
                </text>
                <rect x="84" y="-24" width="256" height="48" rx="4" className="dg-module" />
                <text x="102" y="6" className="flow-step-label">
                  {step}
                </text>
              </g>
            ))}
            <Signal path={FLOW_PATH} duration={3.6} r={5} />
            <Signal path={FLOW_PATH} duration={3.6} delay={1.8} />
          </svg>
          <p className="layer-example" aria-hidden="true">
            <span className="t-label text-accent-lift">Follow one customer request</span>
            <span key={active} className="layer-example-text">
              {layers[active]!.example}
            </span>
          </p>
        </div>
        <div>
          <ol className="layer-list">
            {layers.map(({ name, does, without, example }, i) => (
              <li key={name} data-active={i === active}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => {
                    setActive(i)
                    setChosen(true)
                  }}
                  onMouseEnter={() => {
                    setActive(i)
                    setChosen(true)
                  }}
                >
                  <span className="t-label pt-1.5 text-accent-lift">0{i + 1}</span>
                  <span className="t-h3 text-on-dark">{name}</span>
                  <span className="col-start-2 block text-on-dark-soft">{does}</span>
                  <span className="t-caption col-start-2 block">Without it: {without}</span>
                  <span className="sr-only">{example}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}
