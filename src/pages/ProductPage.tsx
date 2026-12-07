import { DataFlow } from '@/components/diagrams/DataFlow'
import { ModuleExplorer } from '@/components/sections/ModuleExplorer'
import { PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { demoLink, product } from '@/content/product'

/** The platform and its four modules. Content: src/content/product.ts. */
export function ProductPage() {
  return (
    <>
      <PageIntro
        compact
        eyebrow="Our software platform"
        title={product.name}
        lead="Sales, purchases, inspections and hours for every location, in one place."
        actions={
          <>
            <Button to={demoLink()}>Request a demo</Button>
            <Button to="#modules" variant="secondary" arrow={false}>
              See the modules
            </Button>
          </>
        }
      />

      <Section labelledBy="flow-title">
        <SectionHeader
          title={<span id="flow-title">{product.line}</span>}
          lead={product.audience}
          className="mb-10"
        />
        <DataFlow />
      </Section>

      <Section id="modules" tone="soft" labelledBy="modules-title">
        <SectionHeader
          title={<span id="modules-title">The modules.</span>}
          lead="Tick the ones you want to talk about and request a personalized demo."
          className="mb-8"
        />
        <ModuleExplorer />
      </Section>
    </>
  )
}
