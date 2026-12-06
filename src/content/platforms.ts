/**
 * Commercial platforms SG2 has integration experience with. This is experience, not a
 * partnership, certification or endorsement, and the page copy must not suggest one.
 *
 * To add a platform: put its official SVG in src/assets/platforms and add an entry.
 * `height` is the rendered height in pixels, tuned so the wordmarks look optically equal.
 */
import clover from '@/assets/platforms/clover.svg'
import doordash from '@/assets/platforms/doordash.svg'
import grubhub from '@/assets/platforms/grubhub.svg'
import ubereats from '@/assets/platforms/ubereats.svg'

export interface Platform {
  name: string
  logo: string
  /** viewBox width divided by height */
  ratio: number
  height: number
}

export const platforms: Platform[] = [
  { name: 'Uber Eats', logo: ubereats, ratio: 1052 / 170, height: 27 },
  { name: 'DoorDash', logo: doordash, ratio: 154 / 18, height: 20 },
  { name: 'Grubhub', logo: grubhub, ratio: 371 / 78, height: 30 },
  { name: 'Clover', logo: clover, ratio: 164 / 40, height: 38 },
]
