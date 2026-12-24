/** How we deliver: in full on /work/, summarised on /about/. */
export const stages = [
  [
    'Understanding the Business',
    'We examine how the work is actually done: the workflows, the people who depend on them, the constraints, the systems already in place and the outcome the business wants. Requirements come from that understanding, not from a feature list.',
  ],
  [
    'Defining the Solution',
    'Business requirements become product priorities, user experiences, technical decisions and a delivery plan. We agree on what “done” means before engineering begins, and on what can wait.',
  ],
  [
    'Engineering & Integration',
    'We build and connect your software in stages. Your team can try each release and give feedback before the next one.',
  ],
  [
    'Testing & Validation',
    'We test the software against your requirements, document issues and review release readiness with your team.',
  ],
] as const

export const documents = [
  ['Business and functional requirements', 'What the software must do, and why.'],
  ['Priorities and delivery plan', 'What matters most, and the order in which it is delivered.'],
  ['User workflows', 'How people move through the software to get their work done.'],
  ['System overview', 'Which applications work together and what each one does.'],
  ['Technical decisions', 'The options considered and the reasons for the choice made.'],
  ['Testing and QA records', 'What was tested, what was found and how it was resolved.'],
  ['Release guidance', 'What your team needs to launch and support a release.'],
  ['Handover and support guidance', 'What the people who run the software need to know.'],
] as const
