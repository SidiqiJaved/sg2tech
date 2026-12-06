import { useEffect, useRef, useState } from 'react'
import type { PillarId } from '@/content/expertise'
import '@/styles/pillar-visuals.css'

const softwareInputs = ['M24 20 Q36 20 40 45', 'M24 45 Q36 45 40 45', 'M24 70 Q36 70 40 45']
const softwareOutputs = ['M60 45 Q67 20 76 20', 'M60 45 Q67 45 76 45', 'M60 45 Q67 70 76 70']
const dataInputs = [
  { x: 10, y: 12, path: 'M10 12 Q45 12 51 45' },
  { x: 20, y: 32, path: 'M20 32 Q45 32 51 45' },
  { x: 9, y: 50, path: 'M9 50 Q45 50 51 45' },
  { x: 23, y: 75, path: 'M23 75 Q45 75 51 45' },
  { x: 35, y: 18, path: 'M35 18 Q45 18 51 45' },
  { x: 32, y: 60, path: 'M32 60 Q45 60 51 45' },
]

function Signals({
  paths,
  offset = 0,
  radius = 1,
}: {
  paths: readonly string[]
  offset?: number
  radius?: number
}) {
  return paths.map((path, index) => (
    <circle key={path} r={radius} fill="#ff5900" className="pillar-signal">
      <animateMotion
        path={path}
        dur={`${4.5 + index * 0.4}s`}
        begin={`-${0.1 + offset + index * 0.7}s`}
        repeatCount="indefinite"
      />
    </circle>
  ))
}

function SoftwareFlow() {
  const incoming = [
    'M20 27 C90 27 128 89 235 85',
    'M12 76 C78 34 112 36 235 85',
    'M42 105 C110 77 126 160 235 85',
    'M18 145 C93 151 118 35 235 85',
  ]
  const network = [
    'M235 85 C252 85 253 45 278 45 H330 C350 45 345 85 380 85',
    'M235 85 C252 85 253 125 278 125 H330 C350 125 345 85 380 85',
    'M278 45 C291 45 293 85 305 85 C317 85 317 125 330 125',
  ]
  return (
    <>
      {incoming.map((d) => (
        <path key={d} d={d} className="flow-line" />
      ))}
      {[
        [20, 27],
        [12, 76],
        [42, 105],
        [18, 145],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" className="flow-source" />
      ))}
      {network.map((d) => (
        <path key={d} d={d} className="flow-link" />
      ))}
      {[
        [235, 85],
        [278, 45],
        [330, 45],
        [305, 85],
        [278, 125],
        [330, 125],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="flow-ring" />
      ))}
      <Signals paths={incoming} radius={4} />
      <Signals paths={network.slice(0, 3)} radius={3.3} offset={1.5} />
    </>
  )
}

function DataFlow() {
  const points = [
    [64, 5],
    [37, 32],
    [81, 38],
    [116, 14],
    [17, 62],
    [63, 66],
    [103, 71],
    [7, 81],
    [29, 99],
    [77, 100],
    [132, 93],
    [17, 124],
    [57, 133],
    [102, 127],
    [137, 145],
    [80, 158],
    [112, 150],
    [147, 53],
  ] as const
  const streams = [
    'M145 15 C200 17 204 60 278 85',
    'M123 52 C190 54 211 85 278 85',
    'M117 96 C191 98 212 85 278 85',
    'M127 144 C195 141 208 115 278 85',
  ]
  return (
    <>
      {points.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 3.2 : 2.1}
          className={`flow-source flow-speck pillar-delay-${i % 3}`}
        />
      ))}
      {streams.map((d) => (
        <path key={d} d={d} className="flow-line flow-faint" />
      ))}
      <path
        d="M0 85 H380 M278 47 H354 M278 123 H354 M278 47 V123 M316 47 V123 M354 47 V123"
        className="flow-link"
      />
      {[278, 316, 354].map((x) =>
        [47, 85, 123].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" className="flow-ring" />
        )),
      )}
      <Signals paths={streams} radius={4} />
    </>
  )
}

