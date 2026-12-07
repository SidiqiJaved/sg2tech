import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { teamPlatforms } from '@/content/platforms'
import { LogoBand } from './LogoBand'
import { Marquee } from './Marquee'

/** Delivered integrations, then the platforms the team works in, as two slow rows with one pause. */
export function PlatformGroups() {
  const [paused, setPaused] = useState(false)
  return (
    <div className="platform-groups" data-paused={paused || undefined}>
      <button
        type="button"
        className="marquee-pause"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        <span>{paused ? 'Play' : 'Pause'} movement</span>
      </button>
      <div className="platform-group rule-tick">
        <h3 className="t-label text-accent-text">Integrations delivered by SG2</h3>
        <LogoBand />
      </div>
      <div className="platform-group rule-tick mt-8">
        <h3 className="t-label text-accent-text">Platforms our team works in</h3>
        <Marquee label="Platforms our team works in" reverse>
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
        </Marquee>
      </div>
    </div>
  )
}
