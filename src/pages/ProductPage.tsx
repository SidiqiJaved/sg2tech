import { PlatformDiagram } from '@/components/diagrams/PlatformDiagram'
import { ModuleExplorer } from '@/components/sections/ModuleExplorer'
import { PageIntro } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { ProductShot } from '@/components/ui/ProductShot'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { demoLink, platformPoints, product } from '@/content/product'

/** The platform and its four modules. Content: src/content/product.ts. */
export function ProductPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our software platform"
        title={product.name}
        lead={
          <>
            {product.line} {product.audience}
          </>
        }
        actions={
          <>
            <Button to={demoLink()}>Request a demo</Button>
            <Button to="#modules" variant="secondary" arrow={false}>
              See the modules
            </Button>
          </>
        }
      />

      <Section tone="soft" labelledBy="overview-title">
        <SectionHeader
          title={<span id="overview-title">One view of every location.</span>}
          lead="The business overview brings each module’s key figures and what needs attention onto one page."
        />
        <div className="mt-10">
          <ProductShot name="overview" priority />
        </div>
        <ul className="mt-8 grid gap-3 md:grid-cols-3 md:gap-8">
          {platformPoints.map((point) => (
            <li key={point} className="rule-tick pt-4 t-body">
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink" labelledBy="foundation-title">
        <SectionHeader
          title={<span id="foundation-title">Shared foundation, four modules.</span>}
          lead="Locations, people and sign-in are shared. Each module adds its own records."
        />
        <PlatformDiagram />
      </Section>

      <Section id="modules" labelledBy="modules-title">
        <SectionHeader
          title={<span id="modules-title">The modules.</span>}
          lead="Open a module to see what it does. Tick the ones you want to talk about and request a personalized demo."
          className="mb-10"
        />
        <ModuleExplorer />
      </Section>
    </>
  )
}
