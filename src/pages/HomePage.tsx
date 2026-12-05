import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Ecosystem } from '@/components/v91/Ecosystem'
import { HomeHeroVisual } from '@/components/v91/HomeHeroVisual'
import { HomeThinkingVisual } from '@/components/v91/HomeThinkingVisual'
import { useHomeMotion } from '@/components/v91/useHomeMotion'
import '@/styles/v91-home.css'

const technologyDisciplines = [
  { name: 'Integration', detail: 'Connects the systems you rely on.' },
  { name: 'Data', detail: 'Turns what they hold into a clear picture.' },
  { name: 'Software', detail: 'Puts that picture to work in daily operations.' },
  { name: 'AI', detail: 'Helps analyze, automate and support decisions where it adds real value.' },
]

const expertise = [
  {
    name: 'Data & Analytics',
    detail: 'Business intelligence, reporting modernization and connected data platforms.',
  },
  {
    name: 'Healthcare Technology',
    detail: 'Healthcare analytics, data integration and operational visibility.',
  },
  {
    name: 'Marketing Technology',
    detail: 'Salesforce, marketing intelligence and campaign performance.',
  },
  {
    name: 'Enterprise Operations',
    detail: 'Connected workflows, process improvement and operational intelligence.',
  },
  {
    name: 'Product Engineering',
    detail: 'Product discovery, digital systems and scalable software.',
  },
  {
    name: 'AI & Automation',
    detail: 'Intelligent workflows, predictive analytics and decision support.',
  },
]

const solutionFocus = ['Finance', 'Inventory', 'Workforce', 'Operations', 'Predictive Intelligence']

export function HomePage() {
  const { heroRef, frameRef, svgRef, thinkingRef, technologyRef, countRef } = useHomeMotion()

  return (
    <div className="v91-home">
      <section id="home" ref={heroRef} className="v91-hero v91-dark" aria-labelledby="home-title">
        <div className="v91-wrap v91-hero-grid">
          <div>
            <p className="v91-eyebrow v91-hero-entry">Software. Data. Intelligence.</p>
            <h1 id="home-title" className="v91-hero-entry">
              Engineering clarity <br />
              from complexity.
            </h1>
            <p className="v91-lead v91-hero-entry">
              We build intelligent systems that connect information, simplify operations and enable
              better decisions.
            </p>
            <div className="v91-actions v91-hero-entry">
              <Link to="#technology" className="v91-pill v91-primary">
                Explore our technology
              </Link>
              <Link to="#expertise" className="v91-pill v91-secondary">
                Our expertise
              </Link>
            </div>
          </div>
          <HomeHeroVisual frameRef={frameRef} svgRef={svgRef} />
        </div>
      </section>

      <section
        id="thinking"
        ref={thinkingRef}
        className="v91-thinking v91-warm"
        aria-labelledby="thinking-title"
      >
        <div className="v91-story-panel">
          <div className="v91-story-copy">
            <p className="v91-eyebrow">01 / Our Thinking</p>
            <h2 id="thinking-title">The problem comes first. Technology follows.</h2>
            <p className="v91-lead">
              Before we design anything, we learn how your organization works: the people, the
              processes and the decisions behind them. That's how we find where the complexity is,
              what needs to change and what's worth building.
            </p>
            <div className="v91-story-progress" aria-hidden="true">
              <div className="v91-story-rail">
                <i />
                <b />
                <b />
                <b />
              </div>
              <span ref={countRef}>01 / 03</span>
            </div>
          </div>
          <HomeThinkingVisual />
        </div>
      </section>

      <section
        id="technology"
        ref={technologyRef}
        className="v91-technology v91-light"
        aria-labelledby="technology-title"
      >
        <div className="v91-tech-panel">
          <div className="v91-tech-copy">
            <p className="v91-eyebrow">02 / Our Technology</p>
            <h2 id="technology-title">Connected by design.</h2>
            <p className="v91-lead">
              A system is only as useful as the connections inside it. We design software, data and
              AI to work as one.
            </p>
          </div>
          <div className="v91-tech-flow">
            <div className="v91-flow-track" aria-hidden="true">
              <i />
            </div>
            <ol aria-label="Connected technology disciplines">
              {technologyDisciplines.map(({ name, detail }, index) => (
                <li key={name} data-tech-stage className="v91-tech-stage">
                  <span className="v91-tech-node" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="expertise"
        className="v91-section v91-home-section v91-dark"
        aria-labelledby="expertise-title"
      >
        <div className="v91-wrap">
          <Reveal className="v91-expertise-head">
            <div>
              <p className="v91-eyebrow">03 / Our Expertise</p>
              <h2 id="expertise-title">Intelligence across industries.</h2>
            </div>
            <div>
              <p className="v91-lead">
                We bring together expertise in data, software and enterprise technology to address
                complex challenges across industries.
              </p>
              <p className="v91-expertise-basis">
                Our perspective is grounded in our founder’s experience in enterprise analytics,
                healthcare and marketing technology.
              </p>
            </div>
          </Reveal>
          <Reveal className="v91-expertise-grid">
            {expertise.map(({ name, detail }, index) => (
              <article key={name} className="v91-expertise-item">
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        id="products"
        className="v91-section v91-home-section v91-warm"
        aria-labelledby="products-title"
      >
        <div className="v91-wrap">
          <Reveal className="v91-product-intro">
            <p className="v91-eyebrow">04 / Our Products</p>
            <h2 id="products-title">Technology made tangible.</h2>
            <p className="v91-lead">
              We turn our understanding of complex business problems into connected products and
              platforms.
            </p>
          </Reveal>
          <Reveal className="v91-product-showcase">
            <div>
              <p className="v91-product-kicker">Featured industry solution</p>
              <h3>Franchise Management Solutions</h3>
              <p className="v91-product-summary">
                Connecting finance, people and operations across growing restaurant businesses.
              </p>
              <ul className="v91-product-tags" aria-label="Solution focus">
                {solutionFocus.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
              <div className="v91-actions">
                <Link className="v91-pill v91-product-cta" to="/solutions/franchise-management">
                  Explore franchise solutions{' '}
                  <ArrowUpRight className="ml-1 size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Ecosystem tone="light" />
          </Reveal>
        </div>
      </section>

      <section
        id="purpose"
        className="v91-section v91-home-section v91-purpose v91-light"
        aria-labelledby="purpose-title"
      >
        <Reveal className="v91-wrap">
          <p className="v91-eyebrow">05 / Our Purpose</p>
          <h2 id="purpose-title">Measured by what it makes possible.</h2>
          <p className="v91-lead">
            The value of technology lies not in its sophistication, but in what it enables people
            and organizations to do.
          </p>
        </Reveal>
      </section>

      <section
        id="contact"
        className="v91-section v91-home-section v91-home-contact v91-dark"
        aria-labelledby="contact-title"
      >
        <Reveal className="v91-wrap">
          <p className="v91-eyebrow">Start a conversation</p>
          <h2 id="contact-title">What are you trying to solve?</h2>
          <p className="v91-lead">
            Tell us what isn't working, what could work better or what you want to make possible.
            You don't need a finished brief.
          </p>
          <div className="v91-actions">
            <Link to="/contact" className="v91-pill v91-primary">
              Start a conversation{' '}
              <ArrowUpRight className="ml-1 size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