function IntelligenceFlow() {
  const outputs = [
    'M204 85 C270 85 275 30 370 30',
    'M204 85 H370',
    'M204 85 C269 85 276 140 370 140',
  ]
  return (
    <>
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 7 }, (_, col) => {
          const x = 15 + col * 20
          const y = 25 + row * 24 + col * (2.5 - row) * 1.7
          return (
            <circle
              key={`${row}-${col}`}
              cx={x}
              cy={y}
              r={col > 3 ? 1.3 : 1.7}
              className="flow-source"
            />
          )
        }),
      )}
      {[40, 55, 70, 85, 100, 115, 130].map((y) => (
        <path key={y} d={`M135 ${y} Q170 ${y} 204 85`} className="flow-line flow-faint" />
      ))}
      <path d="M0 85 H204" className="flow-link" />
      {outputs.map((d) => (
        <path key={d} d={d} className="flow-link flow-output" />
      ))}
      {[
        [204, 85],
        [370, 30],
        [370, 85],
        [370, 140],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" className="flow-ring" />
      ))}
      <Signals paths={outputs} radius={4} offset={0.5} />
    </>
  )
}

function SoftwareVisual() {
  return (
    <>
      {[12, 37, 62].map((y) => (
        <g key={y}>
          <rect x="3" y={y} width="21" height="16" rx="2" className="pillar-module" />
          <rect x="76" y={y} width="21" height="16" rx="2" className="pillar-module" />
        </g>
      ))}
      {softwareInputs.map((d) => (
        <g key={d}>
          <path d={d} className="pillar-line pillar-line-orange" />
          <path d={d} pathLength="100" className="pillar-trace" />
        </g>
      ))}
      {softwareOutputs.map((d) => (
        <g key={d}>
          <path d={d} className="pillar-line" />
          <path d={d} pathLength="100" className="pillar-trace" />
        </g>
      ))}
      <Signals paths={softwareInputs} />
      <Signals paths={softwareOutputs} offset={2} />
      <rect x="40" y="23" width="20" height="44" rx="3" fill="#39271d" stroke="#ff5900" />
      {[29, 41, 53].map((y, index) => (
        <rect
          key={y}
          x="45"
          y={y}
          width="10"
          height="6"
          rx="1"
          fill="#ff5900"
          className={`pillar-layer pillar-delay-${index}`}
        />
      ))}
    </>
  )
}

function DataVisual() {
  return (
    <>
      {dataInputs.map(({ x, y, path }, index) => (
        <g key={path}>
          <path d={path} className="pillar-line pillar-line-orange pillar-data-line" />
          <path d={path} pathLength="100" className="pillar-trace" />
          <circle
            cx={x}
            cy={y}
            r="2.5"
            fill="#777"
            className={`pillar-node pillar-delay-${index % 3}`}
          />
        </g>
      ))}
      <Signals paths={dataInputs.map(({ path }) => path)} />
      {[56, 70, 84].map((x, column) =>
        [28, 42, 56].map((y, row) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="10"
            height="10"
            rx="2"
            fill="#ff5900"
            fillOpacity={0.3 + (column + row) * 0.15}
            className={`pillar-layer pillar-delay-${(column + row) % 3}`}
          />
        )),
      )}
    </>
  )
}

function IntelligenceVisual() {
  const forecast = 'M56 47 Q72 31 94 20'
  return (
    <>
      <path d="M6 77 H96 M6 77 V12" stroke="#555" fill="none" />
      <path d="M8 66 L21 55 L32 60 L44 40 L56 47" stroke="#aaa" strokeWidth="2" fill="none" />
      <path
        d="M56 47 Q72 31 94 10 L94 43 Q70 38 56 47"
        fill="#ff5900"
        fillOpacity=".1"
        className="pillar-forecast-area"
      />
      <path
        d={forecast}
        stroke="#ff5900"
        strokeWidth="2"
        strokeDasharray="3 3"
        fill="none"
        className="pillar-forecast"
      />
      <circle cx="56" cy="47" r="3" fill="#ff5900" className="pillar-node" />
      <Signals paths={[forecast]} />
    </>
  )
}

// The detail views expand the same three reference diagrams into a larger narrative.
function SoftwareDetail() {
  const inputs = [30, 52, 80, 108, 130].map((y) => `M18 ${y} C52 ${y} 58 80 94 80`)
  const outputs = [42, 68, 94, 120].map((y) => `M150 80 C178 80 182 ${y} 222 ${y}`)
  return (
    <>
      {inputs.map((d, i) => (
        <g key={d}>
          <path d={d} className="detail-line" />
          <circle cx="18" cy={[30, 52, 80, 108, 130][i]} r="2.3" className="detail-node" />
        </g>
      ))}
      {outputs.map((d, i) => (
        <g key={d}>
          <path d={d} className="detail-line" />
          <circle cx="222" cy={[42, 68, 94, 120][i]} r="2.3" className="detail-node" />
        </g>
      ))}
      <Signals paths={inputs} />
      <Signals paths={outputs} offset={2} />
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          className={`detail-stack pillar-delay-${i % 3}`}
          transform={`translate(0 ${i * 18})`}
        >
          <path
            d="M94 45 L122 32 L150 45 L122 58 Z"
            className={i === 1 ? 'detail-stack-active' : 'detail-stack-face'}
          />
          <path
            d="M94 45 V50 L122 63 L150 50 V45 M108 39 L136 52 M108 52 L136 39"
            className="detail-stack-edge"
          />
        </g>
      ))}
      <path d="M122 24 V135" className="detail-guide" />
    </>
  )
}

