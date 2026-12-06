import { principles } from '@/content/identity'
import { cn } from '@/lib/cn'
import { useDiagramMotion } from './motion'
import { Signal } from './Signal'

/*
 * The same seven modules, rearranged once per principle, so the five ideas read as one
 * way of thinking. Order matches `principles` in content/identity.
 */
type Kind = 'node' | 'hot' | 'ghost'
type Node = [x: number, y: number, scale: number, kind: Kind]
interface Scene {
  nodes: Node[]
  links: string[]
  hot: string[]
  rings?: [number, number, number][]
  labels: [text: string, x: number, y: number][]
}

const scenes: Scene[] = [
  {
    nodes: [
      [138, 210, 2.1, 'hot'],
      [356, 210, 1.3, 'node'],
      [352, 68, 0.7, 'ghost'],
      [420, 128, 0.7, 'ghost'],
      [420, 292, 0.7, 'ghost'],
      [352, 352, 0.7, 'ghost'],
      [272, 56, 0.7, 'ghost'],
    ],
    links: ['M170 186 C230 150 270 68 340 68', 'M172 232 C230 270 270 352 340 352'],
    hot: ['M174 210 H334'],
    rings: [
      [138, 210, 66],
      [138, 210, 94],
    ],
    labels: [
      ['The problem', 138, 332],
      ['The right technology', 356, 262],
    ],
  },
  {
    nodes: [
      [240, 90, 1.7, 'hot'],
      [100, 308, 1.7, 'node'],
      [380, 308, 1.7, 'node'],
      [170, 199, 0.55, 'node'],
      [240, 308, 0.55, 'node'],
      [310, 199, 0.55, 'node'],
      [240, 236, 0.9, 'hot'],
    ],
    links: ['M240 90 V236', 'M100 308 L240 236', 'M380 308 L240 236'],
    hot: ['M240 90 L100 308 H380 Z'],
    labels: [
      ['Software', 240, 46],
      ['Data', 100, 366],
      ['Intelligence', 380, 366],
    ],
  },
  {
    nodes: [
      [364, 210, 1.9, 'hot'],
      [64, 60, 0.8, 'node'],
      [64, 120, 0.8, 'node'],
      [64, 180, 0.8, 'node'],
      [64, 240, 0.8, 'node'],
      [64, 300, 0.8, 'node'],
      [64, 360, 0.8, 'node'],
    ],
    links: [60, 120, 300, 360].map((y) => `M80 ${y} C220 ${y} 210 210 332 210`),
    hot: [180, 240].map((y) => `M80 ${y} C220 ${y} 210 210 332 210`),
    rings: [
      [364, 210, 54],
      [364, 210, 78],
    ],
    labels: [['Business outcome', 364, 320]],
  },
  {
    nodes: [
      [128, 218, 1.5, 'node'],
      [200, 218, 1.5, 'hot'],
      [128, 290, 1.5, 'node'],
      [200, 290, 1.5, 'node'],
      [272, 290, 1.5, 'node'],
      [272, 218, 1.5, 'node'],
      [344, 146, 1.5, 'ghost'],
    ],
    links: ['M128 218 H272 M128 290 H272 M128 218 V290 M200 218 V290 M272 218 V290'],
    hot: ['M272 218 L344 146'],
    rings: [],
    labels: [
      ['Room to grow', 344, 96],
      ['What you run today', 200, 358],
    ],
  },
  {
    nodes: [
      [48, 330, 0.75, 'node'],
      [110, 308, 0.85, 'node'],
      [176, 268, 1.2, 'hot'],
      [244, 244, 0.85, 'node'],
      [308, 188, 0.95, 'node'],
      [372, 150, 1.05, 'node'],
      [434, 86, 1.25, 'hot'],
    ],
    links: ['M176 96 V372'],
    hot: ['M48 330 L110 308 L176 268 L244 244 L308 188 L372 150 L434 86'],
    labels: [
      ['Launch', 176, 398],
      ['What comes after', 346, 318],
    ],
  },
]

export function PrincipleDiagram({ active, className }: { active: number; className?: string }) {
  const ref = useDiagramMotion<HTMLDivElement>()
  const scene = scenes[active]!
  return (
    <div ref={ref} className={cn('principle-diagram', className)}>
      <svg className="dg" viewBox="0 0 480 420" role="img" aria-label={principles[active]!.diagram}>
        <g key={active} className="principle-scene">
          {scene.rings?.map(([x, y, r]) => (
            <circle key={r} cx={x} cy={y} r={r} className="principle-ring dg-dash" />
          ))}
          {scene.links.map((d) => (
            <path key={d} d={d} className="principle-link" />
          ))}
          {scene.hot.map((d) => (
            <path key={d} d={d} className="principle-link is-hot" />
          ))}
        </g>
        {scene.nodes.map(([x, y, scale, kind], i) => (
          <g
            key={i}
            className="principle-node"
            style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
          >
            <rect
              x={-16}
              y={-16}
              width={32}
              height={32}
              rx={2}
              className={`is-${kind}`}
              vectorEffect="non-scaling-stroke"
            />
            {kind !== 'ghost' && (
              <rect x={-5} y={-5} width={10} height={10} className="principle-core" />
            )}
          </g>
        ))}
        <g key={`over-${active}`} className="principle-scene">
          {scene.hot.map((d, i) => (
            <Signal key={d} path={d} duration={active === 4 ? 6 : 3} delay={i * 0.9} r={4.5} />
          ))}
          {scene.labels.map(([text, x, y]) => (
            <text key={text} x={x} y={y} textAnchor="middle">
              {text}
            </text>
          ))}
        </g>
      </svg>
    </div>
  )
}
