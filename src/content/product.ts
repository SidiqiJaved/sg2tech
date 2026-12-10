/**
 * Mamiz: SG2's franchise management platform and its four modules.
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
  descriptor: 'Franchise management for multi-location restaurants.',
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
  line: 'One platform. The capabilities your business needs.',
  audience: 'For franchise organizations, restaurant groups and multi-location businesses.',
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
    outcome:
      'See sales, delivery-platform fees, payouts and royalties for every location, reconciled in one place.',
  },
  {
    slug: 'purchases',
    name: 'Purchases',
    outcome: 'Know what each location buys, and who approved it.',
  },
  {
    slug: 'inspections',
    name: 'Inspections',
    outcome: 'Run checklists at every location and follow up on what needs attention.',
  },
  {
    slug: 'team-and-hours',
    name: 'Team & Hours',
    outcome: 'See who works at each location and the hours they log, without chasing timesheets.',
  },
]

export const moduleSlugs = modules.map((m) => m.slug)

/**
 * What each module's screenshot shows, for its alt text. The images are captures of the product in
 * demo mode with invented data, in public/images/product/ as mamiz-<slug>-<dark|light>.webp.
 */
const screens: Record<ModuleSlug, [title: string, shows: string]> = {
  'financial-analytics': [
    'Financial overview',
    'filters for location, vendor and date range, and sample figures for recorded sales, recorded orders and sales per order',
  ],
  purchases: [
    'Purchases overview',
    'filters for location and date, and sample figures for recorded purchases by category, supplier and location',
  ],
  inspections: [
    'Inspections overview',
    'sample counts of completed inspections and follow-ups, and lists of recent inspections and findings',
  ],
  'team-and-hours': [
    'Team & Hours overview',
    'sample recorded hours by location and recent time entries',
  ],
}

export function screenFor(slug: ModuleSlug) {
  const [title, shows] = screens[slug]
  return {
    dark: `/images/product/mamiz-${slug}-dark.webp`,
    light: `/images/product/mamiz-${slug}-light.webp`,
    alt: `A sample ${title} screen from ${product.name}, with ${shows}. All figures are sample data.`,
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
    out: 'Sales and orders by location, location rankings and royalty invoices as PDF files.',
  },
  purchases: {
    in: 'Purchases and receipts entered by your team.',
    out: 'Spending by category, supplier and location, approvals, payment records and a CSV export.',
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
