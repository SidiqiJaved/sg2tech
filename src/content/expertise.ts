/**
 * The three expertise pillars. `groups` are our capabilities, `highlights` the short form used
 * on summary views and `practice` shows the expertise applied. Describe capabilities, never a product that does not exist.
 */
export const pillars = [
  {
    id: 'software',
    name: 'Software',
    tagline: 'Complexity into connected systems.',
    outcome:
      'We design and engineer software that brings disconnected processes, applications and business operations together.',
    problem: 'Processes split across tools that do not talk to each other.',
    from: 'Separate applications',
    to: 'One connected architecture',
    visual:
      'Independent system modules move into place and connect through a shared core, with signals travelling between them.',
    highlights: [
      'Enterprise integrations',
      'CRM and Salesforce',
      'MarTech and SalesTech',
      'Digital modernization',
    ],
    groups: [
      {
        title: 'Engineering and platforms',
        items: [
          'Enterprise software engineering',
          'Custom applications and platforms',
          'Enterprise system integrations',
        ],
      },
      {
        title: 'Revenue technology',
        items: [
          'Marketing technology (MarTech)',
          'Sales technology (SalesTech)',
          'CRM and Salesforce solutions',
        ],
      },
      { title: 'Modernization', items: ['Digital modernization', 'Business process automation'] },
    ],
    platforms: ['Salesforce', 'Clover', 'Uber Eats', 'DoorDash', 'Grubhub'] as string[],
    practice:
      'For multi-location restaurant groups, that means franchise management, invoicing and royalty workflows tied to the systems each location already runs. The same engineering applies wherever work is split across tools.',
    feeds: 'Connected systems give data a reliable source.',
    detailTitle: 'Built around the problem.',
  },
  {
    id: 'data',
    name: 'Data',
    tagline: 'Information into understanding.',
    outcome:
      'We connect, organize and transform fragmented information into meaningful business visibility.',
    problem: 'Answers buried in reports that disagree with each other.',
    from: 'Scattered sources',
    to: 'One structured view',
    visual:
      'Points of information from many sources stream together into ordered layers, where a pattern becomes visible.',
    highlights: [
      'Business intelligence and Power BI',
      'Marketing intelligence',
      'Financial intelligence',
      'Data engineering',
    ],
    groups: [
      {
        title: 'Business intelligence',
        items: [
          'Enterprise business intelligence',
          'Power BI analytics and reporting',
          'Enterprise reporting and visualization',
          'Dashboard modernization and migration',
        ],
      },
      {
        title: 'Marketing intelligence',
        items: [
          'Marketing performance analytics',
          'Campaign measurement and attribution',
          'Salesforce Marketing Cloud Intelligence (formerly Datorama)',
        ],
      },
      {
        title: 'Business analytics',
        items: ['Financial intelligence', 'Operational analytics', 'Customer analytics'],
      },
      { title: 'Foundations', items: ['Data engineering and integration'] },
    ],
    platforms: [
      'Microsoft Power BI',
      'Salesforce Marketing Cloud Intelligence',
      'Clover',
      'Uber Eats',
      'DoorDash',
      'Grubhub',
    ] as string[],
    practice:
      'Consolidating point of sale and delivery platform information shows a restaurant group sales, fees and payouts across locations on the same definitions. Any organization with several sources of truth has the same need.',
    feeds: 'Shared understanding gives intelligence something to act on.',
    detailTitle: 'See the whole business.',
  },
  {
    id: 'intelligence',
    name: 'Intelligence',
    tagline: 'Understanding into action.',
    outcome:
      'We build intelligent capabilities that help organizations move beyond reporting toward informed decisions and more effective operations.',
    problem: 'Reports that describe the past but do not help with the next decision.',
    from: 'Structured information',
    to: 'Informed decisions',
    visual:
      'Structured information passes through processing layers into decision paths, and the result feeds back to improve the next one.',
    highlights: [
      'Artificial intelligence',
      'Intelligent automation',
      'Predictive analytics',
      'Decision support',
    ],
    groups: [
      {
        title: 'Applied AI',
        items: [
          'Artificial intelligence',
          'AI-enabled business applications',
          'Intelligent automation',
          'Workflow optimization',
        ],
      },
      {
        title: 'Foresight and decisions',
        items: [
          'Predictive analytics',
          'Decision-support systems',
          'Customer intelligence',
          'Business performance intelligence',
        ],
      },
    ],
    platforms: [] as string[],
    practice:
      'We design intelligent systems that surface the unusual fee, the missing payout or the location drifting from the rest, and put it in front of the person who can act. Each one is validated against your own data.',
    feeds: 'Actions create new information, and the cycle continues.',
    detailTitle: 'Decide what to do next.',
  },
] as const

export type Pillar = (typeof pillars)[number]
export type PillarId = Pillar['id']
