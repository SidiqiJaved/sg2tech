/** Ways SG2 applies its expertise. New industries are added here without layout changes. */
export const featuredSolution = {
  kind: 'Industry solution',
  name: 'Franchise Management Solutions',
  body: 'For growing multi-location restaurant businesses: sales, platform fees, payouts, royalties and day-to-day operations, seen as one business.',
  areas: [
    'Consolidated sales visibility',
    'Revenue and profitability analytics',
    'Delivery platform reporting',
    'Payment and payout reconciliation',
    'Multi-location performance',
    'Royalty management',
    'Operational visibility',
  ],
  to: '/solutions/franchise-management',
  action: 'Explore franchise solutions',
} as const

export const solutions = [
  {
    kind: 'Marketing',
    name: 'Marketing Intelligence',
    body: 'Bring fragmented campaign information into one measured view and understand what your marketing achieves.',
    to: '/solutions/marketing-intelligence',
    action: 'Explore Marketing Intelligence',
  },
  {
    kind: 'Finance',
    name: 'Financial Intelligence',
    body: 'Explain the distance between what was sold and what was paid, location by location.',
    to: '/solutions/financial-intelligence',
    action: 'Explore Financial Intelligence',
  },
  {
    kind: 'Engineering',
    name: 'Custom Technology Solutions',
    body: 'Applications, platforms and automation designed around the way your organization works, in any industry.',
    to: '/services/custom-software-development',
    action: 'Explore custom engineering',
  },
  {
    kind: 'Operations',
    name: 'Operational Intelligence',
    body: 'See what is happening across teams and sites early enough to do something about it.',
    to: '/expertise/intelligence',
    action: 'Explore intelligent systems',
  },
  {
    kind: 'Integration',
    name: 'Connected Business Systems',
    body: 'Link point of sale, delivery, finance and internal tools so information is entered once and trusted everywhere.',
    to: '/services/custom-software-development#integrations',
    action: 'Explore integrations',
  },
] as const
