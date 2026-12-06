import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ApproachPath } from '@/components/diagrams/ApproachPath'
import { ConnectedLayers } from '@/components/diagrams/ConnectedLayers'
import { Converge } from '@/components/diagrams/Converge'
import { Ecosystem } from '@/components/diagrams/Ecosystem'
import { HeroPanorama } from '@/components/diagrams/HeroPanorama'
import { MotionToggle } from '@/components/diagrams/MotionToggle'
import { IndustryExplorer } from '@/components/sections/IndustryExplorer'
import { DeferOffscreen } from '@/components/sections/DeferOffscreen'
import { PillarStages } from '@/components/sections/PillarStages'
import { PlatformMarquee } from '@/components/sections/PlatformMarquee'
import { WhySg2 } from '@/components/sections/WhySg2'
import { CtaBand } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { mission, people, vision } from '@/content/identity'
import { company } from '@/content/site'
import { featuredSolution, solutions } from '@/content/solutions'

const delay = (seconds: number) => ({ '--delay': `${seconds}s` }) as CSSProperties

export function HomePage() {
  return (
    <>
      <section id="home" className="hero on-dark" aria-labelledby="home-title">
        <div className="container-page hero-intro">
          <div>
            <p className="t-label hero-entry text-copper-lift">{company.tagline}</p>
            <h1 id="home-title" className="hero-title hero-entry" style={delay(0.08)}>
              <span>Engineering clarity </span>
              <span>from complexity.</span>
            </h1>
          </div>
          <div className="hero-entry" style={delay(0.2)}>
            <p className="t-lead !text-wrap">
              We design connected software, data and intelligent systems that help organizations
              simplify operations, understand their business and move forward with confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/contact">Start a conversation</Button>
              <Button to="/expertise" variant="secondary" arrow={false}>
                Explore our expertise
              </Button>
            </div>
          </div>
        </div>
        <div className="container-page hero-stage">
          <HeroPanorama />
          <div className="hero-toggle">
            <MotionToggle />
          </div>
        </div>
      </section>

      <PlatformMarquee />

      <DeferOffscreen>
        <Section id="thinking" tone="soft" labelledBy="thinking-title">
          <Reveal className="split-head">
            <div>
              <p className="t-label mb-5 text-copper-deep">Our approach</p>
              <h2 id="thinking-title" className="t-h1">
                The problem comes first. Technology follows.
              </h2>
            </div>
            <p className="t-lead">
              We do not arrive with a predetermined product. Your challenges, operations and
              objectives decide what gets built.
            </p>
          </Reveal>
          <ApproachPath />
        </Section>

        <Section id="expertise" tone="ink" labelledBy="expertise-title">
          <SectionHeader
            eyebrow="Our expertise"
            title={<span id="expertise-title">Three disciplines. One way through complexity.</span>}
            lead="Software, data and intelligence are not separate services. Each one makes the next possible."
            className="mb-12"
          />
          <PillarStages />
        </Section>

        <Section id="technology" tone="deep" labelledBy="technology-title">
          <div className="split-head mb-14">
            <div>
              <p className="t-label mb-5 text-copper-lift">How it fits together</p>
              <h2 id="technology-title" className="t-h1">
                Connected by design.
              </h2>
            </div>
            <p className="t-lead">{company.connected}</p>
          </div>
          <ConnectedLayers />
        </Section>

        <Section id="products" labelledBy="products-title">
          <SectionHeader
            eyebrow="Solutions"
            title={<span id="products-title">Expertise, applied to real problems.</span>}
            lead="Software, data and intelligence combine differently for every challenge."
          />
          <div className="feature">
            <Reveal className="feature-copy">
              <p className="t-label text-copper-deep">{featuredSolution.kind}</p>
              <h3 className="t-h2 mt-3">{featuredSolution.name}</h3>
              <p className="t-lead mt-5">{featuredSolution.body}</p>
              <ul className="tag-list mt-6">
                {featuredSolution.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Button to={featuredSolution.to}>{featuredSolution.action}</Button>
              </div>
            </Reveal>
            <div className="feature-stage on-dark">
              <Ecosystem />
            </div>
          </div>
          <ul className="solution-index">
            {solutions.map(({ kind, name, body, to }) => (
              <Reveal as="li" key={name}>
                <Link to={to}>
                  <span className="t-label text-copper-deep">{kind}</span>
                  <h3 className="t-h3">{name}</h3>
                  <span className="t-body">{body}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="industries" tone="soft" labelledBy="industries-title">
          <SectionHeader
            eyebrow="Industries"
            title={<span id="industries-title">Different industries. Familiar complexity.</span>}
            lead="Every sector has its own language and obligations. Our approach adapts to both."
          />
          <IndustryExplorer />
        </Section>

        <Section id="why" labelledBy="why-title">
          <SectionHeader
            eyebrow="Why SG2"
            title={<span id="why-title">A different starting point.</span>}
            lead="What sets the work apart is how we think about it."
            className="mb-8"
          />
          <WhySg2 />
        </Section>

        <Section id="purpose" tone="soft" labelledBy="purpose-title">
          <Reveal>
            <p className="t-label mb-6 text-copper-deep">Our vision</p>
            <h2 id="purpose-title" className="statement">
              {vision.statement}
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="rule-tick pt-6">
              <p className="t-label text-ink-soft">Our mission</p>
              <p className="t-h3 mt-4">{mission.statement}</p>
              <Link to="/about" className="arrow-link mt-5">
                About SG2 <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
            <Reveal className="rule-tick pt-6" delay={90}>
              <p className="t-label text-ink-soft">Our people</p>
              <p className="t-h3 mt-4">{people.headline}</p>
              <p className="t-body mt-3">{people.description[0]}</p>
              <Link to="/about#people" className="arrow-link mt-2">
                How we work together <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </Section>

        <CtaBand id="contact" visual={<Converge />} />
      </DeferOffscreen>
    </>
  )
}
