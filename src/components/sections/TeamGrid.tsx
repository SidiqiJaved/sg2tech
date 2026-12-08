import { photoFor, teamMembers, type TeamMember } from '@/content/team'
import { LinkedInIcon } from '@/components/ui/LinkedInIcon'

function Card({ member }: { member: TeamMember }) {
  const photo = photoFor(member)
  return (
    <li className="team-card rule-tick">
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
      <p className="t-body">{member.bio}</p>
      {member.linkedin && (
        <a
          className="team-linkedin"
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
        >
          <LinkedInIcon />
        </a>
      )}
    </li>
  )
}

/** The About page team: four across on desktop, two on tablet, one on mobile. */
export function TeamGrid() {
  return (
    <ul className="team-grid">
      {teamMembers.map((member) => (
        <Card key={member.name} member={member} />
      ))}
    </ul>
  )
}
