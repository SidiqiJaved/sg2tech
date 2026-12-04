import { FinancialWalkthrough } from '@/components/product/FinancialWalkthrough'
import { Button } from '@/components/ui/Button'
import { CtaBand, Faq, PageIntro } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProductFrame } from '@/components/product/ProductFrame'
import { IntegrationFlow } from '@/components/product/IntegrationFlow'
import {
  RevenueOverviewMock,
  GrossToNetMock,
  PayoutVisibilityMock,
  RoyaltyInvoiceMock,
} from '@/components/product/fiMocks'

const capabilities = [
  ['overview', 'Executive Overview'],
  ['channels', 'Sales and Channels'],
  ['reconciliation', 'Fees, Payouts, and Reconciliation'],
  ['royalties', 'Royalties and Invoicing'],
  ['insights', 'Insights and Alerts'],
] as const

export function FinancialIntelligencePage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions · Financial Intelligence"
        title="See sales, fees and payouts across your restaurants."
        lead="See what each restaurant sold, what platforms deducted and what payouts they reported. Compare locations and look into numbers that do not match."
        actions={
          <>
            <Button to="/contact?inquiry=demo">Discuss Your Operations</Button>
            <Button to="#overview" variant="secondary">
              Explore the Preview
            </Button>
          </>
        }
      />
      <div className="container-page pb-10">
        <p className="t-caption max-w-3xl">
          Financial Intelligence is in active development. These previews use made-up data to show
          how the product could work. We will confirm which features and integrations are available
          when we discuss your needs.
        </p>
        <nav aria-label="Financial Intelligence capabilities" className="mt-6 flex flex-wrap gap-3">
          {capabilities.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-line px-4 py-2 text-sm hover:border-copper-deep hover:text-copper-deep"
            >
              0{i + 1} · {label}
            </a>
          ))}
        </nav>
      </div>
      <Section tone="soft" id="overview">
        <SectionHeader
          index="01"
          eyebrow="Executive Overview"
          title="See how each location is doing."
          lead="Compare gross sales, net sales after discounts and refunds, platform fees and payout trends across your locations. Use the same measures for every restaurant."
        />
        <div className="mt-10">
          <ProductFrame title="Executive overview · Week 12 · Four synthetic locations">
            <RevenueOverviewMock />
          </ProductFrame>
        </div>
        <p className="t-caption mt-5">
          Fixed demonstration period: Week 12, Monday to Sunday. Gross sales exclude tax and tips.
          Net sales deduct discounts and refunds; expected payout also deducts platform fees.
          Neither payout nor net sales represents profit. Labor, food, rent and other operating
          costs are excluded.
        </p>
      </Section>
      <Section id="workflows">
        <span id="walkthrough" />
        <SectionHeader
          eyebrow="Try it with sample data"
          title="Choose a location. Review a payout."
          lead="Use this short walkthrough to see how a finance team could investigate a difference. The controls change only the made-up data shown here."
        />
        <div className="mt-10">
          <ProductFrame title="Interactive walkthrough">
            <FinancialWalkthrough />
          </ProductFrame>
        </div>
      </Section>
      <Section id="channels">
        <SectionHeader
          index="02"
          eyebrow="Sales and Channels"
          title="Know where each number comes from."
          lead="Compare sales channels while keeping the source and ingestion method visible. File-based reporting and direct API connectivity are different capabilities."
        />
        <div className="mt-10">
          <IntegrationFlow />
        </div>
      </Section>
      <Section tone="soft" id="reconciliation">
        <SectionHeader
          index="03"
          eyebrow="Fees, Payouts, and Reconciliation"
          title="Explain the gap between a sale and a payout."
          lead="Review marketplace commissions, discounts, refunds and other deductions. Compare calculated expectations with source-reported payouts, then investigate discrepancies using supporting transaction records. A timing difference needs a different follow-up from an unexplained shortfall."
        />
        <div className="mt-10 grid min-w-0 gap-6 xl:grid-cols-2">
          <ProductFrame title="Platform fee breakdown">
            <GrossToNetMock />
          </ProductFrame>
          <ProductFrame title="Expected versus reported payouts">
            <PayoutVisibilityMock />
          </ProductFrame>
        </div>
        <p className="t-caption mt-5">
          The preview uses fictional platform names and hypothetical fee rates. Reported payouts are
          source statement amounts, not verified bank deposits. Transaction-level investigation is
          an intended workflow; this preview does not open real transaction records.
        </p>
      </Section>
      <Section id="royalties">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              index="04"
              eyebrow="Royalties and Invoicing"
              title="Calculate royalties and review invoices."
              lead="Calculate franchise royalties from agreed sales definitions and rates. Review invoices, financial reports and supporting transaction records together."
            />
            <p className="t-body mt-6">
              Royalty calculation and invoice management are in active development. Rules,
              adjustments, approvals and delivery are defined per engagement; the synthetic invoice
              illustrates a workflow rather than a completed billing system.
            </p>
            <div className="mt-6">
              <Button to="/solutions/franchise-management" variant="secondary">
                Explore Franchise Management
              </Button>
            </div>
          </div>
          <ProductFrame title="Illustrative royalty invoice">
            <RoyaltyInvoiceMock />
          </ProductFrame>
        </div>
      </Section>
      <Section tone="soft" id="insights">
        <SectionHeader
          index="05"
          eyebrow="Future direction · Planned"
          title="Spot fees and payouts that need a closer look."
          lead="We plan to help teams spot unusual fees, find missing payouts and notice changes in location performance."
        />
        <p className="t-body mt-6 max-w-3xl">
          Insights and alerts are planned. They are not available in this preview. We will agree on
          what gets flagged and how your team reviews it before building these features.
        </p>
      </Section>
      <Section>
        <SectionHeader eyebrow="Questions" title="Clear expectations from the start." />
        <div className="mt-8">
          <Faq
            items={[
              {
                q: 'Which integrations are live?',
                a: (
                  <p>
                    This website documents report-based Uber Eats and DoorDash workflows and Clover
                    file ingestion, but does not contain their implementation. Live connectivity
                    must be confirmed during discovery. Clover API connectivity is planned; Toast
                    and Grubhub are unverified.
                  </p>
                ),
              },
              {
                q: 'Does this show profit?',
                a: (
                  <p>
                    No. Gross sales, deductions, expected payouts and reported payouts are separate
                    measures. Profit requires operating costs and accounting records beyond this
                    preview.
                  </p>
                ),
              },
              {
                q: 'Can I use this dashboard today?',
                a: (
                  <p>
                    This is an illustrative product preview. SG2 is developing the offering for
                    restaurant operators. We confirm available workflows, implementation scope and
                    onboarding before an engagement.
                  </p>
                ),
              },
            ]}
          />
        </div>
      </Section>
      <CtaBand
        title="Make sense of your restaurant finances."
        primary={{ label: 'Discuss Your Operations', to: '/contact?inquiry=demo' }}
        secondary={{
          label: 'Explore Custom Engineering',
          to: '/services/custom-software-development',
        }}
      />
    </>
  )
}
