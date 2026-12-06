import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PillarVisual } from '@/components/v91/PillarVisual'
import { pillars } from '@/content/expertise'
import '@/styles/v92-pages.css'
import '@/styles/technology-page.css'

function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="v92-page-hero v91-dark">
      <div className="v91-wrap">
        <p className="v91-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="v91-lead">{lead}</p>
      </div>
    </section>
  )
}

function ContactBand() {
  return (
    <section className="v91-section v91-dark v92-contact-band">
      <div className="v91-wrap">
        <p className="v91-eyebrow">Start a conversation</p>
        <h2>What are you trying to solve?</h2>
        <p className="v91-lead">
          Tell us what could work better or what you want to make possible.
        </p>
        <div className="v91-actions">
          <Link className="v91-pill v91-primary" to="/contact">
            Contact SG2 <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ConnectedPillarsDiagram() {
  return (
    <figure id="connected-system" className="technology-connected-diagram">
      {pillars.map(({ id, name, tagline, technology }, index) => (
        <article className="technology-connected-stage" key={id}>
          <span className="technology-connected-index">
            0{index + 1} / {name}
          </span>
          <div className="technology-connected-visual">
            <PillarVisual kind={id} flow />
          </div>
          <h3>{name}</h3>
          <p className="technology-connected-tagline">{tagline}</p>
          <p>{technology}</p>
        </article>
      ))}
    </figure>
  )
}

export function TechnologyPage() {
  return (
    <div className="v92-page technology-page">
      <section className="technology-hero v91-dark">
        <div className="v91-wrap technology-hero-content">
          <p className="v91-eyebrow">Our Technology</p>
          <h1>Three disciplines. Built to connect.</h1>
          <p className="v91-lead">
            Start with what you need. Build it to connect with what comes next.
          </p>
          <ConnectedPillarsDiagram />
        </div>
      </section>
      <section id="built-around-the-work" className="v91-section v91-warm technology-application">
        <div className="v91-wrap technology-application-grid">
          <div>
            <p className="v91-eyebrow">Built around the work</p>
            <h2>Connections that make a difference.</h2>
            <p className="v91-lead">
              Technology creates value when it helps people see more clearly and work more
              effectively.
            </p>
          </div>
          <div className="technology-principles">
            <article>
              <span>01 / CONNECT</span>
              <h3>Bring the pieces together.</h3>
              <p>
                Integration connects systems and information across the organization, so important
                work can move between them.
              </p>
            </article>
            <article>
              <span>02 / UNDERSTAND</span>
              <h3>Make information meaningful.</h3>
              <p>
                Organized, reliable information provides a clearer view of what is happening and
                what needs attention.
              </p>
            </article>
            <article>
              <span>03 / ACT</span>
              <h3>Support the next decision.</h3>
              <p>
                Intelligent solutions, including AI where it fits the problem, can help teams
                anticipate change and act with confidence.
              </p>
            </article>
          </div>
          <div className="v91-actions technology-engineering">
            <Link className="v91-pill v92-outline" to="/services/custom-software-development">
              Explore custom engineering <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  )
}

export function ExpertisePage() {
  return (
    <div className="v92-page v92-expertise-page">
      <PageHero
        eyebrow="Our Expertise"
        title="Capabilities for complex work."
        lead="We apply software, data and intelligence to practical challenges in how organizations operate."
      />
      <section className="v91-section v91-warm">
        <div className="v91-wrap">
          <p className="v91-eyebrow">Applied expertise</p>
          <h2>Specialist capabilities, shaped around your work.</h2>
          <p className="v91-lead">
            Explore the services and solution areas behind the systems we design, connect and
            improve.
          </p>
          <div className="v92-expertise-grid">
            {pillars.map(({ id, name, summary, areas }, index) => (
              <article className="v92-expertise-card" key={id}>
                <span>0{index + 1} / {name}</span>
                <h3>{name}</h3>
                <p>{summary}</p>
                <ul className="v92-expertise-areas">
                  {areas.map((area) => <li key={area}>{area}</li>)}
                </ul>
                <Link to={`/expertise/${id}`}>
                  Explore {name} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  )
}

export function SolutionsPage() {
  return (
    <div className="v92-page">
      <PageHero
        eyebrow="Our Solutions"
        title="Technology made tangible."
        lead="We turn our understanding of complex business problems into connected products and platforms."
      />
      <section className="v91-section v91-warm">
        <div className="v91-wrap">
          <p className="v91-eyebrow">Products and engineering</p>
          <h2>Built around the work.</h2>
          <div className="v92-solutions">
            <article className="v92-solution">
              <span>01 / Product</span>
              <h3>Financial Intelligence</h3>
              <p>
                Revenue, platform fees and payouts in one view, with reporting, reconciliation
                workflows and location comparison.
              </p>
              <Link to="/solutions/financial-intelligence">
                Explore Financial Intelligence <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
            <article className="v92-solution">
              <span>02 / Industry solution</span>
              <h3>Franchise Management Solutions</h3>
              <p>Connecting finance, people and operations across growing restaurant businesses.</p>
              <Link to="/solutions/franchise-management">
                Explore franchise solutions <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
            <article className="v92-solution">
              <span>03 / Engineering</span>
              <h3>Custom Software</h3>
              <p>
                Applications, integrations and automation designed around the needs of each
                business.
              </p>
              <Link to="/services/custom-software-development">
                Explore custom engineering <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  )
}
