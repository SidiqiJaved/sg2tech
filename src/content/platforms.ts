/**
 * Platforms named on the homepage. Naming a platform, or showing its logo, is not a partnership,
 * certification or endorsement, and copy must not suggest one.
 *
 * `integrations` appears under "Point-of-sale & delivery platforms": add only confirmed work. The owner
 * chose the first four in December 2026 and added Square on Dec 24, 2026 (its logo file is the one
 * mamiz.app uses). Do not add another name (for example Toast) without confirmation.
 */
import clover from '@/assets/platforms/clover.svg'
import doordash from '@/assets/platforms/doordash.svg'
import grubhub from '@/assets/platforms/grubhub.svg'
import powerbi from '@/assets/platforms/powerbi.png'
import salesforce from '@/assets/platforms/salesforce.png'
import square from '@/assets/platforms/square.svg'
import tableau from '@/assets/platforms/tableau.png'
import ubereats from '@/assets/platforms/ubereats.svg'

export interface Integration {
  name: string
  logo: string
  /** viewBox width divided by height */
  ratio: number
  /** Makes artwork that reads small at the standard row height larger. */
  scale?: number
}

export const integrations: Integration[] = [
  { name: 'Uber Eats', logo: ubereats, ratio: 1052 / 170 },
  { name: 'DoorDash', logo: doordash, ratio: 154 / 18 },
  { name: 'Grubhub', logo: grubhub, ratio: 371 / 78 },
  { name: 'Clover', logo: clover, ratio: 164 / 40 },
  { name: 'Square', logo: square, ratio: 2000 / 501.43 },
]

/** Logos supplied by the owner. */
export const teamPlatforms: Integration[] = [
  { name: 'Salesforce', logo: salesforce, ratio: 700 / 490 },
  { name: 'Microsoft Power BI', logo: powerbi, ratio: 321 / 375, scale: 1.8 },
  { name: 'Tableau', logo: tableau, ratio: 726 / 187 },
]
