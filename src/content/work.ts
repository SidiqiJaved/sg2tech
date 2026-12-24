/**
 * Work, in clearly separate categories. Never move a capability description into client work.
 */
export interface CaseStudy {
  /** The client's name, or an approved anonymous description. */
  client: string
  problem: string
  delivered: string
  status: string
}

// TODO(sg2): add only after written client permission. Named or anonymized is still open.
export const caseStudy = null as CaseStudy | null

/** What we build: capability descriptions, not client stories. */
export const useCases = [
  [
    'Systems integration',
    'Connected business systems',
    'We connect order entry, finance and operations so teams can enter an order once and follow it through to invoicing.',
  ],
  [
    'Data & analytics',
    'Business intelligence and reporting',
    'We bring data from multiple sources into dashboards that let managers compare performance by location, team or reporting period.',
  ],
  [
    'Workflow automation',
    'Purchase and expense approvals',
    'We route requests to the right reviewer, keep receipts with each purchase and show staff which approvals are still pending.',
  ],
  [
    'Enterprise modernization',
    'Modern applications and reporting',
    'We update legacy applications and migrate reports in phases, checking each release against the business rules your team depends on.',
  ],
  [
    'Artificial intelligence',
    'AI agents and knowledge assistants',
    'We build assistants that find approved information, cite their sources and prepare responses for your team to review.',
  ],
  [
    'Marketing intelligence',
    'Campaign performance across channels',
    'We bring campaign costs, leads and conversions together so marketing teams can compare channels using the same definitions.',
  ],
] as const
