import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { MarketingFlow } from '@/components/diagrams/MarketingFlow'
import { PillarDiagram } from '@/components/diagrams/PillarDiagram'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { offering, type OfferingId } from '@/content/offerings'

const diagrams: Record<OfferingId, () => React.ReactNode> = {
  modernization: () => <PillarDiagram id="data" />,
  marketing: () => <MarketingFlow />,
  custom: () => <PillarDiagram id="software" />,
  ai: () => <PillarDiagram id="intelligence" />,
}

const integrations = [
  'Connect finance, CRM, operations and point-of-sale systems',
  'Move and check data on a schedule or on demand',
  'Replace recurring spreadsheet exports with automated reports',
  'Trigger notifications and approvals from business events',
]

const expectations = [
  ['Clear scope', 'We write down what is in and out, and revisit it as we learn.'],
  ['Visible progress', 'You see working software throughout, not only at the end.'],
  // TODO(sg2): confirm this matches standard contract terms.
  [
    'You own the outcome',
    'Code and documentation are handed over in a form your team can maintain. Ownership terms are agreed in writing.',
  ],
  ['Honest feedback', 'If we think a requirement will cost more than it returns, we will say so.'],
] as const

/** One template for every solution area. */
export function SolutionPage({ id }: { id: OfferingId }) {
  const item = offering(id)
  const custom = offering('custom')
  const project = '/contact/?inquiry=custom'
  return (
    <>
      <PageIntro
        eyebrow={`Solutions / ${item.name}`}
        title={item.headline}
        lead={item.lead}
        actions={<Button to={project}>Start a conversation</Button>}
        aside={diagrams[id]()}
      />

      <Section tone="soft" id="problem">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="The problem"
            title={item.problem.title}
            lead={item.problem.lead}
          />
          <ul className="border-t border-edge">
            {item.problem.points.map((point) => (
              <li key={point} className="t-h3 border-b border-edge py-6">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="deliver">
        <SectionHeader eyebrow="Capabilities" title={item.deliverTitle} />
        <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
          {item.deliver.map(([title, detail]) => (
            <li key={title} className="rule-tick py-7">
              <h3 className="t-h3">{title}</h3>
              <p className="t-body mt-2">{detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink" id="applies">
        <SectionHeader eyebrow="How it comes together" title="Software. Data. Intelligence." />
        <dl className="columns-3 mt-12">
          {(
            [
              ['Software', item.applies.software],
              ['Data', item.applies.data],
              ['Intelligence', item.applies.intelligence],
            ] as const
          ).map(([name, text]) => (
            <div key={name} className="rule-tick pt-6">
              <dt className="t-h3">{name}</dt>
              <dd className="t-body mt-3">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="example">
        <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <p className="t-label pt-2 text-accent-text">Illustrative example</p>
          <div>
            <h2 className="t-h2">{item.example.title}</h2>
            <p className="t-lead mt-5 max-w-2xl">{item.example.text}</p>
            <p className="t-caption mt-4">An illustration, not a description of client work.</p>
          </div>
        </div>
      </Section>

      {id === 'custom' && (
        <>
          <Section tone="soft" id="integrations">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <SectionHeader
                eyebrow="Integrations and automation"
                title="Make your systems talk, and stop re-entering data."
              />
              <ul className="border-t border-edge">
                {integrations.map((line) => (
                  <li key={line} className="border-b border-edge py-4 font-semibold">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Section>
          <Section id="expect">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeader eyebrow="Working with us" title="What to expect." />
              </div>
              <dl className="lg:col-span-6 lg:col-start-7">
                {expectations.map(([term, detail]) => (
                  <div
                    key={term}
                    className="grid gap-1 border-b border-edge py-5 first:border-t sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <dt className="font-medium">{term}</dt>
                    <dd className="t-body">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>
        </>
      )}

      <Section tone="soft" id="across">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="t-h3">Across industries</h2>
            <p className="t-body mt-3">{item.industries}</p>
            <Link to="/industries/" className="arrow-link mt-2">
              See how we approach each industry <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <h2 className="t-h3">{id === 'custom' ? 'How we deliver' : 'Built to fit'}</h2>
            <p className="t-body mt-3">
              {id === 'custom'
                ? 'Discovery, definition, engineering and validation, with documentation you can maintain from.'
                : 'Where a standard tool stops, our custom engineering fills the gap and connects it to what you run.'}
            </p>
            <Link to={id === 'custom' ? '/work/' : custom.path} className="arrow-link mt-2">
              {id === 'custom' ? 'See how we work' : custom.name}{' '}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand title={item.closing} primary={{ label: 'Start a conversation', to: project }} />
    </>
  )
}
