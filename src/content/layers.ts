/** Conceptual stack behind "Connected by design". Examples are illustrative and cross-industry. */
export const layers = [
  {
    name: 'Integration',
    does: 'Reaches the systems you already run and moves information between them.',
    without: 'People copy figures from one tool into another.',
    example: 'A customer request arrives by web form and reaches the systems that need it.',
  },
  {
    name: 'Data',
    does: 'Gives that information one structure, shared definitions and a traceable source.',
    without: 'Every report tells a slightly different story.',
    example: 'It is matched to the right account and its history.',
  },
  {
    name: 'Software',
    does: 'Puts it to work inside the processes and applications your teams use.',
    without: 'Insight stays in a report nobody has time to act on.',
    example: 'It is routed to the team that owns it, inside the workflow they use.',
  },
  {
    name: 'Intelligence',
    does: 'Helps people spot patterns, weigh options and decide what happens next.',
    without: 'Decisions wait until someone notices the problem.',
    example: 'An unusual case is flagged for a person to review.',
  },
] as const
