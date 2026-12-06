/** Values decided at build time by scripts/deploy-env.mjs (see vite.config.ts). */
export const isProduction = import.meta.env.VITE_PRODUCTION === 'true'
export const formsEnabled = import.meta.env.VITE_FORMS_ENABLED === 'true'
