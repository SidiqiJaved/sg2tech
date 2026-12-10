import { DataFlow } from '@/components/diagrams/DataFlow'
import { FinancialMock } from '@/components/sections/FinancialMock'
import { LogoMarquee } from '@/components/sections/LogoMarquee'
import { ModuleExplorer } from '@/components/sections/ModuleExplorer'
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
            <span className="mb-3 block font-semibold">
              {product.fullName}. {product.descriptor}
            </span>
            Sales, purchases, inspections and hours for every location, in one place.
          </>
        }
        actions={
          <>
            <Button to={demoLink()}>Request a {product.name} demo</Button>
            <Button to="#modules" variant="secondary" arrow={false}>
              See the modules
            </Button>
          </>
        }
        aside={<FinancialMock />}
        wideAside
      />

      <Section id="works-with" labelledBy="works-with-text" className="!py-10 sm:!py-12">
        <div className="platform-group rule-tick !pt-6">
          <p id="works-with-text" className="t-lead">
            Works with Uber Eats, DoorDash, Grubhub and Clover (POS and kiosks).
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
          title={<span id="modules-title">The modules.</span>}
          lead="Tick the ones you want to talk about and request a personalized demo."
          className="mb-8"
        />
        <ModuleExplorer />
      </Section>
    </>
  )
}
