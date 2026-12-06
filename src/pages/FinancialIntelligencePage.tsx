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
      <div className="container-page pb-4 pt-10">
        <p className="t-caption max-w-3xl">
          The views below use illustrative data. We shape measures, rules and connections around how
          your restaurants operate.
        </p>
        <nav aria-label="Financial Intelligence capabilities" className="mt-6 flex flex-wrap gap-3">
          {capabilities.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex min-h-11 items-center rounded-control border border-line px-4 py-2 text-sm hover:border-copper-deep hover:text-copper-deep"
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
          eyebrow="Try it with illustrative data"
          title="Choose a location. Review a payout."
          lead="Use this short walkthrough to see how a finance team could investigate a difference. The controls change only the illustrative data shown here."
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
          lead="Compare sales channels while every figure stays traceable to the platform it came from."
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
          This view uses fictional platform names and hypothetical fee rates. Reported payouts are
          source statement amounts, not verified bank deposits.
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
              We configure rules, adjustments, approvals and delivery around your franchise
              agreements. The invoice shown uses illustrative data.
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
          eyebrow="Insights and Alerts"
          title="Spot fees and payouts that need a closer look."
          lead="We design intelligent checks that surface unusual fees, missing payouts and changes in location performance for your team to review."
        />
        <p className="t-body mt-6 max-w-3xl">
          Your finance team decides what is worth flagging and how it is reviewed, and each check is
          validated against your own data.
        </p>
      </Section>
      <Section>
        <SectionHeader eyebrow="Questions" title="Clear expectations from the start." />
        <div className="mt-8">
          <Faq
            items={[
              {
                q: 'How does platform information get in?',
                a: (
                  <p>
                    Through platform reports, files or APIs, depending on what each platform and
                    your account make available. We confirm the right method for every source when
                    we scope your solution.
                  </p>
                ),
              },
              {
                q: 'Can this show profitability?',
                a: (
                  <p>
                    Profitability needs your cost data, such as labor, food and rent, alongside
                    sales and deductions. We design that analysis around your accounting records.
                    The views on this page cover sales, fees and payouts.
                  </p>
                ),
              },
              {
                q: 'Is any real business data shown here?',
                a: (
                  <p>No. Every location, platform name and figure on this page is illustrative.</p>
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
