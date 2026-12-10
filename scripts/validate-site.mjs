// Check the generated pages a static host actually serves, including links and form detection.
// Run after npm run build.
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { formsEnabled } from './deploy-env.mjs'

const routes = [
  '/',
  '/solutions',
  '/solutions/enterprise-modernization',
  '/solutions/marketing-intelligence',
  '/solutions/custom-software-integration',
  '/solutions/ai-workflows',
  '/products/mamiz',
  '/industries',
  '/work',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/eula',
]
const pages = new Map(
  await Promise.all(
    routes.map(async (route) => [
      route,
      await readFile(join('dist', route === '/' ? '' : route, 'index.html'), 'utf8'),
    ]),
  ),
)

for (const [route, html] of pages) {
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${route}: one primary heading`)
  assert.ok(html.includes('id="main"'), `${route}: skip-link destination`)
  for (const [, rawHref] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = rawHref.replaceAll('&amp;', '&')
    if (!href.startsWith('/') && !href.startsWith('#')) continue
    const target = new URL(href, `https://sg2tech.com${route}`)
    const targetRoute = target.pathname.replace(/\/$/, '') || '/'
    assert.ok(pages.has(targetRoute), `${route}: broken route ${href}`)
    if (target.hash) {
      assert.ok(
        pages.get(targetRoute).includes(`id="${target.hash.slice(1)}"`),
        `${route}: missing anchor ${href}`,
      )
    }
  }
}
for (const [route, anchor] of [
  ['/', 'home'],
  ['/', 'solutions'],
  ['/', 'products'],
  ['/', 'industries'],
  ['/', 'contact'],
  ['/about', 'people'],
  ['/work', 'how-we-deliver'],
  ['/work', 'demonstrations'],
  ['/products/mamiz', 'modules'],
  ['/products/mamiz', 'financial-analytics'],
  ['/products/mamiz', 'purchases'],
  ['/products/mamiz', 'inspections'],
  ['/products/mamiz', 'team-and-hours'],
  ['/work', 'use-cases'],
  ['/solutions/custom-software-integration', 'integrations'],
  ['/work', 'documentation'],
])
  assert.ok(pages.get(route).includes(`id="${anchor}"`), `${route}: preserve ${anchor}`)

// The product page tells the data-flow story in its HTML (no JavaScript needed). Its screenshots are
// demo-mode captures with sample data, so only tables and empty screenshot slots are barred.
const productHtml = pages.get('/products/mamiz')
for (const text of [
  'Delivery platform statements',
  'Imported',
  'Entered by your team',
  'One business overview',
  'Franchise invoices and royalties',
  'name="flow-module"',
  'Imported delivery platform statements, royalty rates and manual entries.',
  'Purchases and receipts entered by your team.',
  'Checklist results, notes and photos entered by your team.',
  'Team members and the hours entered for each shift.',
  'All four modules share one organization',
])
  assert.ok(productHtml.includes(text), `Product page: missing "${text}"`)
assert.doesNotMatch(
  productHtml,
  /nothing is saved|Screenshot slot|<table|pos system/i,
  'Product page: no screenshots, tables or unverified sources',
)

// Each module shows its own screenshot, in both themes, and each file is built.
for (const slug of ['financial-analytics', 'purchases', 'inspections', 'team-and-hours'])
  for (const theme of ['dark', 'light']) {
    const src = `/images/product/mamiz-${slug}-${theme}.webp`
    assert.ok(productHtml.includes(`src="${src}"`), `Product page: missing ${src}`)
    await readFile(join('dist', src))
  }

