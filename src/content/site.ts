/** Company-wide facts and navigation. Only verified facts belong here. */
import { offerings } from './offerings'
import { product as productInfo } from './product'

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://sg2tech.com').replace(/\/$/, '')

export const company = {
  name: 'SG2 Technologies',
  legalName: 'SG2 Technologies, LLC',
  tagline: 'Software. Data. Intelligence.',
  positioning: 'Engineering clarity from complexity.',
  /** The primary business areas, for structured data. */
  capabilities: [
    'Custom software development',
    'Enterprise modernization',
    'API development and systems integration',
    'Business intelligence and data analytics',
    'Marketing intelligence and analytics',
    'AI agents and workflow automation',
  ],
  /** Used in search metadata and structured data, not shown on the page. */
  description:
    'SG2 Technologies, LLC is a software engineering company based in Arlington, Virginia, specializing in custom software development, enterprise modernization, data analytics, systems integration and artificial intelligence.',
  connected:
    'A system is only as useful as the connections inside it. We design software, data and intelligence to work as one.',
  year: new Date().getFullYear(),
} as const

export const contact = {
  email: 'hello@sg2tech.com',
  phone: '+1 (202) 468-1590',
  phoneHref: 'tel:+12024681590',
  /** The phone number as structured data expects it. */
  telephone: '+1-202-468-1590',
  emailHref: 'mailto:hello@sg2tech.com',
  linkedinHref: 'https://www.linkedin.com/company/sg2-technologies-llc/',
  location: 'Arlington, Virginia',
  /** City, state and country only. Never add a street address or postal code. */
  address: { locality: 'Arlington', region: 'VA', country: 'US' },
} as const

export interface NavLink {
  label: string
  to: string
  /** A short line under the link, in the footer. */
  note?: string
  /** Other route prefixes that belong to this section, for the active state. */
  also?: string[]
  /** Shown as a menu on wide screens and as an indented list on narrow ones. */
  children?: NavLink[]
  /** On narrow screens the children sit in an accordion instead of an always-open list. */
  collapsible?: boolean
}

const solutionLinks: NavLink[] = offerings.map(({ name, navName, path }) => ({
  label: navName ?? name,
  to: path,
}))
const product: NavLink = {
  label: productInfo.fullName,
  note: productInfo.descriptor,
  to: productInfo.path,
}

/** Sections of the About page. Each `to` must match a section id in AboutPage. */
const companyLinks: NavLink[] = [
  { label: 'About SG2', to: '/about/' },
  { label: 'Who we are', to: '/about/#who' },
  { label: 'What we believe', to: '/about/#believe' },
  { label: 'Why SG2', to: '/about/#why' },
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
