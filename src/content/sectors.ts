/**
 * The five industries, shared by the homepage and /industries/. These describe challenges we
 * engineer for. They are not a list of clients, and no entry may claim a certification,
 * clearance, contract or regulatory compliance that has not been verified.
 */
import type { OfferingId } from './offerings'

export interface Sector {
  id: string
  name: string
  challenge: string
  applications: readonly string[]
  related: OfferingId
}

export const sectors: readonly Sector[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    challenge:
      'Clinical, operational and financial information sits in separate systems, and skilled people spend hours moving it between them.',
    applications: [
      'Reporting and data platform modernization',
      'Connected systems and integration',
      'Workflow automation with human review',
    ],
    related: 'modernization',
  },
  {
    id: 'government',
    name: 'Government & Public Services',
    challenge:
      'Long-lived systems and manual processes slow services down, and reporting arrives after the decisions it should inform.',
    applications: [
      'Legacy application modernization',
      'Program and performance reporting',
      'Workflow transformation',
    ],
    related: 'modernization',
  },
  {
    id: 'multi-location',
    name: 'Restaurants & Multi-location',
    challenge:
      'Sales, fees, payments and daily operations are spread across every location and channel.',
    applications: [
      'Point of sale and delivery platform integration',
      'Consistent reporting across locations',
      'Operational workflow software',
    ],
    related: 'custom',
  },
  {
    id: 'marketing-media',
    name: 'Marketing & Media',
    challenge:
      'Campaign results arrive from many channels in different shapes, and effectiveness is hard to demonstrate.',
    applications: [
      'Cross-channel campaign measurement',
      'Marketing data integration',
      'Reporting automation',
    ],
    related: 'marketing',
  },
  {
    id: 'enterprise',
    name: 'Enterprise & Professional Services',
    challenge:
      'Sales, delivery and finance run on different systems, and leaders assemble the picture by hand.',
    applications: [
      'CRM and system integration',
      'Enterprise business intelligence',
      'AI-assisted knowledge retrieval',
    ],
    related: 'ai',
  },
]
