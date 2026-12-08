/**
 * Work, in clearly separate categories. Never move a typical scenario into client work.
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

/** Generic business problems, not client stories. */
export const useCases = [
  [
    'Integration',
    'Systems that don’t talk to each other',
    'A multi-site operator re-keys orders from one system into another every day. Connecting them moves the data once, accurately.',
  ],
  [
    'Analytics',
    'Reports assembled by hand',
    'A distributor’s weekly performance pack takes a day to build from three exports. A data pipeline and dashboard produce it from the same sources every time.',
  ],
  [
    'Automation',
    'Approvals and handoffs in email',
    'Purchase and expense approvals chased across inboxes become a workflow application with clear owners and statuses.',
  ],
  [
    'Custom application',
    'A legacy tool nobody can change',
    'An aging internal application the business depends on is rebuilt or extended without losing the rules it encodes.',
  ],
  [
    'AI-enabled application',
    'Questions the data could already answer',
    'A services firm wants plain-language answers from its own operational data. An assistant answers plain-language questions from the firm’s own data and shows where each answer came from.',
  ],
] as const
