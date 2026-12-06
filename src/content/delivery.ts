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
    'Applications, data pipelines, integrations and custom workflows are built in increments you can see and react to, and connected to the systems your teams already use.',
  ],
  [
    'Testing & Validation',
    'We check that the software does what the business needs, not only that it runs. Functionality is tested, defects are reviewed and fixed, requirements are verified, and findings feed the next iteration.',
  ],
] as const

export const documents = [
  ['Business and functional requirements', 'What the software must do, and why.'],
  ['Priorities and delivery plan', 'What matters most, and the order in which it is delivered.'],
  ['User workflows', 'How people move through the software to get their work done.'],
  ['Architecture and integration documentation', 'How the pieces fit together and exchange data.'],
  ['Technical decisions', 'The options considered and the reasons for the choice made.'],
  ['Testing and QA records', 'What was tested, what was found and how it was resolved.'],
  ['Deployment documentation', 'How the software is released, configured and rolled back.'],
  ['Handover and support guidance', 'What the people who run the software need to know.'],
] as const
