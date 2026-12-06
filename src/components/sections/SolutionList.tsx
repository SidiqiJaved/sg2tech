import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { offerings } from '@/content/offerings'

/** The four solution areas as typographic rows, shared by the homepage and the index. */
export function SolutionList() {
  return (
    <ul className="solution-index">
      {offerings.map(({ name, summary, path }) => (
        <li key={path}>
          <Link to={path}>
            <h3 className="t-h3">{name}</h3>
            <span className="t-body">{summary}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
