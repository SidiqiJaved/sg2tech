import { publicImage } from '@/lib/publicImages'

/**
 * Businesses that use SG2's software, shown under "Trusted by" on the homepage and the product page.
 * Names only, with no quotes, figures or case studies. To remove a client, delete its line.
 *
 * Logos: add public/images/clients/<file>.svg (or .png). Until the file exists the name is shown as text.
 */
const list = [
  { name: 'Halal Munchies', file: 'halal-munchies' },
  { name: 'Kennedy Chicken NYC', file: 'kennedy-chicken' },
  { name: "Smack n' Chick", file: 'smack-n-chick' },
] as const

export const clients = list.map(({ name, file }) => ({ name, logo: publicImage('clients', file) }))
