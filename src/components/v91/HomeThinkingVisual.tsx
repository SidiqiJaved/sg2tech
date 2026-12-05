const nodes = [
  { label: 'People', x: 110, y: 80 },
  { label: 'Processes', x: 314, y: 89 },
  { label: 'Decisions', x: 210, y: 291 },
]

export function HomeThinkingVisual() {
  return (
    <div className="v91-thought-visual">
      <svg viewBox="0 0 420 340" role="img" aria-label="People, Processes and Decisions">
        <g fill="none" stroke="#77716A" strokeWidth={1.6}>
          <circle cx={210} cy={170} r={126} opacity={0.75} strokeDasharray="2 8" />
          <circle cx={210} cy={170} r={86} opacity={0.8} />
          <path d="M110 80 L314 89 L210 291 Z" opacity={0.7} strokeDasharray="3 6" />
          {nodes.map(({ label, x, y }, index) => (
            <path
              key={label}
              className="v91-thought-edge"
              data-step={index}
              d={`M210 170 L${x} ${y}`}
            />
          ))}
        </g>
        <g fill="#FFFFFF" stroke="#77716A">
          {nodes.map(({ label, x, y }, index) => (
            <circle
              key={label}
              className="v91-thought-node"
              data-step={index}
              cx={x}
              cy={y}
              r={46}
            />
          ))}
        </g>
        <circle cx={210} cy={170} r={38} fill="#F7F5F2" stroke="#B83F00" strokeWidth={2} />
        <circle cx={210} cy={170} r={6} fill="#FF5900" />
        <g fill="#171717" fontSize={16} fontWeight={600} textAnchor="middle">
          {nodes.map(({ label, x, y }, index) => (
            <text key={label} className="v91-thought-label" data-step={index} x={x} y={y + 4}>
              {label}
            </text>
          ))}
        </g>
        <g fill="#FF5900">
          <circle cx={162} cy={127} r={3} />
          <circle cx={265} cy={127} r={3} />
          <circle cx={210} cy={231} r={3} />
        </g>
      </svg>
    </div>
  )
}
