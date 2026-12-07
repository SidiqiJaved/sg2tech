/** Company-wide facts and navigation. Only verified facts belong here. */
import { showFounder } from './founder'
import { offerings } from './offerings'
import { product as productInfo } from './product'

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
  /** On narrow screens the children sit in an accordion instead of an always-open list. */
  collapsible?: boolean
}

const solutionLinks: NavLink[] = offerings.map(({ name, path }) => ({ label: name, to: path }))
const product: NavLink = { label: productInfo.name, to: productInfo.path }

/** Sections of the About page. Each `to` must match a section id in AboutPage. */
const companyLinks: NavLink[] = [
  { label: 'About SG2', to: '/about/' },
  { label: 'Who we are', to: '/about/#who' },
  { label: 'Vision', to: '/about/#vision' },
  { label: 'Mission', to: '/about/#mission' },
  { label: 'Why SG2', to: '/about/#why' },
  // The section is hidden in production until the founder is approved, so its link is too.
  ...(showFounder ? [{ label: 'Leadership', to: '/about/#founder' }] : []),
  { label: 'Our people', to: '/about/#people' },
  { label: 'How we deliver', to: '/about/#delivery' },
]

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
  { label: 'Company', to: '/about/', children: companyLinks, collapsible: true },
]

export const contactLink: NavLink = { label: 'Let’s talk', to: '/contact/' }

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
