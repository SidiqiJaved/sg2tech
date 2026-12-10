import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { TeamGrid } from '@/components/sections/TeamGrid'
import { WhySg2 } from '@/components/sections/WhySg2'
import { CtaBand } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { stages } from '@/content/delivery'
import { believe, whyAbout } from '@/content/identity'
import { product } from '@/content/product'

/** The two-column pattern of "Who we are": heading left, text right. */
const split = 'grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'

export function AboutPage() {
  return (
    <>
      <section className="about-open on-dark">
        <div className="container-page">
          <p className="t-label text-accent-lift">About SG2</p>
          <h1 className="about-title">
            Technology should serve the organization. <span>Not the other way around.</span>
          </h1>
          <div className="about-open-foot">
            <p className="t-lead max-w-3xl">
              SG2 Technologies builds software, data platforms and AI for organizations with complex
              operations, and makes its own software products.
            </p>
          </div>
        </div>
      </section>

      <Section id="who">
        <div className={split}>
          <SectionHeader eyebrow="Who we are" title="Engineers who begin with the business." />
          <div className="space-y-6">
            <p className="t-lead">
              Organizations accumulate systems, spreadsheets and workarounds, each sensible when it
              arrived. Together they hide what is happening and make every change harder than the
              last.
            </p>
            <p className="t-body">
              We help organizations in any industry modernize what has aged, connect what is
              separate and build what is missing. We also make our own software, including{' '}
              {product.fullName}. {product.descriptor}
            </p>
          </div>
        </div>
      </Section>

      <Section id="believe" tone="ink" labelledBy="believe-title">
        <div className={split}>
          <div>
            <p className="t-label mb-6 text-accent-lift">What we believe</p>
            <h2 id="believe-title" className="statement statement-split">
              {believe.statement}
            </h2>
          </div>
          <p className="t-lead">{believe.body}</p>
        </div>
      </Section>

      <Section id="why">
        <div className={`${split} mb-16`}>
          <SectionHeader eyebrow="Why SG2" title={whyAbout.heading} />
          <div className="t-lead space-y-6">
            {whyAbout.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <WhySg2 />
      </Section>

      <Section id="people" tone="soft" labelledBy="people-title">
        <SectionHeader
          eyebrow="Our people"
          title={<span id="people-title">The people you will work with.</span>}
        />
        <TeamGrid />
      </Section>

      <Section id="delivery">
        <div className={split}>
          <SectionHeader eyebrow="How we deliver" title="Four stages, in the open." />
          <div>
            <ol className="grid gap-8 sm:grid-cols-2">
              {stages.map(([title], i) => (
                <li key={title} className="rule-tick pt-5">
                  <p className="t-label text-accent-text">0{i + 1}</p>
                  <h3 className="t-h3 mt-2">{title}</h3>
                </li>
              ))}
            </ol>
            <Link to="/work/#how-we-deliver" className="arrow-link mt-6">
              How we deliver, in full <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand lead="Tell us what is not working. A few sentences is enough." />
    </>
  )
}
