import { integrations } from '@/content/platforms'
import { Marquee } from './Marquee'

/** Delivered integrations as a moving row of logos. */
export function LogoBand() {
  return (
    <Marquee label="Integrations delivered by SG2">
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
    </Marquee>
  )
}
