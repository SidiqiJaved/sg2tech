import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { ConnectedLayers } from '@/components/diagrams/ConnectedLayers'
import { Converge } from '@/components/diagrams/Converge'
import { HeroPanorama } from '@/components/diagrams/HeroPanorama'
import { MotionToggle } from '@/components/diagrams/MotionToggle'
import { PlatformGroups } from '@/components/sections/PlatformGroups'
import { ProofSlot } from '@/components/sections/ProofSlot'
import { SolutionList } from '@/components/sections/SolutionList'
import { CtaBand } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { Placeholder } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { sectors } from '@/content/sectors'
import { company } from '@/content/site'

export function HomePage() {
  return (
    <>
      <section id="home" className="hero on-dark" aria-labelledby="home-title">
        <div className="container-page hero-intro">
          <div>
            <p className="t-label text-copper-lift">{company.tagline}</p>
            <h1 id="home-title" className="hero-title">
              <span>Engineering clarity </span>
              <span>from complexity.</span>
            </h1>
          </div>
          <div>
            <p className="t-lead !text-wrap">
              We modernize outdated systems and reporting, connect the tools your teams depend on,
              and build AI into the way work gets done.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button to="/contact/">Start a conversation</Button>
              <a href="#solutions" className="footer-link gap-2 font-semibold">
                See our solutions <ArrowDown size={17} aria-hidden="true" />
              </a>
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

      <Section id="solutions" labelledBy="solutions-title">
        <SectionHeader
          title={<span id="solutions-title">What we solve.</span>}
          lead="We start with what is slow, unclear or unreliable. The technology follows."
        />
        <SolutionList />
      </Section>

      <Section id="connected" tone="deep" labelledBy="connected-title">
        <SectionHeader
          title={<span id="connected-title">Connected by design.</span>}
          lead={company.connected}
          className="mb-12"
        />
        <ConnectedLayers />
      </Section>

      <Section id="platforms" labelledBy="platforms-title">
        <SectionHeader
          title={<span id="platforms-title">The systems we work with.</span>}
          className="mb-10"
        />
        <PlatformGroups />
      </Section>

      <Section id="products" tone="soft" labelledBy="products-title">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            {/* TODO(sg2): after D2, add one value sentence using only confirmed live capabilities. */}
            <SectionHeader
              eyebrow="Our software product"
              title={<span id="products-title">SG2 Financial Intelligence</span>}
              lead="A software platform from SG2 for multi-location businesses, built for multi-location restaurant groups."
            />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button to="/contact/?inquiry=demo&product=financial-intelligence">
                Request a demo
              </Button>
              <Link to="/products/financial-intelligence/" className="arrow-link">
                Explore the product <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Placeholder label="Screenshot to be supplied" className="aspect-[16/10]" />
        </div>
      </Section>

      <ProofSlot />

      <Section id="industries" labelledBy="industries-title" divider>
        <SectionHeader
          title={<span id="industries-title">Different industries. Familiar complexity.</span>}
          className="mb-8"
        />
        <ul className="sector-index">
          {sectors.map(({ id, name }) => (
            <li key={id}>
              <Link to={`/industries/#${id}`}>{name}</Link>
            </li>
          ))}
        </ul>
        <Link to="/industries/" className="arrow-link mt-5">
          See how we approach each industry <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      <Section id="work" tone="soft" labelledBy="work-title">
        <div className="split-head">
          <SectionHeader title={<span id="work-title">How we work.</span>} />
          <div>
            <p className="t-lead">
              We understand the business, define the solution, engineer it in steps you can see and
              test it against real needs, with documentation you can maintain from.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8">
              <Link to="/work/" className="arrow-link">
                See our work <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/about/" className="arrow-link">
                About SG2 <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        id="contact"
        eyebrow=""
        title="What challenge are you trying to solve?"
        lead="Describe it in your own words. You do not need a finished brief."
        primary={{ label: 'Start a conversation', to: '/contact/' }}
        visual={<Converge />}
      />
    </>
  )
}
