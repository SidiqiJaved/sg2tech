import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

/*
 * The homepage thesis as one picture: scattered inputs (complexity) run into a layered,
 * connected system and leave as a few ordered outcomes (clarity).
 */
const description =
  'Scattered orders, payments, customer records, invoices, spreadsheets and schedules converge into a connected system of integration, data, software and intelligence, which produces one view of the business, connected operations and informed decisions.'

const layerNames = ['Intelligence', 'Software', 'Data', 'Integration']
const outcomes = ['One view of the business', 'Connected operations', 'Informed decisions']
const HOT_LAYER = 1

/* Unlabelled sources behind the named ones, so the left side reads as real-world noise. */
const noise = [
  [58, 246],
  [121, 212],
  [67, 256],
  [25, 229],
  [83, 330],
  [13, 154],
  [12, 316],
  [91, 60],
  [128, 302],
  [86, 266],
  [21, 70],
  [70, 96],
  [26, 132],
  [190, 213],
  [104, 145],
  [210, 299],
  [270, 127],
  [238, 70],
  [252, 189],
  [281, 262],
  [301, 40],
  [318, 305],
  [140, 24],
  [205, 150],
] as const

const draw = (index: number) => ({ '--i': index % 9 }) as CSSProperties

function Stack({
  cx,
  top,
  gap,
  hw,
  hh,
  size,
}: Record<'cx' | 'top' | 'gap' | 'hw' | 'hh' | 'size', number>) {
  return (
    <>
      {[3, 2, 1, 0].map((index) => {
        const hot = index === HOT_LAYER
        return (
          <g key={index} transform={`translate(${cx} ${top + index * gap})`}>
            <g className="hero-layer" style={{ '--i': index } as CSSProperties}>
              <path
                d={`M${-hw} 0 L0 ${-hh} L${hw} 0 L0 ${hh} Z`}
                className={hot ? 'dg-plane-hot' : 'dg-plane'}
              />
              <path
                d={`M${-hw} 0 V8 L0 ${hh + 8} L${hw} 8 V0`}
                fill="none"
                className={hot ? 'stroke-accent' : 'stroke-art'}
              />
              <path
                d={[-0.5, 0, 0.5]
                  .map(
                    (k) =>
                      `M${(k - 0.5) * hw} ${(k + 0.5) * -hh} l${hw} ${hh} M${(k - 0.5) * hw} ${(k + 0.5) * hh} l${hw} ${-hh}`,
                  )
                  .join(' ')}
                className={hot ? 'stroke-on-accent' : 'stroke-art-mid'}
                strokeOpacity={hot ? 0.4 : 0.5}
              />
              <path d={`M${hw} 0 h12`} className={hot ? 'stroke-accent' : 'stroke-art'} />
              <text
                x={hw + 18}
                y={size * 0.34}
                fontSize={size}
                className={cn('hero-label', hot && 'is-hot')}
              >
                {layerNames[index]}
              </text>
            </g>
          </g>
        )
      })}
    </>
  )
}

