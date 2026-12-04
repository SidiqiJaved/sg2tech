/** Company-wide facts and navigation. Only verified facts belong here. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://sg2tech.com').replace(
  /\/$/,
  '',
)

export const company = {
  name: 'SG2 Technologies',
  legalName: 'SG2 Technologies, LLC',
  tagline: 'Software Products & Engineering',
  mission: 'To help businesses understand their numbers and spend less time on manual work.',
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
  description?: string
}
export interface NavGroup {
  label: string
  links: NavLink[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Solutions',
    links: [
      {
        label: 'Financial Intelligence',
        to: '/solutions/financial-intelligence',
        description: 'Restaurant sales, fees, payouts and reporting across every location.',
      },
      {
        label: 'Franchise Management',
        to: '/solutions/franchise-management',
        description: 'Franchise oversight, inspections, invoicing and royalties.',
      },
    ],
  },
  {
    label: 'Engineering',
    links: [
      {
        label: 'Custom Software Development',
        to: '/services/custom-software-development',
        description: 'Applications built around how your business works.',
      },
      {
        label: 'Integrations & Automation',
        to: '/services/custom-software-development#integrations',
        description: 'Connect systems and remove repeat manual work.',
      },
    ],
  },
  {
    label: 'About',
    links: [
      { label: 'About SG2', to: '/about', description: 'Who we are and what we believe.' },
      { label: 'Meet the Team', to: '/about/team', description: 'The people behind SG2.' },
      {
        label: 'Our Work',
        to: '/work',
        description: 'How we design, engineer and deliver software.',
      },
    ],
  },
]

export const homeLink: NavLink = { label: 'Home', to: '/' }

export const topLevelLinks: NavLink[] = [{ label: 'Contact', to: '/contact' }]

export const mobileLinks: NavLink[] = [homeLink, ...navGroups.flatMap((group) => group.links), ...topLevelLinks]

export const demoCta = { label: 'Book a Demo', to: '/contact?inquiry=demo' }

export const footerGroups: NavGroup[] = [
  ...navGroups,
  {
    label: 'Get in touch',
    links: [
      { label: 'Book a Demo', to: '/contact?inquiry=demo' },
      { label: 'Discuss a project', to: '/contact?inquiry=custom' },
    ],
  },
]
