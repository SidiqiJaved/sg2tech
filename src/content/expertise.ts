export const pillars = [
  {
    id: 'software',
    name: 'Software',
    technology: 'Systems that simplify complex processes and fit how your business works.',
    tagline: 'Complexity into connected systems.',
    summary:
      'Engineering systems that simplify complex organizational processes and turn business requirements into practical digital solutions.',
    headline: 'Built around the problem.',
    introduction:
      'We design and engineer software around the way organizations work, connecting systems, simplifying processes and turning complex requirements into practical digital solutions.',
    areas: [
      'Digital Products & Platforms',
      'Enterprise Solutions',
      'Connected Systems',
      'Software Modernization',
      'Operational Solutions',
    ],
  },
  {
    id: 'data',
    name: 'Data',
    technology: 'Fragmented information brought together into a clear view of performance.',
    tagline: 'Information into understanding.',
    summary:
      'Bringing fragmented information together to create meaningful visibility into organizational performance.',
    headline: 'Information into understanding.',
    introduction:
      'We bring together fragmented information, organize it around what matters and turn it into a clearer view of how an organization is performing.',
    areas: [
      'Enterprise Analytics',
      'Business Intelligence',
      'Operational Visibility',
      'Financial Analytics',
      'Marketing Intelligence',
      'Healthcare Analytics',
      'Data Integration and Quality',
    ],
  },
  {
    id: 'intelligence',
    name: 'Intelligence',
    technology: 'Data and AI that support better decisions and automate routine work.',
    tagline: 'Understanding into action.',
    summary:
      'Helping organizations anticipate change, automate complex processes and make better-informed decisions.',
    headline: 'Understanding into action.',
    introduction:
      'We design intelligent solutions that help organizations recognize patterns, anticipate change, simplify decisions and improve how they operate.',
    areas: [
      'Predictive Intelligence',
      'Intelligent Automation',
      'Demand & Performance Forecasting',
      'Decision Support',
      'Anomaly Detection',
      'AI-Enabled Business Solutions',
    ],
  },
] as const

export type PillarId = (typeof pillars)[number]['id']
