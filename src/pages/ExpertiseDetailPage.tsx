import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams/PillarDiagram'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { pillars, type PillarId } from '@/content/expertise'

export function ExpertiseDetailPage({ id }: { id: PillarId }) {
  const pillar = pillars.find((item) => item.id === id)!
  const others = pillars.filter((item) => item.id !== id)
  return (
    <>
      <PageIntro
        eyebrow={`Expertise / ${pillar.name}`}
        title={pillar.tagline}
        lead={pillar.outcome}
        actions={
          <>
            <Button to="/contact">Start a conversation</Button>
            <Button to="/expertise" variant="secondary">
              All expertise
            </Button>
          </>
        }
        aside={<PillarDiagram key={id} id={id} />}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="The problem we start from"
            title={pillar.detailTitle}
            lead={pillar.problem}
          />
          <div>
            {pillar.groups.map((group) => (
              <Reveal key={group.title} className="mt-9 first:mt-0">
                <h3 className="t-label text-copper-deep">{group.title}</h3>
                <ul className="mt-3 border-t border-line">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-line py-3.5 font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-14 border-l-2 border-copper bg-ivory p-6 sm:p-8">
          <h3 className="t-h3">The expertise applied</h3>
          <p className="t-body mt-3 max-w-3xl">{pillar.practice}</p>
        </Reveal>
        {pillar.platforms.length > 0 && (
          <div className="rule-tick mt-10 pt-6">
            <h3 className="t-label text-ink-soft">Platforms and ecosystems</h3>
            <ul className="tag-list mt-3">
              {pillar.platforms.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <p className="t-caption mt-3 max-w-3xl">
              Platform names belong to their owners. The business problem decides which of them a
              solution involves.
            </p>
          </div>
        )}
      </Section>
      <Section tone="soft">
        <SectionHeader
          eyebrow="Connected by design"
          title={`${pillar.name} does not work alone.`}
          lead={pillar.feeds}
        />
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {others.map((other) => (
            <li key={other.id} className="rule-tick pt-6">
              <p className="t-label text-copper-deep">{other.name}</p>
              <h3 className="t-h3 mt-3">{other.tagline}</h3>
              <p className="t-body mt-2">{other.outcome}</p>
              <Link to={`/expertise/${other.id}`} className="arrow-link mt-3">
                Explore {other.name} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
