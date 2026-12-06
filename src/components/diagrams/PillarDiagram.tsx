import type { CSSProperties } from 'react'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

const move = (dx: number, dy: number, r: number, i: number) =>
  ({ '--dx': `${dx}px`, '--dy': `${dy}px`, '--r': `${r}deg`, '--i': i }) as CSSProperties
const order = (i: number) => ({ '--i': i }) as CSSProperties

/* Software: independent modules settle into one connected architecture. */
const modules = [
  { x: 24, y: 28, scatter: [34, -22, -14] },
  { x: 24, y: 138, scatter: [-20, 18, 11] },
  { x: 24, y: 248, scatter: [52, 30, -9] },
  { x: 424, y: 28, scatter: [-48, -26, 13] },
  { x: 424, y: 138, scatter: [28, -30, -12] },
  { x: 424, y: 248, scatter: [-36, 34, 10] },
] as const
const softwareIn = [
  'M136 60 C186 60 176 135 224 135',
  'M136 170 H224',
  'M136 280 C186 280 176 205 224 205',
]
const softwareOut = [
  'M336 135 C384 135 374 60 424 60',
  'M336 170 H424',
  'M336 205 C384 205 374 280 424 280',
]

function Software() {
  return (
    <>
      <g className="dg-build">
        {[...softwareIn, ...softwareOut].map((d) => (
          <path key={d} d={d} className="dg-link" />
        ))}
        <path d="M80 92 V138 M80 202 V248 M480 92 V138 M480 202 V248" className="dg-line dg-dash" />
        {[...softwareIn, ...softwareOut].map((d, i) => (
          <Signal key={d} path={d} duration={2.8 + (i % 3) * 0.5} delay={i * 0.55} />
        ))}
      </g>
      {modules.map(({ x, y, scatter }, i) => (
        <g
          key={`${x}-${y}`}
          className="dg-move"
          style={move(scatter[0], scatter[1], scatter[2], i)}
        >
          <rect x={x} y={y} width={112} height={64} rx={3} className="dg-module" />
          <rect x={x + 12} y={y + 12} width={10} height={10} className="dg-hot" />
          <rect x={x + 30} y={y + 15} width={62} height={4} className="dg-bit" />
          <rect x={x + 12} y={y + 34} width={88} height={3} className="dg-bit" opacity={0.6} />
          <rect x={x + 12} y={y + 46} width={56} height={3} className="dg-bit" opacity={0.6} />
        </g>
      ))}
      <g className="dg-move" style={move(0, 14, 45, 6)}>
        <rect x={224} y={104} width={112} height={132} rx={3} className="dg-core" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={247 + col * 26}
              y={137 + row * 26}
              width={14}
              height={14}
              className="dg-hot dg-pulse"
              style={order(row + col)}
            />
          )),
        )}
      </g>
      {[135, 170, 205].flatMap((y) =>
        [224, 336].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} className="dg-ring" />
        )),
      )}
    </>
  )
}

/* Data: scattered points stream together and stack into a structure where a pattern appears. */
const points = [
  [22, 34],
  [58, 18],
  [96, 46],
  [44, 62],
  [118, 24],
  [76, 76],
  [16, 84],
  [30, 128],
  [88, 118],
  [60, 152],
  [126, 142],
  [14, 166],
  [104, 172],
  [48, 190],
  [20, 224],
  [72, 214],
  [116, 236],
  [38, 262],
  [92, 258],
  [140, 200],
  [132, 90],
  [26, 308],
  [64, 292],
  [108, 300],
  [50, 326],
  [134, 276],
  [146, 320],
  [150, 56],
] as const
const streams = [
  'M118 40 C200 44 210 170 302 170',
  'M126 132 C200 132 220 170 302 170',
  'M120 224 C200 222 214 170 302 170',
  'M126 308 C214 306 216 170 302 170',
]
const columns = [2, 3, 3, 4, 5, 6]

function Data() {
  return (
    <>
      {points.map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={i % 4 === 0 ? 3.6 : 2.4}
          className="dg-dot dg-pulse"
          style={order(i % 8)}
        />
      ))}
      <g className="dg-build">
        {streams.map((d) => (
          <path key={d} d={d} className="dg-line" />
        ))}
        <path d="M302 170 H334" className="dg-link" />
        {streams.map((d, i) => (
          <g key={d}>
            <Signal path={d} duration={3.2} delay={i * 0.8} />
            <Signal path={d} duration={3.2} delay={i * 0.8 + 1.6} r={2.4} />
          </g>
        ))}
      </g>
      {columns.map((height, col) =>
        Array.from({ length: height }, (_, row) => (
          <rect
            key={`${col}-${row}`}
            x={340 + col * 35}
            y={270 - row * 32}
            width={26}
            height={23}
            rx={2}
            className={`dg-move ${row === height - 1 ? 'dg-hot' : 'dg-module'}`}
            style={move(
              -190 - ((col * 37 + row * 53) % 120),
              ((col * 71 + row * 29) % 130) - 65,
              (col + row) * 23,
              col + row,
            )}
          />
        )),
      )}
      <path d="M332 304 H546 M340 316 H538 M348 328 H530" className="dg-line dg-faint" />
      <g className="dg-build">
        <path
          d="M353 226 L388 194 L423 194 L458 162 L493 130 L528 98"
          className="dg-link dg-dash"
        />
        <Signal path="M353 226 L388 194 L423 194 L458 162 L493 130 L528 98" duration={3.6} />
      </g>
      <circle cx={302} cy={170} r={7} className="dg-ring" />
    </>
  )
}

