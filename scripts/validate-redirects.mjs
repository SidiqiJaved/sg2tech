// Check netlify.toml against the approved redirect map and the built pages. Run after a build.
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const approved = JSON.parse(await readFile('scripts/redirects.json', 'utf8'))
const config = (await readFile('netlify.toml', 'utf8')).replace(/\r\n/g, '\n')
const rules = config
  .split('[[redirects]]')
  .slice(1)
  .map((block) => ({
    from: block.match(/from = "([^"]+)"/)?.[1],
    to: block.match(/to = "([^"]+)"/)?.[1],
    status: Number(block.match(/status = (\d+)/)?.[1]),
    force: /force = true/.test(block),
  }))
const trim = (path) => path.replace(/(?<=.)\/$/, '')
const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  )

assert.equal(rules.at(-1).from, '/*', 'The 404 fallback must be last')
// Mamiz runs its own website. This site must never capture mamiz.app or any of its subdomains,
// whatever domain aliases are added later.
for (const rule of rules) {
  const host = /^https?:\/\//i.test(rule.from) ? new URL(rule.from).hostname : ''
  assert.ok(
    !/(^|\.)mamiz\.app$/i.test(host),
    `${rule.from}: SG2 must not redirect the independent Mamiz website`,
  )
}
for (const [from, to, status] of approved)
  assert.ok(
    rules.some((r) => r.from === from && r.to === to && r.status === status && r.force),
    `Missing or different redirect: ${from} -> ${to} ${status}`,
  )
assert.equal(rules.length, approved.length + 3, 'Unapproved redirect rule present')

for (const rule of rules.slice(0, -1)) {
  const target = new URL(rule.to, 'https://sg2tech.com')
  assert.ok(target.pathname.endsWith('/'), `${rule.from}: target should use the trailing slash`)
  assert.ok(
    !rules.some((r) => trim(r.from) === trim(target.pathname)),
    `${rule.from}: redirect chain or loop`,
  )
  const html = await readFile(join('dist', target.pathname, 'index.html'), 'utf8')
  if (target.hash)
    assert.ok(html.includes(`id="${target.hash.slice(1)}"`), `${rule.from}: missing ${rule.to}`)
  assert.ok(
    !(await exists(join('dist', rule.from, 'index.html'))),
    `${rule.from}: a page is still built at a redirected URL`,
  )
}

// Sitemap lists only real pages, and every share image exists.
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const urls = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1])
for (const path of urls) {
  assert.ok(!rules.some((r) => trim(r.from) === trim(path)), `Sitemap lists a redirect: ${path}`)
  const html = await readFile(join('dist', path, 'index.html'), 'utf8')
  const image = html.match(/property="og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1]
  assert.ok(image && (await exists(join('dist', image))), `${path}: missing share image ${image}`)
}
console.log(
  `Redirects OK: ${rules.length - 1} rules; sitemap ${urls.length} URLs with share images`,
)
