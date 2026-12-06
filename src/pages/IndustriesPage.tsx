import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { industries } from '@/content/industries'

const learning = [
  ['Learn the work', 'The language, the people and the pressures of the sector come first.'],
  [
    'Map the obligations',
    'Security, privacy and regulatory requirements are identified with you and shape the design.',
  ],
  [
    'Connect what exists',
    'We build around the systems you depend on and replace only what earns replacing.',
  ],
] as const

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
            {industries.map(({ id, name }) => (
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
        {industries.map(({ id, name, challenge, solutions, related }) => (
          <Reveal as="article" key={id} className="rule-tick industry-row">
            <h3 id={id} className="t-h2">
              {name}
            </h3>
            <div>
              <p className="t-lead">{challenge}</p>
              <p className="t-label mt-7 text-copper-deep">What we engineer</p>
              <ul className="tag-list mt-3">
                {solutions.map((solution) => (
                  <li key={solution}>{solution}</li>
                ))}
              </ul>
              <Link to={related.to} className="arrow-link mt-4">
                {related.label} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </Section>
      <Section tone="soft">
        <SectionHeader
          eyebrow="Entering your world"
          title="New domain, same discipline."
          lead="Our approach adapts to the particular challenges of different organizations and industries."
        />
        <ol className="columns-3 mt-12">
          {learning.map(([title, detail], i) => (
            <li key={title} className="rule-tick pt-6">
              <p className="t-label text-copper-deep">0{i + 1}</p>
              <h3 className="t-h3 mt-3">{title}</h3>
              <p className="t-body mt-3">{detail}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand
        title="Which challenge sounds familiar?"
        lead="Describe it in the words your organization uses. We will take it from there."
      />
    </>
  )
}
