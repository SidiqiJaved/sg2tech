import { MotionToggle } from '@/components/diagrams/MotionToggle'
import { teamPlatforms } from '@/content/platforms'
import { LogoMarquee } from './LogoMarquee'

/** Delivered integrations as a logo band, then the platforms the team works in as typeset names. */
export function PlatformGroups() {
  return (
    <>
      <div className="platform-group rule-tick">
        <h3 className="t-label text-accent-text">Integrations delivered by SG2</h3>
        <LogoMarquee />
      </div>
      <div className="platform-group rule-tick mt-8">
        <h3 id="platforms-team" className="t-label text-accent-text">
          Platforms our team works in
        </h3>
        <ul aria-labelledby="platforms-team" className="platform-names">
          {teamPlatforms.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6">
        <p className="t-caption">
          Names and logos are trademarks of their owners. Showing them does not imply partnership or
          endorsement.
        </p>
        <MotionToggle light />
      </div>
    </>
  )
}
