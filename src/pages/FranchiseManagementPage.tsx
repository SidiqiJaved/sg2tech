import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Ecosystem } from '@/components/v91/Ecosystem'
import '@/styles/v91-franchise.css'

const challengeAreas = [
  'Fragmented sales and payment reports',
  'Purchasing, inventory and food waste',
  'Staffing and operational consistency',
  'Different state and local inspection requirements',
]

const solutionAreas = [
  {
    title: 'Financial Intelligence',
    description: 'See financial performance across locations and sales channels.',
    topics: ['Sales & platform fees', 'Payouts & reconciliation', 'Royalties & invoicing'],
  },
  {
    title: 'Purchases & Inventory',
    description: 'Understand what is purchased, consumed and wasted at each location.',
    topics: ['Purchases & receipts', 'Ingredient usage', 'Inventory & waste planning'],
  },
  {
    title: 'Workforce & HR',
    description: 'Connect people and operating needs to help managers plan their teams.',
    topics: ['Employee records', 'Hours & attendance', 'Scheduling & labor needs'],
  },
  {
    title: 'Operations & Inspections',
    description:
      'Organize inspection readiness and follow-ups across locations with differing state and local requirements.',
    topics: ['Food safety checklists', 'State & local requirements', 'Corrective actions'],
  },
  {
    title: 'Predictive Intelligence',
    description: 'Explore how sales patterns could inform purchasing and staffing decisions.',
    topics: ['Sales forecasting', 'Ingredient demand', 'Staffing recommendations'],
  },
]

const practiceSteps = [
  {
    action: 'Understand',
    title: 'See demand',
    description: 'Compare sales by location, day and channel to understand patterns.',
  },
  {
    action: 'Anticipate',
    title: 'Plan supply',
    description: 'Use demand estimates to inform ingredient ordering and preparation.',
  },
  {
    action: 'Act',
    title: 'Coordinate the team',
    description: 'Use the same context to inform staffing and operational follow-ups.',
  },
]

export function FranchiseManagementPage() {
  return (
    <div className="v91-franchise">
      <section className="v91-hero v91-dark v91-franchise-hero" id="home">
        <div className="v91-wrap v91-hero-grid">
          <div>
            <p className="v91-eyebrow v91-franchise-enter">SG2 / Franchise Management Solutions</p>
            <h1 className="v91-franchise-enter">
              Every location.
              <br />
              One connected business.
            </h1>
            <p className="v91-lead v91-franchise-enter">
              Connecting the information, people and operations behind growing restaurant
              businesses.
            </p>
            <div className="v91-actions v91-franchise-enter">
              <a className="v91-pill v91-primary" href="#solutions">
                Explore solutions
              </a>
              <a className="v91-pill v91-secondary" href="#contact">
                Discuss your business
              </a>
            </div>
          </div>
          <Ecosystem tone="dark" />
        </div>
      </section>
      <section className="v91-section v91-warm" id="challenge">
        <div className="v91-wrap v91-franchise-challenge">
          <Reveal>
            <p className="v91-eyebrow">01 / The challenge</p>
            <h2>Growth shouldn&apos;t mean more complexity.</h2>
            <p className="v91-lead">
              As restaurant groups expand, information and responsibilities spread across locations,
              systems and teams. Better decisions start with seeing how those pieces fit together.
            </p>
          </Reveal>
          <Reveal as="ol" className="v91-franchise-challenge-list">
            {challengeAreas.map((area, index) => (
              <li key={area}>
                <span aria-hidden="true">0{index + 1}</span>
                {area}
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="v91-section v91-light" id="solutions">
        <div className="v91-wrap">
          <Reveal>
            <p className="v91-eyebrow">02 / Our solutions</p>
            <h2>Five connected franchise solution areas.</h2>
            <p className="v91-lead">
              From financial visibility to day-to-day operations, we approach restaurant technology
              around the problems that matter to your business.
            </p>
          </Reveal>
          <div className="v91-franchise-solutions" id="workflow">
            {solutionAreas.map(({ title, description, topics }, index) => (
              <Reveal as="article" className="v91-franchise-solution" key={title}>
                <span className="v91-franchise-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="v91-franchise-scope">
            These solution areas describe business needs. Specific capabilities, integrations and
            delivery scope are agreed for each engagement.
          </p>
        </div>
      </section>
      <section className="v91-section v91-warm" id="practice">
        <div className="v91-wrap">
          <Reveal>
            <p className="v91-eyebrow">03 / Intelligence in practice</p>
            <h2>From information to action.</h2>
            <p className="v91-lead">
              Connecting historical sales, inventory consumption and workforce data helps restaurant
              operators anticipate demand, optimize purchasing, improve staffing decisions and
              reduce operational waste.
            </p>
          </Reveal>
          <Reveal className="v91-franchise-practice">
            {practiceSteps.map(({ action, title, description }, index) => (
              <div className="v91-franchise-step" key={action}>
                <span className="v91-franchise-index">
                  0{index + 1} / {action}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="v91-section v91-dark" id="contact">
        <Reveal className="v91-wrap v91-franchise-contact">
          <p className="v91-eyebrow">04 / Start a conversation</p>
          <h2>Let&apos;s talk about your business.</h2>
          <p className="v91-lead">
            Tell us how your locations operate, what information is difficult to access and what you
            want to improve.
          </p>
          <div className="v91-actions">
            <Link className="v91-pill v91-primary" to="/contact?product=franchise-management">
              Discuss your requirements
              <ArrowUpRight className="ml-1 size-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link className="v91-pill v91-secondary" to="/#products">
              Back to SG2 Technologies
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
