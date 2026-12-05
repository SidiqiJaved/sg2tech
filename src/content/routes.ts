export interface RouteMeta {
  path: string
  title: string
  description: string
  /** Optional canonical path when it differs from the client route. */
  canonicalPath?: string
  /** Included in sitemap.xml */
  indexable: boolean
}

export const routeMeta: RouteMeta[] = [
  {
    path: '/eula',
    title: 'Clover Application EULA | SG2 Technologies',
    description: 'License terms for the SG2 Clover integration and financial-dashboard services.',
    indexable: true, // Legal text approved; pushing and deployment remain separately controlled.
  },
  {
    path: '/privacy-policy',
    canonicalPath: '/privacy-policy/',
    title: 'Privacy Policy | SG2 Technologies',
    description:
      'SG2 Technologies privacy practices for its website, SMS, Clover integration, financial intelligence application and merchant data, including California privacy rights.',
    indexable: true,
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms of Service | SG2 Technologies',
    description:
      'Website and SMS messaging terms for SG2 Technologies, including opt-out and help information.',
    indexable: true,
  },
  {
    path: '/',
    title: 'SG2 Technologies | Software, Data & Intelligence',
    description:
      'SG2 Technologies builds intelligent systems that connect information, simplify operations and enable better decisions.',
    indexable: true,
  },
  {
    path: '/solutions/financial-intelligence',
    title: 'AI-Enabled Financial Intelligence for Restaurants | SG2',
    description:
      'AI-Enabled Financial Intelligence for multi-location restaurants: revenue, platform fees and payouts in one view, with reconciliation and discrepancy review. AI analysis availability is confirmed by implementation scope.',
    indexable: true,
  },
  {
    path: '/solutions/franchise-management',
    title: 'Franchise Management Solutions | SG2 Technologies',
    description:
      'A connected approach to finance, inventory, workforce, operations and predictive intelligence for growing restaurant businesses.',
    indexable: true,
  },
  {
    path: '/services/custom-software-development',
    title: 'Custom Software Development | SG2 Technologies',
    description:
      'Custom web applications, integrations, workflow automation and business intelligence built around how your organization actually works.',
    indexable: true,
  },
  {
    path: '/about',
    title: 'About SG2 | Software Products & Engineering',
    description:
      'SG2 Technologies develops software products and custom business applications around real operational challenges. Our mission: to help businesses operate with greater clarity, confidence, and ease.',
    indexable: true,
  },
  {
    path: '/work',
    title: 'How We Work | SG2 Technologies',
    description:
      'How SG2 Technologies designs, engineers, tests, documents and delivers software, from understanding the business to long-term maintainability.',
    indexable: true,
  },
  {
    path: '/contact',
    title: 'Book a Demo or Discuss a Project | SG2 Technologies',
    description:
      'Request a product demonstration of SG2 Financial Intelligence or Franchise Management, or start a conversation about custom software.',
    indexable: true,
  },
]

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: 'Page not found | SG2 Technologies',
  description: 'The page you were looking for does not exist.',
  indexable: false,
}

export function metaFor(path: string): RouteMeta {
  const clean = path.split('?')[0]?.split('#')[0] ?? '/'
  const normalized = clean.length > 1 ? clean.replace(/\/$/, '') : clean
  return routeMeta.find((r) => r.path === normalized) ?? notFoundMeta
}
