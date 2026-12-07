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

/** Keys of the screenshot originals in product-originals/. */
export type ShotKey =
  'overview' | 'financial-analytics' | 'purchases' | 'inspections' | 'team-and-hours'

export interface Shot {
  key: ShotKey
  /** What the screen shows, for people who cannot see it. */
  alt: string
  /** Shown when no original exists yet. */
  missing: string
}

export const shots: Record<ShotKey, Shot> = {
  overview: {
    key: 'overview',
    alt: 'Business overview for a sample restaurant group with 22 locations. Four panels show recorded sales and orders, recorded purchases, completed inspections, and recorded and approved hours. A list below shows items that need attention.',
    missing: 'Business overview screenshot to be supplied',
  },
  'financial-analytics': {
    key: 'financial-analytics',
    alt: 'Financial overview with filters for location, vendor and date range, and figures for recorded sales, recorded orders and sales per recorded order, each compared with the same dates last year.',
    missing: 'Financial Analytics screenshot to be supplied',
  },
  purchases: {
    key: 'purchases',
    alt: 'Purchases overview with recorded purchases, the number of purchases and purchases without a receipt, then counts awaiting approval, ready to pay, payments recorded and rejected, and totals by category, supplier and location.',
    missing: 'Purchases screenshot to be supplied',
  },
  inspections: {
    key: 'inspections',
    alt: 'Inspections screen.',
    missing: 'Inspections screenshot to be supplied',
  },
  'team-and-hours': {
    key: 'team-and-hours',
    alt: 'Team and hours screen.',
    missing: 'Team & Hours screenshot to be supplied',
  },
}

export interface ProductModule {
  slug: 'financial-analytics' | 'purchases' | 'inspections' | 'team-and-hours'
  name: string
  outcome: string
  capabilities: string[]
  /** An honest limit, shown under the list. */
  note: string
  shot: ShotKey
}

/** Financial Analytics leads: it is the deepest module and answers the franchisor's first question. */
export const modules: ProductModule[] = [
  {
    slug: 'financial-analytics',
    name: 'Financial Analytics',
    outcome: 'See sales, orders and royalties across every location.',
    capabilities: [
      'Recorded sales and orders, by location and platform',
      'Comparison with the same dates last year',
      'Location ranking and monthly tables',
      'Royalties at a rate set for each location, as a percentage or a fixed amount',
      'Royalty invoices as PDF files',
    ],
    note: 'Figures are recorded sales, not profit.',
    shot: 'financial-analytics',
  },
  {
    slug: 'purchases',
    name: 'Purchases',
    outcome: 'Know what each location buys, and who approved it.',
    capabilities: [
      'Purchases with supplier, category, amount and receipt',
      'Spending by category, supplier and location',
      'Approval rules by amount and location, with a reason when a purchase is rejected',
      'Payment records against approved purchases',
      'CSV export',
    ],
    note: 'Payments are recorded, not made. No money moves through the platform.',
    shot: 'purchases',
  },
  {
    slug: 'inspections',
    name: 'Inspections',
    outcome: 'Run checklists at every location and follow up on what needs attention.',
    capabilities: [
      'Versioned checklists',
      'Pass, Needs attention or Not applicable for each item, with notes and photos',
      'Follow-ups with due dates and overdue status',
      'History, with each completed inspection keeping the checklist it used',
    ],
    note: 'Results are internal records, not official inspections.',
    shot: 'inspections',
  },
  {
    slug: 'team-and-hours',
    name: 'Team & Hours',
    outcome: 'Keep a record of who works where, and the hours they log.',
    capabilities: [
      'Team members by location and position',
      'Hours entered for each shift',
      'Review: approve, return for correction or void',
      'Recorded and approved hours on the business overview',
    ],
    note: 'Hours are recorded, not paid. This is not payroll.',
    shot: 'team-and-hours',
  },
]

export type ModuleSlug = ProductModule['slug']
export const moduleSlugs = modules.map((m) => m.slug) as ModuleSlug[]

export const platformPoints = [
  'One business overview with each module’s key figures and what needs attention',
  'Filters by location and date range',
  'People see the locations they are assigned',
]

/** Link to the demo request, optionally with modules chosen. */
export function demoLink(chosen: readonly ModuleSlug[] = []) {
  const query = new URLSearchParams({ inquiry: 'demo' })
  if (chosen.length) query.set('modules', chosen.join(','))
  return `/contact/?${query.toString().replace(/%2C/g, ',')}`
}