function Wide() {
  const cx = 590
  const top = 78
  const gap = 56
  const join = (i: number) => top + (i % 4) * gap
  const left = cx - 108
  const named = (
    [
      ['Orders', 36, 46],
      ['Payments', 148, 108],
      ['CRM', 18, 174],
      ['Invoices', 168, 236],
      ['Spreadsheets', 42, 300],
      ['Schedules', 262, 30],
    ] as const
  ).map(([label, x, y], i) => {
    const swing = i % 2 ? -62 : 58
    return {
      label,
      x,
      y,
      path: `M${x} ${y} C${x + 150} ${y + swing},${350 - swing} ${join(i) - swing * 1.3},${left} ${join(i)}`,
      hot: i % 3 === 0,
    }
  })
  const bus = top + gap * 1.5
  const out = outcomes.map((label, i) => {
    const y = bus + (i - 1) * 66
    return { label, y, path: `M892 ${bus} H902 C924 ${bus},912 ${y},940 ${y}`, hot: i === 1 }
  })
  return (
    <svg
      className="dg hidden lg:block"
      viewBox="0 0 1200 326"
      fill="none"
      role="img"
      aria-label={description}
    >
      {noise.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <path
            className="hero-signal stroke-art-mid"
            style={draw(i)}
            pathLength={1}
            d={`M${x} ${y} C${x + 95} ${y},${left - 120} ${join(i)},${left} ${join(i)}`}
            strokeOpacity={0.22}
          />
          <circle cx={x} cy={y} r={1.8} className="fill-art-mid" />
        </g>
      ))}
      {named.map(({ path, hot }, i) => (
        <path
          key={path}
          className={cn('hero-signal', hot ? 'stroke-accent' : 'stroke-art-bright')}
          style={draw(i)}
          pathLength={1}
          d={path}
          strokeOpacity={hot ? 0.85 : 0.55}
        />
      ))}
      {named.map(({ path }, i) => (
        <Signal key={path} path={path} r={3} duration={3.4 + (i % 3) * 0.7} delay={i * 0.8} />
      ))}
      {named.map(({ label, x, y, hot }) => (
        <g key={label}>
          <rect
            x={x - 5}
            y={y - 5}
            width={10}
            height={10}
            className={cn('fill-panel', hot ? 'stroke-accent' : 'stroke-art-bright')}
          />
          <text x={x + 12} y={y - 9} fontSize={15} className="hero-label is-muted">
            {label}
          </text>
        </g>
      ))}
      <path
        d={`M${cx} 14 V316`}
        className="stroke-art-mid"
        strokeOpacity={0.5}
        strokeDasharray="3 6"
      />
      <Stack cx={cx} top={top} gap={gap} hw={108} hh={48} size={15} />
      {layerNames.map((name, i) => (
        <path
          key={name}
          d={`M830 ${join(i)} C866 ${join(i)},858 ${bus},892 ${bus}`}
          className={i === HOT_LAYER ? 'stroke-accent' : 'stroke-art'}
        />
      ))}
      {out.map(({ label, y, path, hot }, i) => (
        <g key={label}>
          <path
            d={path}
            className={hot ? 'stroke-accent' : 'stroke-art-mid'}
            strokeWidth={hot ? 1.6 : 1.2}
          />
          <Signal path={path} r={3} duration={2.8} delay={i * 0.9} />
          <circle
            cx={944}
            cy={y}
            r={4.5}
            className={cn('stroke-accent', hot ? 'fill-accent' : 'fill-dark')}
            strokeWidth={1.5}
          />
          <text x={960} y={y + 6} fontSize={17} className="hero-label">
            {label}
          </text>
        </g>
      ))}
      <circle cx={892} cy={bus} r={5} className="dg-ring" />
    </svg>
  )
}

function Tall() {
  const cx = 150
  const top = 178
  const gap = 40
  const named = (
    [
      ['Orders', 14, 20],
      ['Payments', 136, 20],
      ['Invoices', 262, 20],
      ['CRM', 14, 68],
      ['Schedules', 160, 68],
      ['Spreadsheets', 254, 68],
    ] as const
  ).map(([label, x, y], i) => ({
    label,
    x,
    y,
    path: `M${x} ${y} C${x} ${y + 52},${cx + (i % 2 ? 36 : -36)} 100,${cx} ${top - 40}`,
    hot: i % 3 === 0,
  }))
  const out = outcomes.map((label, i) => ({ label, y: 392 + i * 34 }))
  return (
    <svg
      className="dg mx-auto max-w-[27rem] lg:hidden"
      viewBox="0 0 360 474"
      fill="none"
      role="img"
      aria-label={description}
    >
      {named.map(({ path, hot }, i) => (
        <path
          key={path}
          className={cn('hero-signal', hot ? 'stroke-accent' : 'stroke-art-mid')}
          style={draw(i)}
          pathLength={1}
          d={path}
          strokeOpacity={hot ? 0.85 : 0.5}
        />
      ))}
      {named.map(({ path }, i) => (
        <Signal key={path} path={path} r={2.8} duration={3 + (i % 3) * 0.6} delay={i * 0.7} />
      ))}
      {named.map(({ label, x, y, hot }) => (
        <g key={label}>
          <rect
            x={x - 4}
            y={y - 4}
            width={8}
            height={8}
            className={cn('fill-panel', hot ? 'stroke-accent' : 'stroke-art-bright')}
          />
          <text x={x + 10} y={y + 4} fontSize={13} className="hero-label is-muted">
            {label}
          </text>
        </g>
      ))}
      <Stack cx={cx} top={top} gap={gap} hw={92} hh={40} size={13} />
      <path d={`M${cx} ${top + gap * 3 + 48} V362 H46 V460`} className="stroke-accent" />
      <Signal path={`M${cx} ${top + gap * 3 + 48} V362 H46 V460`} r={3} duration={3.2} />
      {out.map(({ label, y }) => (
        <g key={label}>
          <circle cx={46} cy={y} r={4.5} className="dg-ring" />
          <text x={64} y={y + 5} fontSize={15} className="hero-label">
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function HeroPanorama() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div ref={ref} className="hero-panorama">
      <Wide />
      <Tall />
      <p className="dg-caption hero-caption" aria-hidden="true">
        <span>Complexity</span>
        <i />
        <span>Clarity</span>
      </p>
    </div>
  )
}
