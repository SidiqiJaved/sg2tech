import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { ProductSlot } from '@/components/ui/ProductSlot'
import { modules } from '@/content/product'

const names = new Map<string, string>(modules.map((m) => [m.slug, m.name]))

function summary(chosen: string[]) {
  if (!chosen.length) return 'No modules selected. We will help you choose.'
  const list = chosen.map((slug) => names.get(slug)).join(', ')
  return `${chosen.length} ${chosen.length === 1 ? 'module' : 'modules'} selected: ${list}.`
}

/**
 * The four modules: one outcome line each, a checkbox, and a slot for a real screenshot. A plain
 * GET form, so the chosen modules reach the demo request even without JavaScript.
 */
export function ModuleExplorer() {
  const form = useRef<HTMLFormElement>(null)
  const [chosen, setChosen] = useState<string[]>([])
  const read = (target: HTMLFormElement) =>
    new FormData(target).getAll('modules').map((value) => String(value))

  // The browser may restore ticked boxes when returning to the page.
  useEffect(() => {
    if (form.current) setChosen(read(form.current))
  }, [])

  return (
    <form
      ref={form}
      method="get"
      action="/contact/"
      className="explorer"
      onChange={(event: FormEvent<HTMLFormElement>) => setChosen(read(event.currentTarget))}
    >
      <input type="hidden" name="inquiry" value="demo" />
      <ul className="explorer-list">
        {modules.map((m) => (
          <li key={m.slug} id={m.slug} className="explorer-item">
            <div className="explorer-text">
              <h3 className="t-h3">{m.name}</h3>
              <p className="explorer-outcome">{m.outcome}</p>
              <label className="explorer-choose">
                <input type="checkbox" name="modules" value={m.slug} />
                <span>
                  Include<span className="sr-only"> {m.name}</span> in my demo
                </span>
              </label>
            </div>
            <ProductSlot name={m.shot} />
          </li>
        ))}
      </ul>
      <div className="explorer-bar">
        <p role="status" aria-live="polite" className="t-body">
          {summary(chosen)}
        </p>
        <button type="submit" className="explorer-submit">
          Request a personalized demo
          <ArrowRight aria-hidden size={17} />
        </button>
      </div>
    </form>
  )
}
