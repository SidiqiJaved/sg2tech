import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { ProductShot } from '@/components/ui/ProductShot'
import { demoLink, modules } from '@/content/product'

const names = new Map<string, string>(modules.map((m) => [m.slug, m.name]))

function summary(chosen: string[]) {
  if (!chosen.length) return 'No modules selected. We will help you choose.'
  const list = chosen.map((slug) => names.get(slug)).join(', ')
  return `${chosen.length} ${chosen.length === 1 ? 'module' : 'modules'} selected: ${list}.`
}

/**
 * The four modules as native disclosures, one open at a time, inside a plain GET form. Every
 * module's text and screenshot is in the HTML, and without JavaScript the form still carries the
 * chosen modules to the demo request. Opening a module and including it are separate controls.
 */
export function ModuleExplorer() {
  const form = useRef<HTMLFormElement>(null)
  const [chosen, setChosen] = useState<string[]>([])
  const { hash } = useLocation()

  const read = (target: HTMLFormElement) =>
    new FormData(target).getAll('modules').map((value) => String(value))

  // The browser may restore ticked boxes when returning to the page.
  useEffect(() => {
    if (form.current) setChosen(read(form.current))
  }, [])

  // A link such as #purchases opens that module.
  useEffect(() => {
    const target = hash ? form.current?.querySelector<HTMLDetailsElement>(`details${hash}`) : null
    if (target) target.open = true
  }, [hash])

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
        {modules.map((m, i) => (
          <li key={m.slug} className="explorer-item">
            <details id={m.slug} name="platform-modules" open={i === 0}>
              <summary>
                <span className="explorer-name t-h3">{m.name}</span>
                <span className="explorer-outcome">{m.outcome}</span>
                <ChevronDown aria-hidden size={20} className="explorer-chevron" />
              </summary>
              <div className="explorer-body">
                <div>
                  <ul className="explorer-caps">
                    {m.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  <p className="t-caption mt-4">{m.note}</p>
                  <a href={demoLink([m.slug])} className="arrow-link mt-5">
                    Request a demo of {m.name}
                    <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <ProductShot
                  name={m.shot}
                  sizes="(min-width: 1100px) 520px, (min-width: 64rem) 45vw, 100vw"
                />
              </div>
            </details>
            <label className="explorer-choose">
              <input type="checkbox" name="modules" value={m.slug} />
              <span>
                Include<span className="sr-only"> {m.name}</span> in my demo
              </span>
            </label>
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
