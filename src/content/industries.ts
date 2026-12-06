/**
 * Where our capabilities apply. These describe challenges we engineer for. They are not a
 * list of past clients, and no sector entry may claim a certification, clearance, contract
 * or regulatory compliance that has not been verified.
 */
export interface Industry {
  id: string
  name: string
  challenge: string
  solutions: string[]
  related: { label: string; to: string }
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    challenge:
      'Clinical, operational and financial information sits in separate systems, and skilled people spend hours moving it between them.',
    solutions: [
      'Data modernization',
      'Operational intelligence',
      'Connected systems and integration',
      'Digital transformation',
      'Reporting and visibility',
      'Workflow efficiency',
    ],
    related: { label: 'Data expertise', to: '/expertise/data' },
  },
  {
    id: 'government',
    name: 'Government & Public Services',
    challenge:
      'Long-lived systems and manual processes slow services down, and reporting arrives after the decisions it should inform.',
    solutions: [
      'Digital transformation and modernization',
      'Data modernization',
      'Connected systems',
      'Operational intelligence',
      'Program and performance reporting',
      'Workflow efficiency',
    ],
    related: { label: 'Software expertise', to: '/expertise/software' },
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Hospitality',
    challenge:
      'Sales, platform fees, payouts and daily operations are spread across every location and channel.',
    solutions: [
      'Franchise management',
      'Financial intelligence',
      'Point of sale and delivery platform integration',
      'Multi-location operational visibility',
    ],
    related: { label: 'Franchise solutions', to: '/solutions/franchise-management' },
  },
  {
    id: 'retail',
    name: 'Retail & Commerce',
    challenge:
      'Stores, online channels, inventory and customer information rarely tell the same story.',
    solutions: [
      'Connected commerce systems',
      'Customer analytics',
      'Inventory and operational reporting',
      'Marketing performance measurement',
    ],
    related: { label: 'Marketing intelligence', to: '/solutions/marketing-intelligence' },
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    challenge:
      'Reporting and decisions depend on information held in many platforms, each with its own definitions.',
    solutions: [
      'Data engineering and integration',
      'Enterprise reporting',
      'Workflow automation',
      'Decision-support systems',
    ],
    related: { label: 'Intelligence expertise', to: '/expertise/intelligence' },
  },
  {
    id: 'supply-chain',
    name: 'Supply Chain & Logistics',
    challenge:
      'Orders, shipments, suppliers and costs are tracked in separate tools, so delays and exceptions surface late.',
    solutions: [
      'Enterprise system integration',
      'Operational analytics',
      'Predictive analytics',
      'Business process automation',
    ],
    related: { label: 'Intelligence expertise', to: '/expertise/intelligence' },
  },
  {
    id: 'media',
    name: 'Media & Advertising',
    challenge:
      'Campaign results arrive from many channels in different shapes, and effectiveness is hard to demonstrate.',
    solutions: [
      'Marketing data integration',
      'Cross-channel performance dashboards',
      'Campaign measurement and attribution',
      'Reporting automation',
    ],
    related: { label: 'Marketing intelligence', to: '/solutions/marketing-intelligence' },
  },
  {
    id: 'enterprise',
    name: 'Enterprise & Professional Services',
    challenge:
      'Sales, delivery and finance run on different systems, and leaders assemble the picture by hand.',
    solutions: [
      'CRM and Salesforce solutions',
      'Enterprise business intelligence',
      'Business process automation',
      'Dashboard modernization and migration',
    ],
    related: { label: 'Software expertise', to: '/expertise/software' },
  },
]
