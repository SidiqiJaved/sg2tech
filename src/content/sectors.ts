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
      'We help teams bring operational and financial reporting together and route exceptions to the right reviewer.',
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
      'We modernize legacy applications, connect program data and simplify performance reporting for public service teams.',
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
      'Mamiz helps operators compare sales, delivery fees, purchases and staff hours across locations.',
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
      'We align campaign data across channels so teams can compare spend, leads and conversions.',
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
      'We connect sales, project delivery and finance so leaders can track work from the first inquiry to invoicing.',
    applications: [
      'CRM and system integration',
      'Enterprise business intelligence',
      'AI-assisted knowledge retrieval',
    ],
    related: 'ai',
  },
]