/* Intelligence: structured input is interpreted, a path is chosen, and the result feeds back. */
const layerA = [62, 134, 206, 278]
const layerB = [98, 170, 242]
const actions = [62, 170, 278]
const feedback = 'M488 196 C488 352 330 340 230 340 C120 340 66 330 66 292'
const chosen = ['M122 134 L196 134 L286 170 L374 170', 'M374 170 H450']
const alternatives = ['M374 170 C414 170 410 62 450 62', 'M374 170 C414 170 410 278 450 278']

function Intelligence() {
  return (
    <>
      {layerA.map((y) => (
        <path key={y} d={`M122 ${y} L196 ${y}`} className="dg-line" />
      ))}
      <g className="dg-build">
        {layerA.flatMap((a) =>
          layerB.map((b) => (
            <path key={`${a}-${b}`} d={`M196 ${a} L286 ${b}`} className="dg-line dg-faint" />
          )),
        )}
        {layerB.map((y) => (
          <path key={y} d={`M286 ${y} L374 170`} className="dg-line" />
        ))}
        {alternatives.map((d) => (
          <path key={d} d={d} className="dg-line dg-dash" />
        ))}
        {chosen.map((d) => (
          <path key={d} d={d} className="dg-link" />
        ))}
        <path d={feedback} className="dg-link dg-dash" />
        <Signal path={chosen[0]!} duration={2.6} />
        <Signal path={chosen[0]!} duration={2.6} delay={1.3} r={2.4} />
        <Signal path={chosen[1]!} duration={1.3} />
        <Signal path={feedback} duration={4.4} />
        <Signal path="M122 278 L196 278 L286 242 L374 170" duration={3.4} delay={0.9} r={2.4} />
        <Signal path="M122 62 L196 62 L286 98 L374 170" duration={3.4} delay={2.1} r={2.4} />
      </g>
      {layerA.map((y, row) =>
        [28, 66, 104].map((x, col) => (
          <rect
            key={`${x}-${y}`}
            x={x - 8}
            y={y - 8}
            width={16}
            height={16}
            rx={2}
            className="dg-module dg-move"
            style={move(
              ((row * 31 + col * 47) % 44) - 22,
              ((row * 17 + col * 61) % 40) - 20,
              45,
              row + col,
            )}
          />
        )),
      )}
      {layerA.map((y, i) => (
        <circle key={y} cx={196} cy={y} r={6} className="dg-ring dg-pulse" style={order(i)} />
      ))}
      {layerB.map((y, i) => (
        <circle key={y} cx={286} cy={y} r={7} className="dg-ring dg-pulse" style={order(i + 3)} />
      ))}
      <circle cx={374} cy={170} r={13} className="dg-core" />
      <circle cx={374} cy={170} r={4.5} className="dg-hot" />
      <circle cx={418} cy={170} r={15} className="dg-gate" />
      <circle cx={418} cy={165} r={4} className="dg-gate-person" />
      <path d="M410 179 a8 7 0 0 1 16 0" className="dg-gate-person" />
      {actions.map((y) => (
        <g key={y}>
          <rect
            x={450}
            y={y - 26}
            width={86}
            height={52}
            rx={3}
            className={y === 170 ? 'dg-core' : 'dg-module'}
          />
          <path
            d={y === 170 ? 'M480 170 l9 9 l17 -18' : `M478 ${y} h30`}
            className={y === 170 ? 'dg-link' : 'dg-line'}
          />
        </g>
      ))}
    </>
  )
}

const diagrams = { software: Software, data: Data, intelligence: Intelligence }

const captions = {
  software: {
    from: 'Separate applications',
    to: 'One connected system',
    label:
      'Independent system modules move into place and connect through a shared core, with signals travelling between them.',
  },
  data: {
    from: 'Legacy reporting',
    to: 'One current platform',
    label:
      'Scattered points of information stream together into ordered layers, where a pattern becomes visible.',
  },
  intelligence: {
    from: 'Structured information',
    to: 'Actions a person approves',
    label:
      'Structured information passes through processing layers to a suggested action. A person approves it before it is carried out, and the result feeds back.',
  },
}

export function PillarDiagram({ id }: { id: keyof typeof captions }) {
  const ref = useDiagramMotion<HTMLElement>()
  const caption = captions[id]
  const Drawing = diagrams[id]
  return (
    <figure ref={ref}>
      <svg className="dg" viewBox="0 0 560 356" role="img" aria-label={caption.label}>
        <Drawing />
      </svg>
      <figcaption className="dg-caption">
        <span>{caption.from}</span>
        <i aria-hidden />
        <span>{caption.to}</span>
      </figcaption>
    </figure>
  )
}
