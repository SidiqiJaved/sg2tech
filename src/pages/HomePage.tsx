import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { ConnectedLayers } from '@/components/diagrams/ConnectedLayers'
import { Converge } from '@/components/diagrams/Converge'
import { HeroPanorama } from '@/components/diagrams/HeroPanorama'
import { PlatformGroups } from '@/components/sections/PlatformGroups'
import { SolutionList } from '@/components/sections/SolutionList'
import { TeamStrip } from '@/components/sections/TeamStrip'
import { WhyShort } from '@/components/sections/WhyShort'
import { CtaBand } from '@/components/ui/Blocks'
import { Button } from '@/components/ui/Button'
import { MamizLogo } from '@/components/ui/MamizLogo'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { stages } from '@/content/delivery'
import { demoLink, modules, product } from '@/content/product'
import { sectors } from '@/content/sectors'
import { company } from '@/content/site'

export function HomePage() {
  return (
    <>
      <section id="home" className="hero on-dark" aria-labelledby="home-title">
        <div className="container-page hero-intro">
          <div>
            <p className="t-label text-accent-lift">{company.tagline}</p>
            <h1 id="home-title" className="hero-title">
              <span>Engineering clarity </span>
              <span>from complexity.</span>
            </h1>
          </div>
          <div>
            <p className="t-lead !text-wrap">
              We help growing businesses and enterprises modernize legacy systems, connect their
              data, automate operations and build intelligent software that solves real business
              problems.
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
        </div>
      </section>

      <Section id="solutions" labelledBy="solutions-title">
        <SectionHeader
          title={<span id="solutions-title">What we solve.</span>}
          lead="Where does your team lose time, re-enter information or wait for a report?"
        />
        <SolutionList />
      </Section>

      <Section id="why" tone="soft" labelledBy="why-title">
        <WhyShort />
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
          title={<span id="platforms-title">Some of the systems we work with.</span>}
          className="mb-10"
        />
        <PlatformGroups />
      </Section>

      <Section id="products" tone="soft" labelledBy="products-title">
        <SectionHeader
          eyebrow="Our software platform"
          title={
            <span id="products-title">
              <MamizLogo />
            </span>
          }
          lead={
            <>
              <span className="mb-3 block font-semibold">{product.descriptor}</span>
              {product.line} {product.audience}{' '}
              <a
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Explore live demo<span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              with sample restaurant data. No signup required.
            </>
          }
        />
        <ul className="home-modules mt-8">
          {modules.map((m) => (
            <li key={m.slug}>
              <h3>
                <Link to={`${product.path}#${m.slug}`}>{m.name}</Link>
              </h3>
              <p>{m.outcome}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button to={demoLink()}>Request a {product.name} demo</Button>
          <Link to={product.path} className="arrow-link">
            Explore the platform <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Section>

      <Section id="industries" labelledBy="industries-title" divider>
        <SectionHeader
          title={<span id="industries-title">How we work across industries.</span>}
          className="mb-8"
        />
        <ul className="home-modules">
          {sectors.map(({ id, name, challenge }) => (
            <li key={id}>
              <h3>
                <Link to={`/industries/#${id}`}>{name}</Link>
              </h3>
              <p>{challenge}</p>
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
              We agree on what to build, deliver it in stages and test it with your team. We
              document the decisions your team will need after launch.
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
        <ol className="stage-names">
          {stages.map(([title], i) => (
            <li key={title} className="rule-tick">
              <p className="t-label text-accent-text" aria-hidden="true">
                0{i + 1}
              </p>
              <h3 className="t-h3 mt-2">{title}</h3>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="team" labelledBy="team-title">
        <SectionHeader
          eyebrow="Our team"
          title={<span id="team-title">The people behind SG2.</span>}
        />
        <TeamStrip />
      </Section>

      <CtaBand
        id="contact"
        eyebrow=""
        title="What challenge are you trying to solve?"
        lead="Whether you’re replacing a legacy system, connecting scattered data or exploring AI automation, tell us what you’d like to improve."
        primary={{ label: 'Start a conversation', to: '/contact/' }}
        visual={<Converge />}
      />
    </>
  )
}
