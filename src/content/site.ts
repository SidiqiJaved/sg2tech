/** Company-wide facts and navigation. Only verified facts belong here. */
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
}

/** Primary navigation. Add a section here; new industries belong under Solutions. */
export const primaryNav: NavLink[] = [
  { label: 'Expertise', to: '/expertise' },
  { label: 'Solutions', to: '/solutions', also: ['/services'] },
  { label: 'Industries', to: '/industries' },
  { label: 'Our Approach', to: '/technology' },
  { label: 'About', to: '/about', also: ['/work'] },
]

export const contactLink: NavLink = { label: 'Contact', to: '/contact' }

export const footerGroups: { label: string; links: NavLink[] }[] = [
  {
    label: 'Expertise',
    links: [
      { label: 'Software', to: '/expertise/software' },
      { label: 'Data', to: '/expertise/data' },
      { label: 'Intelligence', to: '/expertise/intelligence' },
    ],
  },
  {
    label: 'Solutions',
    links: [
      { label: 'Franchise Management', to: '/solutions/franchise-management' },
      { label: 'Marketing Intelligence', to: '/solutions/marketing-intelligence' },
      { label: 'Financial Intelligence', to: '/solutions/financial-intelligence' },
      { label: 'Custom Solutions', to: '/services/custom-software-development' },
    ],
  },
  {
    label: 'Company',
    links: [
      { label: 'Industries', to: '/industries' },
      { label: 'Our Approach', to: '/technology' },
      { label: 'About SG2', to: '/about' },
      { label: 'Our People', to: '/about#people' },
      { label: 'How We Deliver', to: '/work' },
      { label: 'Start a Conversation', to: '/contact' },
    ],
  },
]
