import { Fragment, useEffect, type CSSProperties } from 'react'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

/* The original network geometry: fragmented inputs, layered system, ordered outputs. */
const inputPoints = [
  [88.8, 246.5],
  [150.1, 212.6],
  [96, 256.5],
  [54, 229.3],
  [111.9, 330.5],
  [42.2, 154.2],
  [41.8, 336.5],
  [120.1, 60.1],
  [157.7, 392.3],
  [115, 266.6],
  [50.5, 50.4],
  [98.7, 66.4],
  [54.7, 132.1],
  [33.9, 212],
  [87.3, 348.3],
  [97.5, 275.5],
  [95, 283.5],
  [89.5, 145.1],
  [159.7, 403.4],
  [139.2, 299.8],
  [71, 127.7],
  [67.6, 70.3],
  [129.6, 189.1],
  [140.1, 184.1],
  [154.5, 350],
  [30.1, 120.5],
  [148.3, 214.2],
  [157.4, 188.1],
  [39.5, 271.6],
  [131.2, 142.1],
  [41.3, 164.7],
  [155.3, 317.9],
] as const

const inputs = inputPoints.map(([x, y], index) => {
  const joinY = 184 + (index % 5) * 22
  return {
    x,
    y,
    path: `M${x} ${y} C${x + 85} ${y},190 ${joinY},235 ${joinY}`,
    highlighted: index % 6 === 0,
  }
})

const outputs = [
  [200, 144],
  [242, 194],
  [284, 244],
  [200, 294],
  [242, 344],
].map(([startY, endY]) => ({
  endY,
  path: `M379 ${startY} H397 Q413 ${startY} 413 ${endY} H460`,
  highlighted: endY === 244,
}))

function StackLayer({ index }: { index: number }) {
  const highlighted = index === 1
  return (
    <g transform={`translate(0 ${index * 42})`}>
      <g className="hero-layer" style={{ '--i': index } as CSSProperties}>
        <path
          d="M235 158 L307 122 L379 158 L307 194 Z"
          className={highlighted ? 'dg-plane-hot' : 'dg-plane'}
        />
        <path
          d="M235 158 V167 L307 203 L379 167 V158"
          fill="none"
          stroke={highlighted ? '#FF5900' : '#6a6d73'}
        />
        <path
          d="M253 149 L325 185 M253 167 L325 131 M271 140 L343 176 M271 176 L343 140 M289 131 L361 167 M289 185 L361 149"
          stroke={highlighted ? '#171717' : '#85888e'}
          strokeOpacity={highlighted ? 0.4 : 0.6}
        />
      </g>
    </g>
  )
}

export function HeroSystem() {
  const ref = useDiagramMotion<HTMLDivElement>()

  // Gentle parallax: the system settles slightly as the hero scrolls away.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const wide = window.matchMedia('(min-width: 60rem) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    const update = () => {
      frame = 0
      const shift = wide.matches && el.dataset.state !== 'paused' ? window.scrollY * 0.08 : 0
      el.style.setProperty('--shift', `${Math.min(56, shift)}px`)
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [ref])

  return (
    <div ref={ref} className="hero-visual">
      <svg
        className="dg"
        viewBox="20 30 460 400"
        fill="none"
        role="img"
        aria-label="Many scattered sources of information converge into a layered connected system, which produces a small set of clear outputs."
      >
        {inputs.map(({ path, highlighted }, index) => (
          <path
            key={path}
            className="hero-signal"
            d={path}
            pathLength={1}
            stroke={highlighted ? '#FF5900' : '#9a9da3'}
            strokeOpacity={highlighted ? 0.8 : 0.38}
            style={{ '--i': index % 9 } as CSSProperties}
          />
        ))}
        {inputs.map(({ x, y, highlighted }) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={highlighted ? 2.8 : 1.9}
            fill={highlighted ? '#FF5900' : '#9a9da3'}
          />
        ))}
        {inputs
          .filter((_, index) => index % 3 === 0)
          .map(({ path }, index) => (
            <Signal
              key={path}
              path={path}
              r={2.6}
              duration={3.2 + (index % 4) * 0.5}
              delay={index * 0.73}
            />
          ))}
        {[0, 1, 2, 3].map((index) => (
          <StackLayer key={index} index={index} />
        ))}
        <path d="M307 100 V337" stroke="#9a9da3" strokeOpacity={0.6} strokeDasharray="3 6" />
        {outputs.map(({ endY, path, highlighted }, index) => (
          <Fragment key={endY}>
            <path d={path} stroke={highlighted ? '#FF5900' : '#85888e'} />
            <circle cx={460} cy={endY} fill={highlighted ? '#FF5900' : '#85888e'} r={3.5} />
            <Signal path={path} r={2.6} duration={3.4} delay={index * 0.68} />
          </Fragment>
        ))}
      </svg>
    </div>
  )
}
