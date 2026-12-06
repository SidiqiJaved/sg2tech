import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PillarVisual } from '@/components/v91/PillarVisual'
import { pillars, type PillarId } from '@/content/expertise'

const approach = [
  ['Understand', 'Discover the problem and its business context.'],
  ['Design', 'Define the right solution around organizational needs.'],
  ['Engineer', 'Turn the design into working software.'],
  ['Evolve', 'Improve the solution as the organization grows.'],
]

export function ExpertiseDetailPage({ id }: { id: PillarId }) {
  const pillar = pillars.find((item) => item.id === id)!
  return (
    <div className="v92-page pillar-page">
      <section className="pillar-page-hero v91-dark">
        <div className="v91-wrap pillar-page-hero-grid">
          <div>
            <p className="v91-eyebrow">Our Expertise / {pillar.name}</p>
            <h1>{pillar.headline}</h1>
            <p className="v91-lead">{pillar.introduction}</p>
          </div>
          <div className="pillar-page-visual">
            <PillarVisual kind={id} detailed />
          </div>
        </div>
      </section>
      <section className="v91-section v91-warm">
        <div className="v91-wrap">
          <p className="v91-eyebrow">Solution areas</p>
          <h2 className="pillar-page-areas">
            {id === 'software'
              ? 'Engineering for the way organizations work.'
              : id === 'data'
                ? 'A clearer view of what matters.'
                : 'From patterns to better decisions.'}
          </h2>
          <p className="v91-lead">
            {id === 'software'
              ? 'Practical digital solutions shaped by the problem and the people involved.'
              : id === 'data'
                ? 'Connecting and organizing information helps make it reliable, meaningful and actionable.'
                : 'Intelligent solutions can support decisions and help organizations respond to change.'}
          </p>
          <ul className="pillar-area-list">
            {pillar.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>
      {id === 'software' && (
        <section className="v91-section v91-dark">
          <div className="v91-wrap">
            <p className="v91-eyebrow">Our engineering approach</p>
            <h2>From understanding to evolution.</h2>
            <ol className="pillar-process">
              {approach.map(([title, text], index) => (
                <li key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <section className="v91-section v91-dark">
        <div className="v91-wrap">
          <p className="v91-eyebrow">Start a conversation</p>
          <h2>What are you trying to solve?</h2>
          <p className="v91-lead">
            Tell us what could work better or what you want to make possible.
          </p>
          <div className="v91-actions">
            <Link to="/contact" className="v91-pill v91-primary">
              Contact SG2 <ArrowUpRight className="ml-1 size-4" aria-hidden="true" />
            </Link>
            <Link to="/expertise" className="v91-pill v91-secondary">
              Explore all expertise
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
