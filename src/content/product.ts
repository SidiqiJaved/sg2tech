/**
 * Mamiz: SG2's restaurant and franchise management software and its four modules.
 *
 * Only capabilities with a working screen or a recorded check in the product's own documents
 * belong here (see docs/franchise-product-phase1.md). Module names are the product's own, so the
 * words on this site match its screens. Do not add: payout reconciliation, compliance or
 * regulatory wording, supplier invoices, scheduling, attendance, labor cost, "SaaS", pricing,
 * or a claim that one module can be bought or run on its own (owner has not confirmed it).
 * The owner approved the Financial Analytics and Team & Hours lines below in December 2026.
 */
/** The product brand. Change the name, symbol or descriptor here and nowhere else. */
const brand = {
  name: 'Mamiz',
  mark: '™',
  descriptor: 'Restaurant and franchise management software.',
} as const

export const product = {
  name: brand.name,
  /** For a first mention where the logo already says who makes it. */
  markedName: `${brand.name}${brand.mark}`,
  /** For the first mention on a page. Later mentions use `name`. */
  fullName: `${brand.name}${brand.mark} by SG2 Technologies`,
  descriptor: brand.descriptor,
  path: '/products/mamiz/',
  logo: {
    light: '/brand/mamiz/mamiz-logo-B-no-leaf.svg',
    onNavy: '/brand/mamiz/mamiz-logo-B-no-leaf-on-navy.svg',
  },
  line: 'Sales, spending and operations in one place.',
  audience:
    'For independent restaurants, cafés, restaurant groups, franchise operators and franchise brands.',
  /** The supporting line under the descriptor on the product page. */
  summary:
    'Track sales, delivery fees, purchases, inspections and employee hours, from a single café to a growing franchise.',
  /** The public demo, with sample data. The stable root, never a redirected overview address. */
  demoUrl: 'https://demo.mamiz.app/',
  /** The product's own website: pricing, tours and the full restaurant story live there. */
  siteUrl: 'https://mamiz.app/',
} as const

export type ModuleSlug = 'financial-analytics' | 'purchases' | 'inspections' | 'team-and-hours'

export interface ProductModule {
  slug: ModuleSlug
  name: string
  outcome: string
}

/** Financial Analytics leads: it is the deepest module and answers the franchisor's first question. */
export const modules: ProductModule[] = [
  {
    slug: 'financial-analytics',
    name: 'Financial Analytics',
    outcome: 'Compare recorded sales, delivery fees, payouts and royalties across locations.',
  },
  {
    slug: 'purchases',
    name: 'Purchases & Expenses',
    outcome: 'Review spending by supplier, check receipts and route purchases for approval.',
  },
  {
    slug: 'inspections',
    name: 'Inspections',
    outcome: 'Run location checklists, record findings and follow up on open items.',
  },
  {
    slug: 'team-and-hours',
    name: 'Team & Hours',
    outcome: 'Review staff hours by location without chasing separate timesheets.',
  },
]

export const moduleSlugs = modules.map((m) => m.slug)

/**
 * What each screenshot shows, for its alt text. The images are captures of the public demo
 * (demo.mamiz.app, an invented restaurant group with sample data), in public/images/product/ as
 * mamiz-<screen>-<dark|light>.webp. `overview` is the product page hero; each module has its own.
 */
export type ScreenSlug = ModuleSlug | 'overview'

const screens: Record<ScreenSlug, [title: string, shows: string]> = {
  overview: [
    'Business overview',
    'location and date filters, quick actions for approvals, purchases and inspections, and sample recorded sales, orders and purchases',
  ],
  'financial-analytics': [
    'Financial Analytics overview',
    'filters for date range, locations and platforms, and sample recorded sales, completed orders, average order value, platform costs, payouts and royalty receivables',
  ],
  purchases: [
    'Purchases & Expenses overview',
    'filters for location, supplier, approval and receipt status, and sample counts of purchases awaiting approval, outstanding bills and missing receipts',
  ],
  inspections: [
    'Inspections overview',
    'filters for location, checklist and severity, and sample inspection scores, completion rate, critical findings and overdue corrective actions',
  ],
  'team-and-hours': [
    'Team & Hours weekly timesheet',
    'daily hours for each employee and restaurant, and recorded, approved and pending hours for the week',
  ],
}

export function screenFor(slug: ScreenSlug) {
  const [title, shows] = screens[slug]
  return {
    dark: `/images/product/mamiz-${slug}-dark.webp`,
    light: `/images/product/mamiz-${slug}-light.webp`,
    alt: `A ${title} screen from the ${product.name} public demo, with ${shows}. All names and figures are sample data.`,
  }
}

/**
 * The data flow. How each source enters the system is stated as the product documents record it:
 * statements are imported, everything else is entered or set by the team. Not shown, because the
 * documents do not verify them as sources: POS systems, live provider connections.
 */
export const sources: { label: string; how: string; modules: ModuleSlug[] }[] = [
  { label: 'Delivery platform statements', how: 'Imported', modules: ['financial-analytics'] },
  {
    label: 'Royalty rates and manual entries',
    how: 'Set by your team',
    modules: ['financial-analytics'],
  },
  { label: 'Purchases and receipts', how: 'Entered by your team', modules: ['purchases'] },
  {
    label: 'Inspection results, notes and photos',
    how: 'Entered by your team',
    modules: ['inspections'],
  },
  { label: 'Team members and hours', how: 'Entered by your team', modules: ['team-and-hours'] },
]

export const outcomes: { label: string; modules: ModuleSlug[] }[] = [
  {
    label: 'One business overview',
    modules: ['financial-analytics', 'purchases', 'inspections', 'team-and-hours'],
  },
  { label: 'Franchise invoices and royalties', modules: ['financial-analytics'] },
  { label: 'Reports', modules: ['financial-analytics', 'purchases', 'inspections'] },
]

/** One line per module: what goes in and what comes out. */
export const flowLines: Record<ModuleSlug, { in: string; out: string }> = {
  'financial-analytics': {
    in: 'Imported delivery platform statements, royalty rates and manual entries.',
    out: 'Sales and orders by location, location rankings and royalty invoices.',
  },
  purchases: {
    in: 'Purchases and receipts entered by your team.',
    out: 'Spending by supplier, category and location, plus approvals and payment records.',
  },
  inspections: {
    in: 'Checklist results, notes and photos entered by your team.',
    out: 'Follow-ups with due dates and a history of completed inspections.',
  },
  'team-and-hours': {
    in: 'Team members and the hours entered for each shift.',
    out: 'Reviewed hours, shown as recorded and approved hours on the business overview.',
  },
}

export const sharedFoundation =
  'All four modules share one organization, its locations, its people and one sign-in.'

/** Link to the demo request, optionally with modules chosen. */
export function demoLink(chosen: readonly ModuleSlug[] = []) {
  const query = new URLSearchParams({ inquiry: 'demo' })
  if (chosen.length) query.set('modules', chosen.join(','))
  return `/contact/?${query.toString().replace(/%2C/g, ',')}`
}
