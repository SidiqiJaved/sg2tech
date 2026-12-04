import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { company } from '@/content/site'

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About SG2"
        title="Software for the work you do every day."
        lead="SG2 Technologies builds software products and custom engineering solutions. Our current focus is helping restaurant operators understand sales, fees and payouts across their locations."
      />
      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHeader
            eyebrow="Why SG2 exists"
            title="Good software should make the job easier."
          />
          <div className="t-body space-y-5">
            <p>
              Running a business often means piecing information together from different systems. We
              build software to bring that information together and reduce the work that falls
              between tools.
            </p>
            <p>
              We are developing Financial Intelligence for restaurant operations. That work includes
              financial reporting, POS and delivery-platform workflows, franchise management,
              invoicing and royalties.
            </p>
            <p>
              Our engineering work reaches beyond restaurants. We also build custom applications,
              integrations and automation around the needs of each business.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="t-label text-[#ff9a55]">Our mission</p>
            <h2 className="t-h2 mt-5">{company.mission}</h2>
            <p className="t-body mt-6">To help businesses operate with greater clarity, confidence, and ease.</p>
            <p className="t-body mt-6">We develop software that connects business systems, organizes information and improves everyday workflows.</p>
          </div>
          <div>
            <p className="t-label text-[#ff9a55]">Our vision</p>
            <h2 className="t-h2 mt-5">To make intelligent, enterprise-quality software accessible to businesses of every size.</h2>
            <p className="t-body mt-6">We envision building scalable products and tailored solutions that help organizations simplify operations, understand performance and grow sustainably. We value technology that is practical, scalable, maintainable, adaptable, intelligently designed and connected to real business needs.</p>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeader eyebrow="How we work" title="Understand the problem. Build what helps." />
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            [
              'Listen first',
              'We learn how your team works, where things slow down and what a useful result looks like.',
            ],
            [
              'Agree on the scope',
              'We explain what is available, what needs building and what can wait.',
            ],
            [
              'Build and review',
              'We work in small steps, review progress with you and document what your team needs to maintain the software.',
            ],
          ].map(([title, body], i) => (
            <li key={title} className="rule-tick pt-6">
              <p className="t-label text-copper-deep">0{i + 1}</p>
              <h3 className="t-h3 mt-3">{title}</h3>
              <p className="t-body mt-3">{body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="soft">
        <div className="grid items-start gap-8 md:grid-cols-2">
          <SectionHeader
            eyebrow="The people behind SG2"
            title="Get to know our team."
            lead="Staff photos and short bios are coming soon. For now, you can reach us directly to talk about your business."
          />
          <div className="flex flex-wrap gap-3 md:pt-8">
            <Button to="/about/team">Meet the Team</Button>
            <Button to="/work" variant="secondary">
              See Our Work
            </Button>
          </div>
        </div>
      </Section>
      <CtaBand
        title="What would make work easier for your team?"
        primary={{ label: 'Talk to SG2', to: '/contact' }}
        secondary={{
          label: 'Explore Financial Intelligence',
          to: '/solutions/financial-intelligence',
        }}
      />
    </>
  )
}
