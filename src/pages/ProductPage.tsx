import { PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Placeholder } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'

/* TODO(sg2): confirm that every capability below is live today, including invoicing and royalties. */
const capabilities = [
  'Financial intelligence',
  'Consolidated sales visibility',
  'Revenue and platform fee analytics',
  'Delivery platform reporting',
  'Payment and payout reconciliation',
  'Multi-location performance comparison',
  'Franchise invoicing and royalty management',
]

/** The rest of the product page waits for screenshots and further detail. */
export function ProductPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our software product"
        title="SG2 Financial Intelligence"
        lead="A software platform from SG2 for multi-location businesses, built for multi-location restaurant groups."
        actions={
          <Button to="/contact/?inquiry=demo&product=financial-intelligence">Request a demo</Button>
        }
      />
      <Section>
        <h2 className="t-h2">Capabilities</h2>
        <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <li key={capability} className="rule-tick pt-6">
              <h3 className="t-h3">{capability}</h3>
            </li>
          ))}
        </ul>
        <Placeholder label="Product screenshots to be supplied" className="mt-16" />
      </Section>
    </>
  )
}
