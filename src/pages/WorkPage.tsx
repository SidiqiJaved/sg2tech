import { product } from '@/content/product'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ApproachPath } from '@/components/diagrams/ApproachPath'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { DraftSlot } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { documents, stages } from '@/content/delivery'
import { founder } from '@/content/founder'
import { caseStudy, useCases } from '@/content/work'
import { isProduction } from '@/lib/env'

export function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="Work"
        title="Software built around the work you do."
        lead="What we have delivered, what we make and what we can engineer, kept clearly apart. Then how we go about it."
      />

      {(caseStudy || !isProduction) && (
        <Section id="engagements">
          <SectionHeader eyebrow="Client work" title="Client engagements delivered by SG2." />
          {caseStudy ? (
            <dl className="columns-3 mt-12">
              {(
                [
                  ['The problem', caseStudy.problem],
                  ['What SG2 delivered', caseStudy.delivered],
                  ['Status', caseStudy.status],
                ] as const
              ).map(([term, detail]) => (
                <div key={term} className="rule-tick pt-6">
                  <dt className="t-h3">{term}</dt>
                  <dd className="t-body mt-3">{detail}</dd>
                </div>
              ))}
              <p className="t-caption">{caseStudy.client}</p>
            </dl>
          ) : (
            <DraftSlot className="mt-10" label="Case study: awaiting written client permission" />
          )}
        </Section>
      )}

      <Section id="demonstrations" tone="soft">
        <SectionHeader eyebrow="Our product" title="Our software." />
        <div className="rule-tick mt-10 grid gap-4 pt-6 lg:grid-cols-2 lg:gap-16">
          <h3 className="t-h3">{product.name}</h3>
          <div>
            <p className="t-body">
              A software platform for franchise organizations, restaurant groups and multi-location
              businesses.
            </p>
            <Link to={product.path} className="arrow-link mt-2">
              Explore the platform <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section id="use-cases">
        <SectionHeader
          eyebrow="Examples"
          title="Problems we solve."
          lead="Situations where integration, application, automation and analytics work makes a difference. These are illustrative scenarios, not client case studies."
        />
        <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
          {useCases.map(([kind, title, detail]) => (
            <li key={title} className="rule-tick py-7">
              <p className="t-label text-[0.75rem] text-accent-text">Illustrative · {kind}</p>
              <h3 className="t-h3 mt-2">{title}</h3>
              <p className="t-body mt-2 text-[0.95rem]">{detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="how-we-deliver" tone="soft">
        <SectionHeader
          eyebrow="How we deliver"
          title="Understand the problem, then build and test."
        />
        <ApproachPath />
        <ol className="grid gap-x-16 md:grid-cols-2">
          {stages.map(([title, detail], i) => (
            <li key={title} className="rule-tick grid grid-cols-[2.5rem_1fr] gap-3 py-8">
              <span className="t-label pt-1.5 text-accent-text">0{i + 1}</span>
              <span>
                <span className="t-h3 block">{title}</span>
                <span className="t-body mt-2 block text-[0.95rem]">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ink" id="documentation">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="How we document our work"
              title="Documentation is part of the product."
              lead="It keeps the work transparent while it is built, preserves continuity when people change, and lets you maintain the software long after delivery."
            />
            <p className="t-caption mt-8 max-w-md">
              Documentation is tailored to the scope and complexity of each engagement. Not every
              document is produced for every project.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {documents.map(([title, detail]) => (
              <li key={title} className="rule-tick py-5">
                <p className="font-display text-xl tracking-tight sm:text-2xl">{title}</p>
                <p className="t-body mt-1 text-[0.95rem]">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="maintained">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Built to be maintained"
              title="Software your team can understand and maintain."
            />
          </div>
          <div className="t-lead space-y-6 lg:col-span-6 lg:col-start-7">
            <p>
              Software should stay understandable, maintainable and adaptable as your organization
              evolves. We favor clear structure over cleverness, and we explain our decisions so
              that the people who inherit the system can work with it.
            </p>
            <p>
              After release, we improve the software based on how people actually use it, making
              everyday workflows clearer and more effective.
            </p>
            {(founder || !isProduction) && (
              <Link to="/about/#founder" className="arrow-link">
                Founder and team professional experience{' '}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </Section>

      <CtaBand
        title="Have a software project to discuss?"
        primary={{ label: 'Start a conversation', to: '/contact/?inquiry=custom' }}
      />
    </>
  )
}
