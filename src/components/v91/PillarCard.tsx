import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pillars, type PillarId } from '@/content/expertise'
import { PillarVisual } from './PillarVisual'

export function PillarCard({
  id,
  index,
  flow = false,
}: {
  id: PillarId
  index: number
  flow?: boolean
}) {
  const pillar = pillars.find((item) => item.id === id)!
  return (
    <article className={`pillar-card${flow ? ' pillar-card-flow' : ''}`}>
      <span className="pillar-card-index">
        0{index + 1} / {pillar.name}
      </span>
      <div className="pillar-card-visual">
        <PillarVisual kind={id} flow={flow} />
      </div>
      <h3>{pillar.name}.</h3>
      <p className="pillar-card-tagline">{pillar.tagline}</p>
      <p>{pillar.summary}</p>
      <Link to={`/expertise/${id}`} className="pillar-card-link">
        Explore {pillar.name} <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </article>
  )
}
