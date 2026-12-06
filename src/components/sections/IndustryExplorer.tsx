import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { industries } from '@/content/industries'

/** Eight sectors, one at a time: an accessible tab set so the homepage stays focused. */
export function IndustryExplorer() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent) => {
    const last = industries.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="explorer">
      <div
        role="tablist"
        aria-label="Industries"
        aria-orientation="vertical"
        className="explorer-tabs"
      >
        {industries.map(({ id, name }, i) => (
          <button
            key={id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={i === active}
            aria-controls={`panel-${id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="explorer-panels">
        {industries.map(({ id, name, challenge, solutions }, i) => (
          <div
            key={id}
            role="tabpanel"
            id={`panel-${id}`}
            aria-labelledby={`tab-${id}`}
            hidden={i !== active}
            className="explorer-panel"
          >
            <p className="t-label text-copper-deep">The challenge</p>
            <p className="t-h3 mt-3 max-w-2xl">{challenge}</p>
            <p className="t-label mt-8 text-copper-deep">What we engineer</p>
            <ul className="explorer-list">
              {solutions.map((solution) => (
                <li key={solution}>{solution}</li>
              ))}
            </ul>
            <Link
              to={
                ['healthcare', 'government', 'enterprise'].includes(id)
                  ? `/industries#${id}`
                  : '/industries'
              }
              className="arrow-link mt-5"
            >
              {name} in detail <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
