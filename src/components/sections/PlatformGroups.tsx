import { teamPlatforms } from '@/content/platforms'
import { LogoBand } from './LogoBand'

/** Delivered integrations as a slow marquee, then the platforms the team works in as a still row. */
export function PlatformGroups() {
  return (
    <>
      <div className="platform-group rule-tick">
        <h3 className="t-label text-accent-text">Integrations delivered by SG2</h3>
        <LogoBand />
      </div>
      <div className="platform-group rule-tick mt-8">
        <h3 id="platforms-team" className="t-label text-accent-text">
          Platforms our team works in
        </h3>
        <ul aria-labelledby="platforms-team" className="platform-logos">
          {teamPlatforms.map(({ name, logo, ratio, height }) => (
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
      </div>
    </>
  )
}