const contact = pages.get('/contact')
if (formsEnabled()) assert.match(contact, /<form[^>]*name="contact"[^>]*data-netlify="true"/)
else assert.doesNotMatch(contact, /data-netlify|name="form-name"/, 'Previews must not submit')
assert.match(contact, /<form[^>]*name="contact"[^>]*method="POST"/)
for (const name of [
  ...(formsEnabled() ? ['form-name'] : []),
  'inquiry',
  'modules',
  'name',
  'email',
  'company',
  'locations',
  'message',
  'phone',
  'sms-consent',
  'sms-consent-at',
  'sms-consent-version',
  'sms-consent-disclosure',
]) {
  assert.ok(contact.includes(`name="${name}"`), `Netlify form detection: missing ${name}`)
}
assert.ok(
  contact.indexOf('<form') < contact.indexOf('<aside'),
  'Form precedes contact alternatives',
)
const notice =
  'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.'
assert.ok(contact.includes(notice), 'Contact must show the exact mobile privacy notice')
assert.ok(
  pages.get('/privacy-policy').includes(notice),
  'Privacy Policy must show the exact mobile privacy notice',
)
const checkbox = contact.match(/<input[^>]*name="sms-consent"[^>]*>/)?.[0] ?? ''
assert.ok(checkbox && !/\schecked(?:=|\s|>)/.test(checkbox), 'SMS consent must start unchecked')
assert.ok(!/\srequired(?:=|\s|>)/.test(checkbox), 'SMS consent must remain optional')
for (const [route, html] of pages) {
  const footer = html.slice(html.indexOf('<footer'))
  assert.ok(
    footer.includes('href="/privacy-policy/"') &&
      footer.includes('href="/terms-and-conditions"') &&
      footer.includes('href="/eula"') &&
      !footer.includes('href="/clover-privacy-policy"'),
    `${route}: footer policy links`,
  )
}
// No development-status wording on marketing pages, and no unlisted modules on the product page.
const status =
  /\b(in development|active development|coming soon|planned|future|not built|roadmap|explore with you|directions|beta|pilot)\b/i
// Product pages may name only the four approved modules and their verified capabilities. These
// were cut or are unconfirmed (docs/franchise-product-phase1.md); "not payroll" is a permitted limit.
const unlisted =
  /workforce|inventory|compliance|scheduling|attendance|labou?r cost|(?<!not )payroll|saas|supplier invoice|customer intelligence|insights and alerts|profitability analytics|intelligent automation/i
for (const [route, html] of pages) {
  if (['/privacy-policy', '/terms-and-conditions', '/eula'].includes(route)) continue
  // Keep markup (alt text, labels, meta) and JSON-LD; drop other scripts and inline styles.
  const copy = html.replace(
    /<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,
    ' ',
  )
  assert.doesNotMatch(copy, status, `${route}: development-status wording`)
  assert.doesNotMatch(
    copy,
    /ownership|you own|own the (software|code|outcome)/i,
    `${route}: ownership statement`,
  )
  if (route.startsWith('/products/'))
    assert.doesNotMatch(copy, unlisted, `${route}: module that is not listed`)
}
// The product is Mamiz everywhere; the old name and URL are gone from every built page.
for (const [route, html] of pages)
  assert.doesNotMatch(
    html,
    /SG2 Franchise Management|products\/franchise-management/i,
    `${route}: old product name or URL`,
  )
assert.match(productHtml, /"@type":"SoftwareApplication","name":"Mamiz"/)
// Colour values live in the token file only.
for (const entry of await readdir('src', { recursive: true })) {
  const file = entry.replaceAll('\\', '/')
  if (!/\.(tsx?|css)$/.test(file) || ['styles/tokens.css', 'styles/theme-light.css'].includes(file))
    continue
  const source = await readFile(join('src', file), 'utf8')
  assert.doesNotMatch(
    source,
    /#[0-9a-f]{3}([0-9a-f]{3})?\b|\b(rgba?|hsla?)\(/i,
    `${file}: use a colour token`,
  )
}
for (const [route, html] of pages) {
  assert.ok(
    /<script>[^<]*data-theme[^<]*<\/script>/.test(html.split('</head>')[0] ?? ''),
    `${route}: theme applied by an inline script in the head`,
  )
  assert.ok(html.includes('class="theme-button'), `${route}: theme button`)
}
console.log(`Site OK: ${routes.length} routes, links, anchors, contact schema and SMS disclosures`)
