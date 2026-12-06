/**
 * One rule for what counts as production, shared by the Vite build, prerender and validators.
 * It fails closed: anything that is not clearly the production deploy of sg2tech.com is treated
 * as a preview (not indexed, form submission off).
 *
 * CONTEXT and URL are set by Netlify at build time.
 */
export function isProduction(env = process.env) {
  if (env.VITE_NOINDEX === 'true') return false
  if (env.CONTEXT !== 'production') return false
  try {
    return new URL(env.URL).hostname === 'sg2tech.com'
  } catch {
    return false
  }
}

/**
 * Design-review tools (the palette switcher). Never in a Netlify production-context build, even
 * one whose URL is wrong; present in deploy previews, branch deploys and local builds.
 */
export function previewTools(env = process.env) {
  return env.CONTEXT !== 'production'
}

/** Real form submission happens only in production. VITE_FORMS_ENABLED=false switches it off. */
export function formsEnabled(env = process.env) {
  return isProduction(env) && env.VITE_FORMS_ENABLED !== 'false'
}
