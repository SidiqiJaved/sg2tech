/** Who SG2 is: vision, mission, principles and values. One source for every page. */

export const vision = {
  statement: 'A world where complex business challenges are no longer barriers to progress.',
  narrative:
    'We envision a world where organizations of all sizes can benefit from connected software, meaningful data and intelligent systems to operate with greater clarity, efficiency and confidence.',
} as const

export const mission = {
  statement: 'To engineer technology that makes complexity manageable and intelligence accessible.',
  narrative:
    'Our mission is to understand real business challenges and engineer connected technology solutions that simplify operations, improve decisions and create lasting business value.',
  belief: 'Technology should serve the organization, not the organization serve the technology.',
} as const

/** How we begin and carry out work, from the first conversation onward. */
export const approach = [
  {
    title: 'Understand the problem',
    detail: 'What is slow, unclear or unreliable, who it affects and what better would look like.',
  },
  {
    title: 'Map the complexity',
    detail: 'The systems, information and workarounds your organization depends on today.',
  },
  {
    title: 'Design the right solution',
    detail: 'Software, data and intelligence in the combination the problem calls for.',
  },
  {
    title: 'Engineer and evolve',
    detail: 'Built in steps you can see, connected to what you run and ready for what follows.',
  },
] as const

/**
 * Why SG2. `belief` is the principle (homepage). `practice` is what a client
 * experiences because of it (About page), so the two pages never repeat each other.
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
    name: 'Engineering with Purpose',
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
    name: 'Long-Term Thinking',
    belief:
      'Lasting value continues beyond the initial implementation. Meaningful technology relationships should evolve alongside the organizations they serve.',
    practice:
      'We plan for the people who will run, maintain and extend the work after launch, and we stay interested in whether it still serves them.',
    diagram: 'A path that passes the moment of launch and keeps rising.',
  },
] as const

export type PrincipleId = (typeof principles)[number]['id']

/** Written as prose on the About page: each sentence shows what a value asks of us. */
export const values = [
  ['Curiosity', 'makes us ask why before we ask how.'],
  ['Ownership', 'means the problem stays ours until it is solved.'],
  ['Integrity', 'means saying plainly what technology can and cannot do.'],
  ['Engineering excellence', 'shows in the details nobody thought to check.'],
  ['Continuous learning', 'keeps yesterday’s answer from becoming today’s habit.'],
  ['Meaningful impact', 'is judged by what changes for the people doing the work.'],
  ['Accountability', 'means standing behind what we build.'],
] as const

export const people = {
  headline: 'Different perspectives. One purpose.',
  description: [
    'We bring together people across engineering, product, design and business who share a belief that meaningful technology begins with understanding real problems.',
    'Our strength comes from combining different perspectives, challenging assumptions and working together to engineer better solutions.',
  ],
} as const

/** The questions each discipline brings to the same problem. */
export const perspectives = [
  { discipline: 'Engineering', question: 'Will it hold when the business depends on it?' },
  { discipline: 'Product', question: 'Does it solve the problem that matters?' },
  { discipline: 'Design', question: 'Will people understand it and want to use it?' },
  { discipline: 'Business', question: 'What changes for the organization?' },
] as const
