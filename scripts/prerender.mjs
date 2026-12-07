// Static generation: renders every route to HTML, injects per-page <head> tags,
// writes sitemap.xml and the 404 page. Runs after `build:client` and `build:server`.
import { createHash } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { formsEnabled, isProduction } from './deploy-env.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-server')

const { render, canonicalFor, routeMeta, notFoundMeta, SITE_URL } = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')

// The theme script runs inline so it applies before first paint. The Content-Security-Policy
// allows exactly that script by hash, so inline scripts stay blocked for everything else.
const themeScript = template.match(/<script>([\s\S]*?)<\/script>/)?.[1]
if (!themeScript?.includes('data-theme'))
  throw new Error('Inline theme script not found in index.html')
const themeHash = `'sha256-${createHash('sha256').update(themeScript).digest('base64')}'`
const headersPath = join(dist, '_headers')
const headers = await readFile(headersPath, 'utf8')
if (!headers.includes("script-src 'self'"))
  throw new Error('public/_headers: expected "script-src \'self\'" in the CSP')
await writeFile(headersPath, headers.replace("script-src 'self'", `script-src 'self' ${themeHash}`))
// Only the production deploy of sg2tech.com is indexable (see deploy-env.mjs).
const PRODUCTION = isProduction()
const NOINDEX = !PRODUCTION
// Local testing of a production build only. Never set this in Netlify.
const ALLOW_PLACEHOLDERS = process.env.SG2_ALLOW_PLACEHOLDERS === 'true'
console.log(
  `environment: ${PRODUCTION ? 'production (indexable)' : 'preview (noindex)'}, form submission ${formsEnabled() ? 'on' : 'off'}`,
)
const placeholders = []
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SG2 Technologies, LLC',
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: 'hello@sg2tech.com',
  telephone: '+1-202-468-1590',
  slogan: 'Engineering clarity from complexity.',
  description:
    'SG2 Technologies modernizes systems and reporting, connects business tools and builds AI workflows. Makers of SG2 Franchise Management Solutions, a software platform for multi-location businesses.',
}

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`
const pageName = (meta) => meta.title.split(' | ')[0]

/** Home > section > page, using only pages that exist. */
function breadcrumbs(meta) {
  const trail = routeMeta.filter((r) => r.path !== '/' && meta.path.startsWith(`${r.path}/`))
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ path: '/' }, ...trail, meta].map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.path === '/' ? 'Home' : pageName(r),
      item: SITE_URL + canonicalFor(r),
    })),
  }
}

function head(meta, { home = false } = {}) {
  const url = SITE_URL + canonicalFor(meta)
  const robots = NOINDEX ? 'noindex,nofollow' : meta.indexable ? '' : 'noindex'
  const canonical = meta.indexable && !NOINDEX && meta.path !== '/404'
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    robots ? `<meta name="robots" content="${robots}" />` : '',
    canonical ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="SG2 Technologies" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    canonical ? `<meta property="og:url" content="${url}" />` : '',
    `<meta property="og:image" content="${SITE_URL}${meta.shareImage ?? '/social/home.png'}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(meta.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}${meta.shareImage ?? '/social/home.png'}" />`,
    home ? jsonLd(orgJsonLd) : meta.indexable ? jsonLd(breadcrumbs(meta)) : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}

function page(meta, urlPath, opts) {
  // React hoists resource hints (e.g. <link rel="preload" as="image">) to the start of the
  // rendered string. Inside #root they break hydration, so move them into <head>.
  const app = render(urlPath)
  for (const [, label] of app.matchAll(/data-placeholder="([^"]*)"/g))
    placeholders.push(`${urlPath}: ${label}`)
  const hoisted = app.match(/^(?:<link[^>]*>)+/)?.[0] ?? ''
  return template
    .replace(
      '<!--head-->',
      head(meta, opts) +
        (hoisted
          ? `
    ${hoisted}`
          : ''),
    )
    .replace('<!--app-->', () => app.slice(hoisted.length))
}

for (const meta of routeMeta) {
  const html = page(meta, meta.path, { home: meta.path === '/' })
  const outDir = meta.path === '/' ? dist : join(dist, meta.path)
  await mkdir(outDir, { recursive: true })
  await writeFile(join(outDir, 'index.html'), html)
  console.log('prerendered', meta.path)
}

// 404: render a path that matches no route.
await writeFile(join(dist, '404.html'), page(notFoundMeta, '/__not-found__'))

const today = new Date().toISOString().slice(0, 10)
const urls = routeMeta
  .filter((r) => r.indexable)
  .map((r) => `  <url><loc>${SITE_URL}${canonicalFor(r)}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
const robotsPath = join(dist, 'robots.txt')
const robots = await readFile(robotsPath, 'utf8')
await writeFile(
  robotsPath,
  robots.replace(/\n# Sitemap.*\n?$/, '').trimEnd() + `\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

await rm(serverDir, { recursive: true, force: true })

if (PRODUCTION && placeholders.length && !ALLOW_PLACEHOLDERS) {
  console.error(`Production build blocked, content still missing:\n  ${placeholders.join('\n  ')}`)
  process.exit(1)
}
if (placeholders.length) console.log(`placeholders (block production): ${placeholders.join('; ')}`)
console.log('sitemap.xml and 404.html written')
