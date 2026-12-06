import { Ecosystem } from '@/components/diagrams/Ecosystem'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const challengeAreas = [
  'Fragmented sales and payment reports',
  'Purchasing, inventory and food waste',
  'Staffing and operational consistency',
  'Different state and local inspection requirements',
]

const solutionGroups = [
  {
    title: 'Financial and performance visibility',
    areas: [
      {
        title: 'Financial Intelligence',
        description:
          'See financial performance across every location and sales channel, on the same definitions.',
        topics: [
          'Consolidated sales visibility',
          'Revenue and profitability analytics',
          'Multi-location performance',
        ],
      },
      {
        title: 'Platforms and Payouts',
        description:
          'Bring delivery platform and point of sale information together so each payout can be explained.',
        topics: [
          'Delivery platform reporting',
          'Fees and deductions',
          'Payment and payout reconciliation',
        ],
      },
      {
        title: 'Royalties and Invoicing',
        description:
          'Calculate royalties from your franchise agreements and keep the supporting records beside each invoice.',
        topics: ['Royalty management', 'Franchise invoicing', 'Supporting transaction records'],
      },
    ],
  },
  {
    title: 'Across the wider operation',
    areas: [
      {
        title: 'Operations and Inspections',
        description:
          'Organize inspection readiness and follow-ups across locations with differing state and local requirements.',
        topics: ['Food safety checklists', 'State and local requirements', 'Corrective actions'],
      },
      {
        title: 'Purchases and Inventory',
        description: 'Understand what is purchased, consumed and wasted at each location.',
        topics: ['Purchases and receipts', 'Ingredient usage', 'Inventory and waste planning'],
      },
      {
        title: 'Workforce',
        description: 'Connect people and operating needs so managers can plan their teams.',
        topics: ['Employee records', 'Hours and attendance', 'Scheduling and labor needs'],
      },
      {
        title: 'Customer Intelligence and Automation',
        description:
          'Turn customer and sales patterns into timely information, and let routine steps run themselves.',
        topics: ['Customer patterns', 'Demand forecasting', 'Intelligent automation'],
      },
    ],
  },
]

const practiceSteps = [
  {
    action: 'Understand',
    title: 'See demand',
    description: 'Compare sales by location, day and channel to understand patterns.',
  },
  {
    action: 'Anticipate',
    title: 'Plan supply',
    description: 'Use demand estimates to inform ingredient ordering and preparation.',
  },
  {
    action: 'Act',
    title: 'Coordinate the team',
    description: 'Use the same context to inform staffing and operational follow-ups.',
  },
]

export function FranchiseManagementPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions / Franchise Management"
        title="Every location. One connected business."
        lead="Connecting the information, people and operations behind growing restaurant businesses."
        actions={
          <>
            <Button to="#solutions">Explore solution areas</Button>
            <Button to="/contact?product=franchise-management" variant="secondary">
              Discuss your business
            </Button>
          </>
        }
        aside={<Ecosystem />}
      />
      <Section tone="soft" id="challenge">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="The challenge"
            title="Growth should not mean more complexity."
            lead="As restaurant groups expand, information and responsibilities spread across locations, systems and teams. Better decisions start with seeing how those pieces fit together."
          />
          <ol className="border-t border-[#d4d6da]">
            {challengeAreas.map((area, index) => (
              <li key={area} className="flex gap-5 border-b border-[#d4d6da] py-5">
                <span aria-hidden="true" className="t-label pt-1 text-copper-deep">
                  0{index + 1}
                </span>
                <span className="font-semibold">{area}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section id="solutions">
        <SectionHeader
          eyebrow="Solution areas"
          title="Visibility across the whole business."
          lead="Start where the pressure is greatest. Each area is designed to connect with the others."
        />
        <div id="workflow" className="mt-12">
          {solutionGroups.map((group) => (
            <div key={group.title} className="mt-12 first:mt-0">
              <h3 className="t-label mb-2 text-copper-deep">{group.title}</h3>
              {group.areas.map(({ title, description, topics }) => (
                <Reveal
                  as="article"
                  key={title}
                  className="rule-tick grid gap-4 py-8 lg:grid-cols-[1fr_1.2fr_0.9fr] lg:gap-12"
                >
                  <h4 className="t-h3">{title}</h4>
                  <p className="t-body">{description}</p>
                  <ul className="space-y-1 text-[0.9375rem] font-semibold">
                    {topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </Section>
      <Section id="practice" tone="soft">
        <SectionHeader
          eyebrow="Information into action"
          title="From information to action."
          lead="We design systems that connect sales history, inventory consumption and workforce data, so operators can anticipate demand, plan purchasing and staffing, and reduce waste."
        />
        <ol className="columns-3 mt-12">
          {practiceSteps.map(({ action, title, description }, index) => (
            <Reveal as="li" key={action} className="rule-tick pt-6">
              <p className="t-label text-copper-deep">
                0{index + 1} / {action}
              </p>
              <h3 className="t-h3 mt-3">{title}</h3>
              <p className="t-body mt-3">{description}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
      <CtaBand
        id="contact"
        title="What is hardest to see across your locations?"
        lead="Tell us how your locations operate, what information is difficult to access and what you want to improve."
        primary={{
          label: 'Discuss your requirements',
          to: '/contact?product=franchise-management',
        }}
        secondary={{
          label: 'Preview Financial Intelligence',
          to: '/solutions/financial-intelligence',
        }}
      />
    </>
  )
}
