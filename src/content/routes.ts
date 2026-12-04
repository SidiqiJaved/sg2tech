export interface RouteMeta {
  path: string
  title: string
  description: string
  /** Optional canonical path when it differs from the client route. */
  canonicalPath?: string
  /** Included in sitemap.xml */
  indexable: boolean
  shareImage?: string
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
    shareImage: '/social/home.png',
    title: 'SG2 Technologies | Software Products & Engineering',
    description:
      'SG2 builds Financial Intelligence and Franchise Management software for multi-location restaurants and franchises, plus custom business applications that connect data and simplify operations.',
    indexable: true,
  },
  {
    path: '/solutions/financial-intelligence',
    shareImage: '/social/financial-intelligence.png',
    title: 'Financial Intelligence for Restaurants | SG2',
    description:
      'Financial Intelligence for multi-location restaurants: revenue, platform fees and payouts in one view, with reporting, reconciliation workflows and location comparison.',
    indexable: true,
  },
  {
    path: '/solutions/franchise-management',
    shareImage: '/social/franchise-management.png',
    title: 'Franchise Management Software | SG2 Technologies',
    description:
      'One system for franchise inspections, standards, training, invoicing and royalty reporting. Operational oversight for franchisors and multi-unit operators.',
    indexable: true,
  },
  {
    path: '/services/custom-software-development',
    shareImage: '/social/engineering.png',
    title: 'Custom Software Development | SG2 Technologies',
    description:
      'Custom web applications, integrations, workflow automation and business intelligence built around how your organization actually works.',
    indexable: true,
  },
  {
    path: '/about',
    shareImage: '/social/about.png',
    title: 'About SG2 | Software Products & Engineering',
    description:
      'SG2 builds restaurant financial reporting tools and custom software. Learn why we work with growing businesses and how we approach each project.',
    indexable: true,
  },
  {
    path: '/about/team',
    shareImage: '/social/team.png',
    title: 'Meet the Team | SG2 Technologies',
    description: 'Meet the people behind SG2 Technologies. Team profiles are coming soon.',
    indexable: false,
  },
  {
    path: '/work',
    shareImage: '/social/work.png',
    title: 'Our Work | How We Deliver Software | SG2 Technologies',
    description:
      'Explore SG2’s restaurant software development and see how we plan, build and review software. Client outcomes will be shared after verification and approval.',
    indexable: true,
  },
  {
    path: '/contact',
    shareImage: '/social/contact.png',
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
