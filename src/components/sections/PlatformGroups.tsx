import { platformGroups } from '@/content/platforms'

/** Two labelled columns of typeset names. Deliberately still. */
export function PlatformGroups() {
  return (
    <>
      <div className="platform-groups">
        {platformGroups.map(({ id, label, names }) => (
          <div key={id} className="platform-group rule-tick">
            <h3 id={`platforms-${id}`} className="t-label text-copper-deep">
              {label}
            </h3>
            <ul aria-labelledby={`platforms-${id}`}>
              {names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="t-caption mt-8">
        Names are trademarks of their owners. Listing them does not imply partnership or
        endorsement.
      </p>
    </>
  )
}
