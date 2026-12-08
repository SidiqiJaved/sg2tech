import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { formsEnabled, isProduction } from './scripts/deploy-env.mjs'

/**
 * Files the owner adds under public/images (client logos, team photos). The site checks this list so a
 * logo or photo appears by itself once its file exists, and nothing broken shows before then.
 * Restart the dev server after adding a file.
 */
function publicImages(dir: string) {
  try {
    const folder = fileURLToPath(new URL(`./public/images/${dir}`, import.meta.url))
    return readdirSync(folder)
      .filter((file) => /\.(svg|png|jpe?g|webp)$/i.test(file))
      .map((file) => `/images/${dir}/${file}`)
  } catch {
    return []
  }
}

export default defineConfig({
  define: {
    __PUBLIC_IMAGES__: JSON.stringify([...publicImages('clients'), ...publicImages('team')]),
    'import.meta.env.VITE_PRODUCTION': JSON.stringify(String(isProduction())),
    'import.meta.env.VITE_FORMS_ENABLED': JSON.stringify(String(formsEnabled())),
  },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
  // Never inline fonts: the production CSP is font-src 'self', which blocks data: URIs.
  build: {
    sourcemap: false,
    assetsInlineLimit: (file: string) => (file.endsWith('.woff2') ? false : undefined),
  },
})
