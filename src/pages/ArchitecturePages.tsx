import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ConnectedLayers } from '@/components/diagrams/ConnectedLayers'
import { HeroSystem } from '@/components/diagrams/HeroSystem'
import { ThinkingDiagram } from '@/components/diagrams/ThinkingDiagram'
import { PillarStages } from '@/components/sections/PillarStages'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { company } from '@/content/site'
import { featuredSolution, solutions } from '@/content/solutions'

const principles = [
  [
    'Connect',
    'Bring the pieces together.',
    'Integration links systems and information across the organization, so important work can move between them.',
  ],
  [
    'Understand',
    'Make information meaningful.',
    'Organized, traceable information gives a clearer view of what is happening and what needs attention.',
  ],
  [
    'Act',
    'Support the next decision.',
    'Intelligent capabilities, including AI where it fits the problem, help teams anticipate change and respond.',
  ],
] as const

export function TechnologyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our approach"
        title="The problem comes first. Technology follows."
        lead="We start with your challenges, existing systems and objectives. Only then do we decide what to build."
        aside={<HeroSystem />}
      />
      <Section tone="soft">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="Before the technology"
            title="We study the people, processes and decisions."
            lead="That is how we find where the complexity is, what needs to change and what is worth building."
          />
          <ThinkingDiagram />
        </div>
        <ol className="columns-3 mt-16">
          {principles.map(([verb, title, body]) => (
            <Reveal as="li" key={verb} className="rule-tick pt-6">
              <p className="t-label text-copper-deep">{verb}</p>
              <h3 className="t-h3 mt-3">{title}</h3>
              <p className="t-body mt-3">{body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="ink" id="connected-system">
        <SectionHeader
          eyebrow="Connected by design"
          title="Each layer depends on the one before it."
          lead={company.connected}
          className="mb-14"
        />
        <ConnectedLayers />
      </Section>
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <SectionHeader
            eyebrow="Built around the work"
            title="Start with what you need. Build it to connect with what comes next."
          />
          <div className="flex flex-wrap gap-3">
            <Button to="/expertise">Explore our expertise</Button>
            <Button to="/work" variant="secondary">
              How we deliver
            </Button>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  )
}

export function ExpertisePage() {
  return (
    <>
      <PageIntro
        eyebrow="Our expertise"
        title="Three disciplines. Built to connect."
        lead="We apply software, data and intelligence to practical challenges in how organizations operate. Start with one. It is designed to work with the others."
      />
      <Section tone="ink" className="!pt-0">
        <h2 className="sr-only">Software, Data and Intelligence</h2>
        <PillarStages detailed />
      </Section>
      <CtaBand />
    </>
  )
}

const allSolutions = [featuredSolution, ...solutions]

export function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title="Expertise, applied to the problems businesses face."
        lead="Each solution brings software, data and intelligence to a specific challenge. Yours may be one of these, or something we shape with you."
      />
      <Section>
        <h2 className="sr-only">Our solutions</h2>
        <ul>
          {allSolutions.map((solution) => (
            <Reveal
              as="li"
              key={solution.name}
              className="rule-tick grid gap-5 py-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16"
            >
              <div>
                <p className="t-label text-copper-deep">{solution.kind}</p>
                <h3 className="t-h2 mt-3">{solution.name}</h3>
              </div>
              <div>
                <p className="t-lead">{solution.body}</p>
                <p className="mt-3">
                  <Link to={solution.to} className="arrow-link">
                    {solution.action} <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
