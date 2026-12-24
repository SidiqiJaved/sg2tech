import { product } from './product'

export interface RouteMeta {
  path: string
  title: string
  description: string
  /** The page's name in breadcrumbs, when it differs from the first part of the title. */
  crumb?: string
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
    description: `SG2 Technologies privacy practices for its website, SMS, Clover integration, ${product.fullName} platform and merchant data, including California privacy rights.`,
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
    title: 'SG2 Technologies | Custom Software, Data Analytics & AI',
    description:
      'SG2 Technologies builds custom software, connects business systems and delivers data analytics and AI automation. Based in Arlington, Virginia.',
    indexable: true,
  },
  {
    path: '/industries',
    crumb: 'Industries',
    shareImage: '/social/industries.png',
    title: 'Industries We Serve | SG2 Technologies',
    description:
      'Explore software, analytics and automation capabilities for healthcare, government, restaurants, marketing and professional services.',
    indexable: true,
  },
  {
    path: '/products/mamiz',
    // TODO(sg2): a dedicated 1200 x 630 share image for the platform, for approval.
    shareImage: '/social/home.png',
    title: product.fullName,
    description: `${product.descriptor} Financial Analytics, Purchases & Expenses, Inspections, and Team & Hours for independent restaurants, cafés, restaurant groups and franchises.`,
    indexable: true,
  },
  {
    path: '/solutions',
    crumb: 'Solutions',
    title: 'Software, Data & AI Services | SG2 Technologies',
    description:
      'Explore custom software development, enterprise modernization, business intelligence, systems integration and AI automation services from SG2 Technologies.',
    indexable: true,
  },
  {
    path: '/solutions/enterprise-modernization',
    crumb: 'Enterprise Modernization',
    shareImage: '/social/modernization.png',
    title: 'Enterprise Application Modernization | SG2 Technologies',
    description:
      'Modernize legacy applications, migrate Tableau reports to Power BI and improve business processes with SG2 Technologies.',
    indexable: true,
  },
  {
    path: '/solutions/marketing-intelligence',
    shareImage: '/social/marketing-intelligence.png',
    title: 'Marketing Intelligence & Analytics | SG2 Technologies',
    description:
      'Compare campaign performance, marketing spend and conversions with Salesforce Marketing Cloud Intelligence, Datorama and Power BI expertise.',
    indexable: true,
  },
  {
    path: '/solutions/custom-software-integration',
    crumb: 'Custom Software & Systems Integration',
    shareImage: '/social/engineering.png',
    title: 'Custom Software & API Development | SG2 Technologies',
    description:
      'SG2 Technologies builds custom business applications and APIs that connect enterprise systems and streamline daily operations.',
    indexable: true,
  },
  {
    path: '/solutions/ai-workflows',
    shareImage: '/social/ai-workflows.png',
    title: 'AI Agents & Workflow Automation | SG2 Technologies',
    description:
      'Build AI assistants and automated workflows that help teams find information, prepare responses and complete routine business tasks with human oversight.',
    indexable: true,
  },
  {
    path: '/about',
    crumb: 'About SG2 Technologies',
    shareImage: '/social/about.png',
    title: 'About SG2 Technologies | Arlington, Virginia',
    description:
      'Meet SG2 Technologies, LLC, an Arlington, Virginia software engineering company specializing in custom applications, data analytics, integration and AI.',
    indexable: true,
  },
  {
    path: '/work',
    crumb: 'Our Work',
    shareImage: '/social/work.png',
    title: 'Software Engineering & Our Work | SG2 Technologies',
    description:
      'Explore the software SG2 Technologies builds and discover our capabilities in systems integration, business intelligence, application development and AI.',
    indexable: true,
  },
  {
    path: '/contact',
    crumb: 'Start a Conversation',
    shareImage: '/social/contact.png',
    title: 'Contact SG2 Technologies | Arlington, Virginia',
    description:
      'Contact SG2 Technologies in Arlington, Virginia to discuss custom software development, business intelligence, enterprise modernization and AI automation.',
    indexable: true,
  },
]

/** Pages are served with a trailing slash. Legal pages keep their established canonical URLs. */
export function canonicalFor(meta: RouteMeta) {
  return meta.canonicalPath ?? (meta.path === '/' ? '/' : `${meta.path}/`)
}

/**
 * Pages whose search metadata is frozen: the Mamiz product page and the legal pages. Site-wide
 * additions to sharing metadata (og:locale, twitter:image:alt) are left off these pages.
 */
export const frozenMetaPaths = [
  '/products/mamiz',
  '/eula',
  '/privacy-policy',
  '/terms-and-conditions',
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
