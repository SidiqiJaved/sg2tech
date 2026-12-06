import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PillarDiagram } from '@/components/diagrams/PillarDiagram'
import { pillars } from '@/content/expertise'
import { cn } from '@/lib/cn'

/** The three pillars as one connected sequence: each stage hands over to the next. */
export function PillarStages({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      {pillars.map((pillar, index) => (
        <div key={pillar.id}>
          <article className={cn('pillar-stage', index === 1 && 'is-flipped')}>
            <div>
              <p className="t-label text-copper-lift">
                0{index + 1} / {pillar.name}
              </p>
              <h3 className="t-h2 mt-4">{pillar.tagline}</h3>
              <p className="t-lead mt-5">{pillar.outcome}</p>
              {detailed ? (
                <>
                  <ul className="tag-list mt-6" aria-label={`${pillar.name} capabilities`}>
                    {pillar.groups
                      .flatMap((group) => [...group.items])
                      .map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                  </ul>
                  <div className="rule-tick mt-7 pt-4">
                    <p className="t-label">The expertise applied</p>
                    <p className="t-body mt-2">{pillar.practice}</p>
                  </div>
                </>
              ) : (
                <>
                  <p className="t-body mt-4">
                    <strong className="text-white">The problem:</strong> {pillar.problem}
                  </p>
                  <ul className="tag-list mt-5" aria-label={`${pillar.name} capabilities include`}>
                    {pillar.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
              <Link to={`/expertise/${pillar.id}`} className="arrow-link mt-5">
                Explore {pillar.name} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="pillar-stage-visual min-w-0">
              <PillarDiagram id={pillar.id} />
            </div>
          </article>
          <p className="pillar-bridge">{pillar.feeds}</p>
        </div>
      ))}
    </div>
  )
}
