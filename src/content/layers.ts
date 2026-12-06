/** Conceptual stack behind "Connected by design", from foundation to decision. */
export const layers = [
  {
    name: 'Integration',
    does: 'Reaches the systems you already run and moves information between them.',
    without: 'People copy figures from one tool into another.',
    example: 'A delivery order, its fees and the matching payout arrive from separate systems.',
  },
  {
    name: 'Data',
    does: 'Gives that information one structure, shared definitions and a traceable source.',
    without: 'Every report tells a slightly different story.',
    example: 'They are matched to one location, one sale and one agreed definition of revenue.',
  },
  {
    name: 'Software',
    does: 'Puts it to work inside the processes and applications your teams use.',
    without: 'Insight stays in a report nobody has time to act on.',
    example: 'The finance team sees the difference inside the workflow where it is resolved.',
  },
  {
    name: 'Intelligence',
    does: 'Helps people spot patterns, weigh options and decide what happens next.',
    without: 'Decisions wait until someone notices the problem.',
    example: 'A fee pattern that looks unusual is flagged before it repeats across locations.',
  },
] as const