function DataDetail() {
  const points = [
    [16, 26],
    [28, 48],
    [12, 80],
    [32, 108],
    [17, 135],
    [56, 20],
    [48, 69],
    [57, 130],
  ] as const
  const paths = points.map(([x, y]) => `M${x} ${y} C${x + 35} ${y} 78 80 111 80`)
  const rows = [51, 70, 89, 108]
  return (
    <>
      {points.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <path d={paths[i]} className="detail-line detail-line-warm" />
          <circle cx={x} cy={y} r="2.5" className="detail-node" />
        </g>
      ))}
      <Signals paths={paths} />
      <path d="M111 80 H133" className="detail-line detail-line-warm" />
      <Signals paths={['M111 80 H133']} offset={2} />
      {[135, 154, 173, 192].map((x, col) =>
        rows.map((y, row) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="12"
            height="12"
            rx="2"
            className={`detail-cell pillar-delay-${(col + row) % 3}`}
          />
        )),
      )}
      <path d="M132 41 H216 M132 126 H216" className="detail-guide" />
    </>
  )
}

function IntelligenceDetail() {
  const historical = 'M20 123 L43 108 L60 113 L81 90 L99 96 L120 72'
  const forecasts = [
    'M120 72 C151 61 175 36 216 25',
    'M120 72 C154 68 178 60 216 55',
    'M120 72 C155 78 181 87 216 94',
  ]
  return (
    <>
      <path d="M20 20 V130 H224" className="detail-axis" />
      <path
        d="M120 72 C155 54 183 35 216 25 L216 94 C182 86 152 77 120 72 Z"
        className="detail-cone"
      />
      <path d={historical} className="detail-history" />
      {[43, 81, 120].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={[108, 90, 72][i]}
          r={i === 2 ? 3 : 1.8}
          className="detail-node"
        />
      ))}
      {forecasts.map((d, i) => (
        <path key={d} d={d} className={`detail-forecast detail-forecast-${i}`} />
      ))}
      <Signals paths={forecasts} offset={0.6} />
      {[
        [216, 25],
        [216, 55],
        [216, 94],
      ].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="2" className="detail-node" />
      ))}
      <path d="M120 30 V122" className="detail-guide" />
    </>
  )
}

/** The supplied diagrams retain their original viewBox and paths. Motion pauses off screen. */
export function PillarVisual({
  kind,
  detailed = false,
  flow = false,
}: {
  kind: PillarId
  detailed?: boolean
  flow?: boolean
}) {
  const ref = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    const update = () => {
      const playing = inView && !motion.matches && !document.hidden
      setVisible(playing)
      if (playing) svg.unpauseAnimations?.()
      else svg.pauseAnimations?.()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false
        update()
      },
      { threshold: 0.05 },
    )
    observer.observe(svg)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return (
    <svg
      ref={ref}
      viewBox={flow ? '0 0 380 170' : detailed ? '0 0 240 160' : '0 0 100 90'}
      className={`pillar-visual${flow ? ' pillar-visual-flow' : ''}${detailed ? ' pillar-visual-detail' : ''}${visible ? ' is-playing' : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      {flow ? (
        kind === 'software' ? (
          <SoftwareFlow />
        ) : kind === 'data' ? (
          <DataFlow />
        ) : (
          <IntelligenceFlow />
        )
      ) : detailed ? (
        kind === 'software' ? (
          <SoftwareDetail />
        ) : kind === 'data' ? (
          <DataDetail />
        ) : (
          <IntelligenceDetail />
        )
      ) : kind === 'software' ? (
        <SoftwareVisual />
      ) : kind === 'data' ? (
        <DataVisual />
      ) : (
        <IntelligenceVisual />
      )}
    </svg>
  )
}
