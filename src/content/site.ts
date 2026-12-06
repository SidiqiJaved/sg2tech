/** Company-wide facts and navigation. Only verified facts belong here. */
import { offerings } from './offerings'

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://sg2tech.com').replace(/\/$/, '')

export const company = {
  name: 'SG2 Technologies',
  legalName: 'SG2 Technologies, LLC',
  tagline: 'Software. Data. Intelligence.',
  positioning: 'Engineering clarity from complexity.',
  connected:
    'A system is only as useful as the connections inside it. We design software, data and intelligence to work as one.',
  purpose:
    'We believe thoughtfully engineered technology should help organizations operate with greater clarity, efficiency and intelligence.',
  year: new Date().getFullYear(),
} as const

export const contact = {
  email: 'hello@sg2tech.com',
  phone: '+1 (202) 468-1590',
  phoneHref: 'tel:+12024681590',
  emailHref: 'mailto:hello@sg2tech.com',
} as const

export interface NavLink {
  label: string
  to: string
  /** Other route prefixes that belong to this section, for the active state. */
  also?: string[]
  /** Shown as a menu on wide screens and as an indented list on narrow ones. */
  children?: NavLink[]
}

const solutionLinks: NavLink[] = offerings.map(({ name, path }) => ({ label: name, to: path }))
const product: NavLink = {
  label: 'SG2 Financial Intelligence',
  to: '/products/financial-intelligence/',
}

export const primaryNav: NavLink[] = [
  {
    label: 'Solutions',
    to: '/solutions/',
    also: ['/industries'],
    children: [...solutionLinks, { label: 'Industries', to: '/industries/' }],
  },
  // One product, so the label goes straight to it. Add a menu when there is a second.
  { label: 'Products', to: product.to, also: ['/products'] },
  { label: 'Work', to: '/work/' },
  { label: 'About', to: '/about/' },
]

export const contactLink: NavLink = { label: 'Start a conversation', to: '/contact/' }

export const footerGroups: { label: string; links: NavLink[] }[] = [
  { label: 'Solutions', links: solutionLinks },
  { label: 'Product', links: [product] },
  {
    label: 'Company',
    links: [
      { label: 'Industries', to: '/industries/' },
      { label: 'Work', to: '/work/' },
      { label: 'About', to: '/about/' },
      { label: 'Our people', to: '/about/#people' },
      { label: 'Contact', to: '/contact/' },
    ],
  },
]
