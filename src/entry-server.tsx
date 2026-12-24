import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { App } from './App'
import {
  canonicalFor,
  frozenMetaPaths,
  metaFor,
  routeMeta,
  notFoundMeta,
  type RouteMeta,
} from './content/routes'
import { product } from './content/product'
import { SITE_URL, company, contact } from './content/site'
import { offerings } from './content/offerings'

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}

export {
  canonicalFor,
  frozenMetaPaths,
  metaFor,
  routeMeta,
  notFoundMeta,
  product,
  SITE_URL,
  company,
  contact,
  offerings,
}
export type { RouteMeta }
