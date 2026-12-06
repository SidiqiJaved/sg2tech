import { PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Placeholder } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'

/**
 * Holding page. The full product page waits for the confirmed capability lists (D2). The
 * placeholder below blocks a production build until then.
 */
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
        <h2 className="sr-only">Product details</h2>
        <Placeholder label="Product details to be supplied" />
      </Section>
    </>
  )
}
