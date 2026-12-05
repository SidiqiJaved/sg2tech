import { Fragment, type CSSProperties, type Ref } from 'react'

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

function DataPacket({
  path,
  begin,
  duration,
  output = false,
}: {
  path: string
  begin: number
  duration: number
  output?: boolean
}) {
  return (
    <circle className="v91-data-packet" fill="#FF8D50" opacity={0} r={2.6}>
      <animateMotion
        begin={`${begin}s`}
        dur={`${duration}s`}
        path={path}
        repeatCount="indefinite"
      />
      <animate
        attributeName="opacity"
        begin={`${begin}s`}
        dur={`${duration}s`}
        keyTimes={output ? '0;.08;.45;.65;1' : '0;.12;.65;.82;1'}
        values="0;.95;.95;0;0"
        repeatCount="indefinite"
      />
    </circle>
  )
}

function StackLayer({ index }: { index: number }) {
  const highlighted = index === 1
  const edge = highlighted ? '#FF5900' : '#909090'
  return (
    <g transform={`translate(0 ${index * 42})`}>
      <g className="v91-stack-layer" style={{ '--layer-index': index } as CSSProperties}>
        <path
          d="M235 158 L307 122 L379 158 L307 194 Z"
          fill={highlighted ? '#FF5900' : '#252525'}
          fillOpacity={highlighted ? 0.94 : 0.97}
          stroke={edge}
        />
        <path d="M235 158 V167 L307 203 L379 167 V158" stroke={edge} strokeOpacity={0.7} />
        <path
          d="M253 149 L325 185 M253 167 L325 131 M271 140 L343 176 M271 176 L343 140 M289 131 L361 167 M289 185 L361 149"
          stroke={highlighted ? '#171717' : '#9C9C9C'}
          strokeOpacity={highlighted ? 0.35 : 0.62}
        />
      </g>
    </g>
  )
}

/** The input geometry, layer offsets and output curves follow the V9.1 reference. */
export function HomeHeroVisual({
  frameRef,
  svgRef,
}: {
  frameRef: Ref<HTMLDivElement>
  svgRef: Ref<SVGSVGElement>
}) {
  return (
    <div ref={frameRef} className="v91-home-visual" aria-hidden="true">
      <svg ref={svgRef} fill="none" viewBox="0 0 490 450">
        {inputs.map(({ path, highlighted }, index) => (
          <path
            key={path}
            className="v91-signal"
            d={path}
            pathLength={1}
            stroke={highlighted ? '#FF5900' : '#A0A0A0'}
            strokeOpacity={highlighted ? 0.78 : 0.4}
            style={{ '--signal-index': index % 9 } as CSSProperties}
          />
        ))}
        {inputs.map(({ x, y, highlighted }) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={highlighted ? 2.7 : 1.8}
            fill={highlighted ? '#FF5900' : '#A0A0A0'}
            opacity={highlighted ? 0.95 : 0.55}
          />
        ))}
        {inputs
          .filter(({ highlighted }) => highlighted)
          .slice(0, 5)
          .map(({ path }, index) => (
            <DataPacket
              key={path}
              path={path}
              begin={Number((1.8 + index * 0.64).toFixed(2))}
              duration={Number((3.1 + index * 0.25).toFixed(2))}
            />
          ))}
        {[0, 1, 2, 3].map((index) => (
          <StackLayer key={index} index={index} />
        ))}
        <path d="M307 100 V337" opacity={0.6} stroke="#aaa" strokeDasharray="3 6" />
        {outputs.map(({ endY, path, highlighted }) => (
          <Fragment key={endY}>
            <path
              d={path}
              stroke={highlighted ? '#FF5900' : '#9C9C9C'}
              strokeOpacity={highlighted ? 0.8 : 0.62}
            />
            <circle cx={460} cy={endY} fill={highlighted ? '#FF5900' : '#888888'} r={3} />
            {highlighted && <DataPacket path={path} begin={3.3} duration={3.8} output />}
          </Fragment>
        ))}
      </svg>
    </div>
  )
}
