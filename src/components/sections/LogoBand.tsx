import { integrations } from '@/content/platforms'

/** Delivered integrations as a still row of logos. Nothing moves, so there is nothing to pause. */
export function LogoBand() {
  return (
    <ul aria-label="Integrations delivered by SG2" className="logo-row">
      {integrations.map(({ name, logo, ratio, height }) => (
        <li key={name}>
          <img
            src={logo}
            alt={name}
            width={Math.round(height * ratio)}
            height={height}
            style={{ height: `calc(${height}px * var(--logo-scale))` }}
          />
        </li>
      ))}
    </ul>
  )
}
