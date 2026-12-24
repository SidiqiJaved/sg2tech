/**
 * The four layers behind "Connected by design", each with one step of the same customer request.
 * `step` names the stage in the flow drawing; `example` says what happens at that stage.
 */
export const layers = [
  {
    name: 'Integration',
    does: 'Reaches the systems you already run and moves information between them.',
    without: 'People copy figures from one tool into another.',
    step: 'Request arrives',
    example: 'A customer request arrives by web form and reaches the systems that need it.',
  },
  {
    name: 'Data',
    does: 'Gives that information one structure, shared definitions and a traceable source.',
    without: 'Every report tells a slightly different story.',
    step: 'Matched to the account',
    example: 'It is matched to the right account and its history.',
  },
  {
    name: 'Software',
    does: 'Puts it to work inside the processes and applications your teams use.',
    without: 'Staff have to check a separate report to see what needs attention.',
    step: 'Routed to the team',
    example: 'It is routed to the team that owns it, inside the workflow they use.',
  },
  {
    name: 'Intelligence',
    does: 'Helps people spot patterns, weigh options and decide what happens next.',
    without: 'Decisions wait until someone notices the problem.',
    step: 'Unusual case flagged',
    example: 'An unusual case is flagged for a person to review.',
  },
] as const
