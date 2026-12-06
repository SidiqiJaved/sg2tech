import { ArrowUpRight } from 'lucide-react'
import { teamGroups, teamMembers, type TeamMember } from '@/content/team'
import { cn } from '@/lib/cn'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

function Person({ member }: { member: TeamMember }) {
  const { name, title, bio, expertise, background, photo, linkedin } = member
  return (
    <li className="person">
      {photo ? (
        <img
          className="person-photo"
          src={photo}
          alt={`Portrait of ${name}`}
          width={640}
          height={800}
          loading="lazy"
        />
      ) : (
        <span className="person-photo person-initials" aria-hidden="true">
          {initials(name)}
        </span>
      )}
      <div>
        <h4 className="t-h3">{name}</h4>
        <p className="t-label mt-2 text-copper-deep">{title}</p>
        <p className="t-body mt-3">{bio}</p>
        {expertise.length > 0 && (
          <ul className="tag-list mt-4" aria-label={`${name}: areas of expertise`}>
            {expertise.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        )}
        {!!background?.length && (
          <>
            <p className="t-label mt-5 text-ink-soft">Individual professional background</p>
            <ul className="t-body mt-1 text-[0.9375rem]">
              {background.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        {linkedin && (
          <a className="arrow-link mt-2" href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">profile of {name}, opens in a new tab</span>
          </a>
        )}
      </div>
    </li>
  )
}

/** Renders nothing until approved profiles exist in content/team. */
export function PeopleDirectory({ members = teamMembers }: { members?: TeamMember[] }) {
  return teamGroups.map(({ id, label }) => {
    const group = members.filter((member) => member.group === id)
    if (!group.length) return null
    return (
      <section key={id} className="people-group" aria-labelledby={`people-${id}`}>
        <h3 id={`people-${id}`} className="people-group-title">
          {label}
        </h3>
        <ul className={cn('people-list', id === 'leadership' && 'is-lead')}>
          {group.map((member) => (
            <Person key={member.name} member={member} />
          ))}
        </ul>
      </section>
    )
  })
}
