import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PrincipleDiagram } from '@/components/diagrams/PrincipleDiagram'
import { principles } from '@/content/identity'

/**
 * Five principles read as one story: on wide screens a single diagram rearranges itself
 * beside whichever principle is being read. Narrow screens give each its own picture.
 */
export function WhySg2({ header }: { header?: ReactNode }) {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    list.current?.querySelectorAll('[data-index]').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="why">
      <div className="why-left">
        {header}
        <div className="why-stage">
          <PrincipleDiagram active={active} />
        </div>
      </div>
      <ol ref={list}>
        {principles.map(({ id, name, belief, practice }, i) => (
          <li key={id} data-index={i} data-active={i === active} className="why-item">
            <p className="t-label text-accent-text" aria-hidden="true">
              0{i + 1}
            </p>
            <h3 className="why-name">{name}</h3>
            <p className="t-lead mt-4 max-w-xl">{belief}</p>
            <p className="t-body mt-3 max-w-xl">{practice}</p>
            <PrincipleDiagram active={i} className="why-inline" />
          </li>
        ))}
      </ol>
    </div>
  )
}
