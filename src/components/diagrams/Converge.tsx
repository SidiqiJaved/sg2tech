import { useDiagramMotion } from './motion'

const starts = [0, 90, 190, 300, 420, 780, 900, 1010, 1110, 1200]

/** Closes the story the hero opened: many strands arrive at one question. */
export function Converge() {
  const ref = useDiagramMotion<HTMLDivElement>()
  return (
    <div ref={ref} className="converge" aria-hidden="true">
      <svg viewBox="0 0 1200 140" preserveAspectRatio="none">
        {starts.map((x) => (
          <path key={x} d={`M${x} 0 C${x} 90 600 40 600 140`} className="converge-line dg-dash" />
        ))}
        <path d="M600 0 V140" className="converge-line is-hot" />
      </svg>
      <i />
    </div>
  )
}
