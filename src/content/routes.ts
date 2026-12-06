import { teamMembers } from './team'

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
    title: 'SG2 Technologies | Engineering Clarity from Complexity',
    description:
      'SG2 Technologies modernizes systems and reporting, connects business tools and builds AI workflows. Makers of SG2 Financial Intelligence for multi-location businesses.',
    indexable: true,
  },
  {
    path: '/technology',
    title: 'Our Approach | SG2 Technologies',
    description:
      'The problem comes first and technology follows. See how SG2 connects integration, data, software and intelligence.',
    indexable: true,
  },
  {
    path: '/expertise',
    title: 'Expertise: Software, Data and Intelligence | SG2',
    description:
      'Three connected disciplines: complexity into connected systems, information into understanding, and understanding into action.',
    indexable: true,
  },
  {
    path: '/expertise/software',
    title: 'Software Engineering Expertise | SG2 Technologies',
    description:
      'Software that brings disconnected processes, applications and business operations together.',
    indexable: true,
  },
  {
    path: '/expertise/data',
    title: 'Data and Visibility Expertise | SG2 Technologies',
    description:
      'Connect, organize and transform fragmented information into meaningful business visibility.',
    indexable: true,
  },
  {
    path: '/expertise/intelligence',
    title: 'Intelligent Systems Expertise | SG2 Technologies',
    description:
      'Capabilities that help organizations move beyond reporting toward informed decisions and more effective operations.',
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
    path: '/products/financial-intelligence',
    shareImage: '/social/financial-intelligence.png',
    title: 'SG2 Financial Intelligence | SG2 Technologies',
    description:
      'SG2 Financial Intelligence is a software platform from SG2 for multi-location businesses, built for multi-location restaurant groups.',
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
    title: 'AI & Agentic Workflows | SG2 Technologies',
    description:
      'AI agents, agentic workflows, knowledge retrieval and decision support designed around your processes, with people approving the key steps.',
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
    title: 'Franchise Management Solutions | SG2 Technologies',
    description:
      'Connected solutions for multi-location restaurant businesses: consolidated sales, payout reconciliation, royalties and operational visibility.',
    indexable: true,
  },
  {
    path: '/services/custom-software-development',
    title: 'Custom Software & Integration | SG2 Technologies',
    description: 'Moved to Custom Software and Integration.',
    indexable: false,
  },
  {
    path: '/about',
    shareImage: '/social/about.png',
    title: 'About SG2 Technologies',
    description:
      'Who SG2 is, what we believe, and the vision, mission, principles and people behind our software, data and intelligence engineering.',
    indexable: true,
  },
  {
    path: '/about/team',
    shareImage: '/social/team.png',
    title: 'Our People | SG2 Technologies',
    description:
      'Different perspectives. One purpose. How engineering, product, design and business work together at SG2 Technologies.',
    indexable: teamMembers.length > 0,
  },
  {
    path: '/work',
    shareImage: '/social/work.png',
    title: 'How We Deliver | SG2 Technologies',
    description:
      'How SG2 understands, defines, engineers and validates software around real operational needs, with documentation you can maintain from.',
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
