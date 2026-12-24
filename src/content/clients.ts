import { publicImage } from '@/lib/publicImages'

/**
 * Businesses that use SG2's software, shown under "Trusted by" on the homepage and the product page.
 * Names only, with no quotes, figures or case studies. To remove a client, delete its line.
 *
 * Logos: add public/images/clients/<file>.svg (or .png). Until the file exists the name is shown as text.
 * `ratio` is the logo's width divided by its height. `scale` enlarges a stacked logo whose wording
 * would be unreadable at the standard row height, as Power BI does in the platforms row.
 */
const list: readonly { name: string; file: string; ratio?: number; scale?: number }[] = [
  // Owner-supplied logo, Dec 24, 2026 (SVG, 212 x 44).
  { name: 'Halal Munchies', file: 'halal-munchies', ratio: 212 / 44, scale: 1.4 },
  { name: 'Kennedy Chicken NYC', file: 'kennedy-chicken' },
  // Owner-supplied logo, Dec 24, 2026 (transparent PNG, trimmed and resized to 240 x 192 WebP).
  {
    name: 'Phoenix Hot Chicken & Platters',
    file: 'phoenix-hot-chicken-and-platters',
    ratio: 240 / 192,
    scale: 2.5,
  },
]

export const clients = list.map(({ name, file, ratio, scale }) => {
  const logo = publicImage('clients', file)
  return logo ? { name, logo, ratio, scale } : { name }
})
