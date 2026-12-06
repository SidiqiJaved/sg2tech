import { MarketingFlow } from '@/components/diagrams/MarketingFlow'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const questions = [
  'Which channels are creating customers, and which only create activity?',
  'Why do two reports disagree about the same campaign?',
  'How much of the week goes into assembling numbers instead of reading them?',
  'Where do people leave the journey between first contact and purchase?',
]

const capabilities = [
  [
    'Marketing data integration',
    'Advertising, email, web and sales information brought into one consistent model.',
  ],
  [
    'Cross-channel marketing analytics',
    'Channels compared on shared definitions instead of each platform’s own.',
  ],
  [
    'Marketing performance dashboards',
    'A current view of spend, response and results, built around your decisions.',
  ],
  [
    'Campaign measurement',
    'Success defined before a campaign runs, then measured and attributed consistently.',
  ],
  [
    'CRM and marketing platform connectivity',
    'Marketing activity connected to the opportunities and customers it produces.',
  ],
  [
    'Customer journey analytics',
    'The path from first contact to purchase, and the points where it breaks.',
  ],
  [
    'Reporting automation',
    'Manual exports and slide assembly replaced by reporting that refreshes itself.',
  ],
  [
    'Marketing intelligence solutions',
    'Intelligent checks and recommendations that direct attention to what changed.',
  ],
] as const

const ecosystem = [
  ['Salesforce', 'CRM information that ties campaigns to pipeline and customers.'],
  [
    'Salesforce Marketing Cloud Intelligence',
    'Formerly Datorama. Marketing data consolidation and performance reporting.',
  ],
  ['Microsoft Power BI', 'Enterprise analytics, reporting and dashboard modernization.'],
] as const

export function MarketingIntelligencePage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions / Marketing Intelligence"
        title="Know what your marketing achieves."
        lead="Every channel reports its own version of success. We connect the data, consolidate campaign performance and engineer reporting that shows how effective your marketing is."
        actions={
          <>
            <Button to="/contact?inquiry=custom">Discuss your measurement</Button>
            <Button to="#capabilities" variant="secondary">
              Explore capabilities
            </Button>
          </>
        }
        aside={<MarketingFlow />}
      />
      <Section tone="soft">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeader
            eyebrow="The challenge"
            title="Plenty of data. Few clear answers."
            lead="Marketing information is fragmented by design: each platform measures what it can see."
          />
          <ul className="border-t border-line">
            {questions.map((question) => (
              <li key={question} className="t-h3 border-b border-line py-6">
                {question}
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="capabilities">
        <SectionHeader
          eyebrow="What we engineer"
          title="From scattered results to measured effect."
        />
        <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
          {capabilities.map(([title, detail], i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 70} className="rule-tick py-7">
              <h3 className="t-h3">{title}</h3>
              <p className="t-body mt-2">{detail}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section tone="ink" id="ecosystem">
        <SectionHeader
          eyebrow="Technology ecosystem"
          title="The question leads. The platform follows."
          lead="We engineer around the platforms your organization already relies on, including these."
        />
        <ul className="mt-12">
          {ecosystem.map(([name, detail]) => (
            <li key={name} className="rule-tick grid gap-2 py-6 lg:grid-cols-2 lg:gap-16">
              <h3 className="t-h3">{name}</h3>
              <p className="t-body">{detail}</p>
            </li>
          ))}
        </ul>
        <p className="t-caption mt-6">
          Names are trademarks of their owners. SG2 is not affiliated with or endorsed by them.
        </p>
      </Section>
      <CtaBand
        title="What do you wish you could measure?"
        lead="Tell us which channels you run, how performance is reported today and which decision the numbers should support."
        secondary={{ label: 'Explore Data expertise', to: '/expertise/data' }}
      />
    </>
  )
}
