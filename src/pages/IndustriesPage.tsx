import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'
import { offering } from '@/content/offerings'
import { sectors } from '@/content/sectors'

export function IndustriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Industries"
        title="Different industries. Familiar complexity."
        lead="Every sector has its own language, systems and obligations. Underneath, the challenge is often the same: information and work that do not connect."
      />
      <Section className="!pb-0">
        <h2 className="sr-only">Industries we engineer for</h2>
        <nav aria-label="Jump to an industry">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {sectors.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`} className="arrow-link">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>
      <Section className="!pt-10">
        {sectors.map(({ id, name, challenge, applications, related }) => {
          const solution = offering(related)
          return (
            <article key={id} className="rule-tick industry-row">
              <h3 id={id} className="t-h2">
                {name}
              </h3>
              <div>
                <p className="t-lead">{challenge}</p>
                <ul className="tag-list mt-5">
                  {applications.map((application) => (
                    <li key={application}>{application}</li>
                  ))}
                </ul>
                <Link to={solution.path} className="arrow-link mt-4">
                  {solution.name} <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )
        })}
      </Section>
      <CtaBand
        title="Which challenge sounds familiar?"
        lead="Describe it in the words your organization uses. We will take it from there."
      />
    </>
  )
}
