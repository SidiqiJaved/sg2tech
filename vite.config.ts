import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { formsEnabled, isProduction, previewTools } from './scripts/deploy-env.mjs'

export default defineConfig({
  define: {
    'import.meta.env.VITE_PRODUCTION': JSON.stringify(String(isProduction())),
    'import.meta.env.VITE_FORMS_ENABLED': JSON.stringify(String(formsEnabled())),
    'import.meta.env.VITE_PREVIEW_TOOLS': JSON.stringify(String(previewTools())),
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
