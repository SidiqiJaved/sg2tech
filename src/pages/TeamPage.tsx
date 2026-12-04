import { PageIntro } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export function TeamPage() {
  return (
    <>
      <PageIntro
        eyebrow="About SG2 � Meet the Team"
        title="The people behind SG2."
        lead="Get to know the people building our products and working with our customers."
      />
      <Section tone="soft">
        <div className="max-w-2xl">
          <p className="t-label text-copper-deep">Profiles coming soon</p>
          <h2 className="t-h2 mt-5">We look forward to introducing ourselves.</h2>
          <p className="t-body mt-6">
            We will be adding staff photos and short bios here soon. In the meantime, get in touch
            if you would like to talk about your business or a software project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Talk to SG2</Button>
            <Button to="/about" variant="secondary">
              About SG2
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
