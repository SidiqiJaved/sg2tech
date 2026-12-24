import { DataFlow } from '@/components/diagrams/DataFlow'
import { LogoMarquee } from '@/components/sections/LogoMarquee'
import { ModuleExplorer } from '@/components/sections/ModuleExplorer'
import { ProductScreen } from '@/components/sections/ProductScreen'
import { ClientsRow } from '@/components/sections/PlatformGroups'
import { PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { MamizLogo } from '@/components/ui/MamizLogo'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { demoLink, product } from '@/content/product'
import { integrations } from '@/content/platforms'

/** The platform and its four modules. Content: src/content/product.ts. */
export function ProductPage() {
  return (
    <>
      <PageIntro
        compact
        eyebrow="Our software platform"
        title={<MamizLogo themed />}
        lead={
          <>
            <span className="mb-3 block font-semibold">{product.descriptor}</span>
            {product.summary}
            <span className="mt-3 block">
              <a
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Explore live demo<span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              with sample restaurant data. No signup required.{' '}
              <a
                href={product.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Visit {product.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              for pricing and product tours.
            </span>
          </>
        }
        actions={
          <>
            <Button to={demoLink()}>Request a {product.markedName} demo</Button>
            <Button to="#modules" variant="secondary" arrow={false}>
              See the modules
            </Button>
          </>
        }
        aside={<ProductScreen slug="overview" eager />}
        wideAside
      />

      <Section id="works-with" labelledBy="works-with-text" className="!py-10 sm:!py-12">
        <div className="platform-group rule-tick !pt-6">
          <p id="works-with-text" className="t-lead">
            {product.name} brings sales figures from Uber Eats, DoorDash, Grubhub, Clover and Square
            into one view.
          </p>
          <LogoMarquee items={integrations} labelledBy="works-with-text" />
        </div>
        <ClientsRow as="p" className="mt-8" />
      </Section>

      <Section labelledBy="flow-title" tone="soft">
        <SectionHeader
          title={<span id="flow-title">{product.line}</span>}
          lead={product.audience}
          className="mb-10"
        />
        <DataFlow />
      </Section>

      <Section id="modules" labelledBy="modules-title">
        <SectionHeader
          title={<span id="modules-title">Choose what to explore.</span>}
          lead="Select the modules you’d like to see in a personalized demo."
          className="mb-8"
        />
        <ModuleExplorer />
      </Section>
    </>
  )
}
