/** Who SG2 is: what we believe and the five principles. One source for every page. */

import { product } from './product'

/**
 * The five principles, shown on the About page. `practice` is what a client experiences because of
 * each one. `belief` is the principle's statement and is not shown.
 */
export const principles = [
  {
    id: 'business',
    name: 'Business First',
    belief:
      'We begin with the business problem, understand its complexity and engineer the appropriate solution. Technology follows the problem, not the other way around.',
    practice:
      'Our first questions are about your operation: where time goes, what people do not trust and which decisions wait. Tools come into the conversation later.',
    diagram: 'One problem is examined first. Only then is a technology chosen and connected to it.',
  },
  {
    id: 'connected',
    name: 'Connected Thinking',
    belief:
      'Software, data and intelligence are interconnected capabilities. We consider how systems, information and business processes work together instead of solving problems in isolation.',
    practice:
      'Before changing one system we trace what feeds it, what depends on it and who works around it. A fix in one place should not create work in another.',
    diagram: 'Software, data and intelligence form one connected triangle.',
  },
  {
    id: 'purpose',
    name: 'Every feature earns its place',
    belief:
      'Every system, integration and capability should contribute to a meaningful business outcome: a problem solved, complexity removed, value you can measure.',
    practice:
      'Each piece of work is tied to a result you can recognize. If a feature does not serve one, we say so and question whether to build it.',
    diagram: 'Every piece of work leads to the same business outcome.',
  },
  {
    id: 'evolve',
    name: 'Built to Evolve',
    belief:
      'We engineer solutions that adapt as organizations grow, requirements change and new opportunities appear.',
    practice:
      'Clear boundaries between parts, documented decisions and shared definitions let you add a location, a channel or a capability without starting over.',
    diagram: 'A connected structure with room for new modules to attach.',
  },
  {
    id: 'long-term',
    name: 'We plan for whoever runs it next',
    belief:
      'Lasting value continues beyond the initial implementation. Meaningful technology relationships should evolve alongside the organizations they serve.',
    practice:
      'We plan for the people who will run, maintain and extend the work after launch, and we stay interested in whether it still serves them.',
    diagram: 'A path that passes the moment of launch and keeps rising.',
  },
] as const

export type PrincipleId = (typeof principles)[number]['id']

/** The About page's single belief statement. */
export const believe = {
  statement: 'Every organization should be able to see how it is really running, and act on it.',
  body: 'We build the software, data and AI that make that possible, starting with the problem in front of us.',
} as const

/** The "Why SG2" short version on the homepage. */
export const whyShort = {
  heading: 'Enterprise expertise. Without enterprise barriers.',
  body: 'Large organizations can afford sophisticated technology and deep expertise. Most growing businesses cannot. We do not think the size of an organization should decide the quality of its technology. SG2 brings the engineering discipline of large, complex organizations to growing businesses, at a scale and pace that fits them.',
  points: [
    [
      'We build and run our own software.',
      `${product.fullName} is live with multi-location businesses, so we engineer for the long run, not for handover day.`,
    ],
    ['Integrations already in place.', 'Uber Eats, DoorDash, Grubhub and Clover (POS and kiosks).'],
    [
      'Everything is documented.',
      'Requirements, decisions, tests and deployment, so your team can maintain what we build.',
    ],
    [
      'We tell you when something is not worth building.',
      'If a requirement will cost more than it returns, we say so.',
    ],
  ],
  closing: 'The ambition is yours. The technology should never hold it back.',
} as const

/** The About page "Why SG2" opening, before the five principles. */
export const whyAbout = {
  heading: 'Enterprise expertise. Without enterprise barriers.',
  paragraphs: [
    'Our team has spent years building technology inside large, complex organizations, where connected systems, trusted data and well-engineered software are simply how work gets done. We have seen what that makes possible: faster decisions, fewer manual hours, and problems caught before they grow.',
    'Most growing businesses never get that. The firms that deliver it are built for large enterprises, with the budgets, timelines and overhead to match. So growing companies, restaurant groups and franchise organizations end up running on spreadsheets and disconnected tools. Not because their problems are simpler, but because the right help was built for someone else.',
    'SG2 exists to close that gap. We bring the same engineering discipline, data practices and thoughtful use of AI to organizations that are still growing, shaped to their size, their pace and the results they need.',
  ],
} as const
