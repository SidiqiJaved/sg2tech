/// <reference types="vite/client" />
/** Paths of the files in public/images/clients and public/images/team, set in vite.config.ts. */
declare const __PUBLIC_IMAGES__: readonly string[]
interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_NOINDEX?: string
  readonly VITE_FORMS_ENABLED?: string
}
