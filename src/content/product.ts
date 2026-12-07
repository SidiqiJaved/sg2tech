/**
 * SG2 Franchise Management Solutions: the software platform and its four modules.
 *
 * Only capabilities with a working screen or a recorded check in the product's own documents
 * belong here (see docs/franchise-product-phase1.md). Module names are the product's own, so the
 * words on this site match its screens. Do not add: payout reconciliation, compliance or
 * regulatory wording, supplier invoices, scheduling, attendance, labor cost, "SaaS", pricing,
 * or a claim that one module can be bought or run on its own (owner has not confirmed it).
 */
export const product = {
  name: 'SG2 Franchise Management Solutions',
  path: '/products/franchise-management/',
  line: 'One platform. The capabilities your business needs.',
  audience: 'For franchise organizations, restaurant groups and multi-location businesses.',
} as const

/** Keys of the screenshot originals in product-originals/. Only real screenshots are used. */
export type ShotKey =
  'overview' | 'financial-analytics' | 'purchases' | 'inspections' | 'team-and-hours'

/** Alt text for each real screenshot, used when its original has been supplied. */
export const shotAlt: Record<ShotKey, string> = {
  overview:
    'Business overview for a sample restaurant group with 22 locations. Four panels show recorded sales and orders, recorded purchases, completed inspections, and recorded and approved hours. A list below shows items that need attention.',
  'financial-analytics':
    'Financial overview with filters for location, vendor and date range, and figures for recorded sales, recorded orders and sales per recorded order, each compared with the same dates last year.',
  purchases:
    'Purchases overview with recorded purchases, the number of purchases and purchases without a receipt, then counts awaiting approval, ready to pay, payments recorded and rejected, and totals by category, supplier and location.',
  inspections: 'Inspections screen.',
  'team-and-hours': 'Team and hours screen.',
}

export type ModuleSlug = 'financial-analytics' | 'purchases' | 'inspections' | 'team-and-hours'

export interface ProductModule {
  slug: ModuleSlug
  name: string
  outcome: string
  shot: ShotKey
}

/** Financial Analytics leads: it is the deepest module and answers the franchisor's first question. */
export const modules: ProductModule[] = [
  {
    slug: 'financial-analytics',
    name: 'Financial Analytics',
    outcome: 'See sales, orders and royalties across every location.',
    shot: 'financial-analytics',
  },
  {
    slug: 'purchases',
    name: 'Purchases',
    outcome: 'Know what each location buys, and who approved it.',
    shot: 'purchases',
  },
  {
    slug: 'inspections',
    name: 'Inspections',
    outcome: 'Run checklists at every location and follow up on what needs attention.',
    shot: 'inspections',
  },
  {
    slug: 'team-and-hours',
    name: 'Team & Hours',
    outcome: 'Keep a record of who works where, and the hours they log.',
    shot: 'team-and-hours',
  },
]

export const moduleSlugs = modules.map((m) => m.slug)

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
