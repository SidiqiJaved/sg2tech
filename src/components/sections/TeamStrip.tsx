import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { photoFor, teamStrip } from '@/content/team'

/** Homepage "Meet the team": three columns, with a photo only where one has been added. */
export function TeamStrip() {
  return (
    <>
      <ul className="team-grid team-strip">
        {teamStrip.map((member) => {
          const photo = photoFor(member)
          return (
            <li key={member.name} className="team-card rule-tick">
              {photo && (
                <img
                  className="team-photo"
                  src={photo}
                  alt={`Portrait of ${member.name}, ${member.title} at SG2 Technologies`}
                  width={640}
                  height={640}
                  loading="lazy"
                />
              )}
              <h3 className="t-h3">{member.name}</h3>
              <p className="t-label text-accent-text">{member.title}</p>
              <p className="t-body">{member.line}</p>
            </li>
          )
        })}
      </ul>
      <Link to="/about/#people" className="arrow-link mt-8">
        Meet the team <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </>
  )
}
