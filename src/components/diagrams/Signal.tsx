/** A packet of information travelling along a path. Hidden unless its diagram is running. */
export function Signal({
  path,
  duration = 4,
  delay = 0,
  r = 3.5,
}: {
  path: string
  duration?: number
  delay?: number
  r?: number
}) {
  return (
    <circle className="dg-signal" r={r}>
      <animateMotion
        path={path}
        dur={`${duration}s`}
        begin={`-${delay}s`}
        repeatCount="indefinite"
      />
    </circle>
  )
}
