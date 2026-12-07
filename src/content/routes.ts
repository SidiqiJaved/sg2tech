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
    canonicalPath: '/eula',
    title: 'Clover Application EULA | SG2 Technologies',
    description: 'License terms for the SG2 Clover integration and financial-dashboard services.',
    indexable: true, // Legal text approved; pushing and deployment remain separately controlled.
  },
  {
    path: '/privacy-policy',
    canonicalPath: '/privacy-policy/',
    title: 'Privacy Policy | SG2 Technologies',
    description:
      'SG2 Technologies privacy practices for its website, SMS, Clover integration, SG2 Franchise Management Solutions platform and merchant data, including California privacy rights.',
    indexable: true,
  },
  {
    path: '/terms-and-conditions',
    canonicalPath: '/terms-and-conditions',
    title: 'Terms of Service | SG2 Technologies',
    description:
      'Website and SMS messaging terms for SG2 Technologies, including opt-out and help information.',
    indexable: true,
  },
  {
    path: '/',
    shareImage: '/social/home.png',
    title: 'SG2 Technologies | Engineering Clarity from Complexity',
    description:
      'SG2 Technologies modernizes systems and reporting, connects business tools and builds AI workflows. Makers of SG2 Franchise Management Solutions, a software platform for multi-location businesses.',
    indexable: true,
  },
  {
    path: '/industries',
    shareImage: '/social/industries.png',
    title: 'Industries | SG2 Technologies',
    description:
      'How SG2 applies software, data and intelligence in healthcare, public services, multi-location businesses, marketing and media, and enterprise services.',
    indexable: true,
  },
  {
    path: '/products/franchise-management',
    // TODO(sg2): a dedicated 1200 x 630 share image for the platform, for approval.
    shareImage: '/social/home.png',
    title: 'SG2 Franchise Management Solutions | SG2 Technologies',
    description:
      'A software platform for franchise organizations, restaurant groups and multi-location businesses: financial analytics, purchases, inspections, and team and hours.',
    indexable: true,
  },
  {
    path: '/solutions',
    title: 'Solutions | SG2 Technologies',
    description:
      'Enterprise modernization, marketing intelligence, custom software and integration, and AI and agentic workflows from SG2 Technologies.',
    indexable: true,
  },
  {
    path: '/solutions/enterprise-modernization',
    shareImage: '/social/modernization.png',
    title: 'Enterprise Modernization | SG2 Technologies',
    description:
      'Modernize legacy applications, reporting, data platforms and manual workflows, including Tableau to Power BI migration.',
    indexable: true,
  },
  {
    path: '/solutions/marketing-intelligence',
    shareImage: '/social/marketing-intelligence.png',
    title: 'Marketing Intelligence | SG2 Technologies',
    description:
      'Unified campaign and channel measurement with Salesforce Marketing Cloud Intelligence, Power BI and marketing analytics.',
    indexable: true,
  },
  {
    path: '/solutions/custom-software-integration',
    shareImage: '/social/engineering.png',
    title: 'Custom Software & Integration | SG2 Technologies',
    description:
      'Custom software engineering, enterprise product development, connected business systems and system integrations.',
    indexable: true,
  },
  {
    path: '/solutions/ai-workflows',
    shareImage: '/social/ai-workflows.png',
    title: 'AI & Agentic Workflows | SG2 Technologies',
    description:
      'AI agents, agentic workflows, knowledge retrieval and decision support designed around your processes, with people approving the key steps.',
    indexable: true,
  },
  {
    path: '/about',
    shareImage: '/social/about.png',
    title: 'About SG2 Technologies',
    description:
      'Who SG2 is: our vision, mission, principles, leadership, people and how we deliver.',
    indexable: true,
  },
  {
    path: '/work',
    shareImage: '/social/work.png',
    title: 'Our Work | SG2 Technologies',
    description:
      'Our software, illustrative examples of problems we solve, and how we deliver: discovery, definition, engineering, testing and documentation.',
    indexable: true,
  },
  {
    path: '/contact',
    shareImage: '/social/contact.png',
    title: 'Start a Conversation | SG2 Technologies',
    description:
      'Tell SG2 about the business challenge you are trying to solve, or request a product demonstration.',
    indexable: true,
  },
]

/** Pages are served with a trailing slash. Legal pages keep their established canonical URLs. */
export function canonicalFor(meta: RouteMeta) {
  return meta.canonicalPath ?? (meta.path === '/' ? '/' : `${meta.path}/`)
}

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
