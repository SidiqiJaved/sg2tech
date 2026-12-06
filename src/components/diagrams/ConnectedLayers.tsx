import { useEffect, useState } from 'react'
import { layers } from '@/content/layers'
import { cn } from '@/lib/cn'
import { useDiagramMotion } from './motion'
import { MotionToggle } from './MotionToggle'
import { Signal } from './Signal'

/** Information descends from integration to intelligence, one layer relying on the last. */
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
      {/* Narrow screens: every layer as its own card, nothing hidden behind interaction. */}
      <ol className="layer-cards">
        {layers.map(({ name, does, without, example }, i) => (
          <li key={name}>
            <p className="t-label text-accent-lift">0{i + 1}</p>
            <h3 className="t-h3 mt-1 text-on-dark">{name}</h3>
            <p className="mt-2 text-on-dark-soft">{does}</p>
            <p className="t-caption mt-2">Without it: {without}</p>
            <p className="layer-card-example">
              <span className="t-label text-accent-lift">Illustrative example</span>
              {example}
            </p>
          </li>
        ))}
      </ol>
      <div ref={ref} className="layer-wide">
        <div>
          <svg
            className="dg mx-auto max-w-[15rem] sm:max-w-[21rem]"
            viewBox="0 0 320 400"
            aria-hidden="true"
          >
            <path d="M150 8 V392" className="dg-line dg-dash" />
            {[...layers.keys()].reverse().map((i) => (
              <g key={layers[i]!.name} transform={`translate(0 ${70 + i * 82})`}>
                <g className={cn('stack-plate', i === active && 'is-active')}>
                  <path d="M30 0 L150 -46 L270 0 L150 46 Z" className="dg-plane" />
                  <path d="M30 0 V12 L150 58 L270 12 V0" className="dg-line" />
                  <path
                    d="M70 -15 L190 31 M110 -31 L230 15 M70 15 L190 -31 M110 31 L230 -15"
                    className={i === active ? 'stroke-on-accent' : 'stroke-art'}
                    strokeOpacity={0.5}
                  />
                </g>
              </g>
            ))}
            <Signal path="M150 8 V392" duration={3.6} r={5} />
            <Signal path="M150 8 V392" duration={3.6} delay={1.8} />
            <path d="M282 316 C318 280 318 110 282 70" className="dg-link dg-dash" />
            <Signal path="M282 316 C318 280 318 110 282 70" duration={4.2} />
          </svg>
          <p className="layer-example" aria-hidden="true">
            <span className="t-label text-accent-lift">
              Illustrative example: follow one request · {layers[active]!.name}
            </span>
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
                  <span className="sr-only">Illustrative example: {example}</span>
                </button>
              </li>
            ))}
          </ol>
          <MotionToggle className="mt-3" />
        </div>
      </div>
    </>
  )
}
