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
    name: 'We plan for maintenance from day one',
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
  heading: 'Engineering that fits your business.',
  body: 'We agree on the first priority, deliver it in manageable steps and test it with the people who will use it. You can review progress and decide what to build next.',
  points: [
    [
      'We build and run our own software.',
      `We built ${product.markedName} to help restaurant operators track sales, review purchases, manage inspections and monitor staff hours across locations.`,
    ],
    [
      'We connect your business systems.',
      'We build APIs and custom integrations so teams can share information across applications without entering it twice.',
    ],
    [
      'We document how your system works.',
      'Your team gets the requirements, key decisions and release instructions needed to maintain the software.',
    ],
    [
      'We tell you when something is not worth building.',
      'If a requirement will cost more than it returns, we say so.',
    ],
  ],
  closing: 'Start with one process your team wants to improve.',
} as const

/** The About page "Why SG2" opening, before the five principles. */
export const whyAbout = {
  heading: 'What we bring to growing businesses.',
  paragraphs: [
    'Our team has worked on software and data systems inside large organizations, where a change in one application can affect several departments.',
    'We bring that experience to smaller projects too. Before changing a report or connecting two systems, we check who uses the information and which decisions depend on it.',
    'We agree on a manageable first release, test it with your team and document what you need to run it.',
  ],
} as const
