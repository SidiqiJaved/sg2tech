import { showFounder } from './founder'
import { publicImage } from '@/lib/publicImages'

/**
 * The people shown on /about/#people and in the homepage strip. Edit this file only.
 *
 * Photos: add public/images/team/<photo>.jpg (square, compressed). The photo appears by itself once the
 * file exists; until then the card shows name, title and bio alone. LinkedIn: add `linkedin` with the
 * person's profile URL and an icon link appears on their card.
 */
export interface TeamMember {
  name: string
  title: string
  /** Full biography, About page. */
  bio: string
  /** One line for the homepage strip. */
  line: string
  /** File name without extension in public/images/team. */
  photo: string
  linkedin?: string
}

const founder: TeamMember = {
  name: 'Javed Sidiqi',
  title: 'Founder & CEO',
  bio: 'Javed founded SG2 Technologies to help organizations replace manual work and disconnected systems with software, data and AI that fit how they operate. He works in enterprise product management, on programs in healthcare, life sciences and government spanning legacy modernization, business intelligence, data integration and AI-enabled workflows. He moved into technology in 2020, first in quality engineering, then product management. Before that, he worked as an entrepreneur in supply chain, international trade and technology procurement. He studied finance and marketing.',
  line: '',
  photo: 'javed',
}

const people: TeamMember[] = [
  {
    name: 'Shahghasi Adil',
    title: 'Head of Engineering',
    bio: 'Adil has spent more than 10 years building software, with a focus on artificial intelligence, DevOps, cloud computing and system architecture. At SG2 he leads the engineering of scalable, secure systems. He is most interested in using automation and new technology where it solves a real business problem, not just because it is new.',
    line: 'Leads software engineering at SG2, with more than 10 years of experience in software development, AI, cloud and system architecture.',
    photo: 'adil',
  },
  {
    name: 'Cassandra Helm',
    title: 'Head of Client Relations',
    bio: 'Cassandra leads client relations at SG2. She works with each client to understand their goals, keeps the engagement focused on them, and makes sure the work delivers what was agreed. Her experience spans government and nonprofit organizations, including work in Iraq and Afghanistan. Outside work, she enjoys designing games.',
    line: 'Works with clients from first conversation to delivery, making sure each engagement achieves what it set out to do.',
    photo: 'cassandra',
  },
  {
    name: 'Tiernan Guinane',
    title: 'Frontend Engineer, Client Requirements',
    bio: 'Tiernan works at the point where client needs become software. He gathers and clarifies requirements with clients, designs and builds the frontend, and follows each requirement through to make sure it is met in the finished product.',
    line: 'Turns client requirements into interfaces people can use, and checks that what is built matches what was asked for.',
    photo: 'tiernan',
  },
  {
    name: 'Parvez Mashwani',
    title: 'Quality Assurance Engineer',
    bio: 'Parvez makes sure SG2’s software does what the business needs, not only that it runs. He tests features end to end, validates business logic, and verifies financial calculations, royalty formulas and automated invoicing. He also tests integrations with Clover POS and kiosks, Uber Eats, DoorDash and Grubhub. A background in software engineering, backend development and relational databases lets him review requirements early and catch edge cases before release.',
    line: 'Tests SG2’s software end to end, from business logic and financial calculations to third-party integrations.',
    photo: 'parvez',
  },
]

/** The About page grid. The founder comes first once `showFounder` is switched on. */
export const teamMembers: TeamMember[] = showFounder ? [founder, ...people] : people

/** The homepage strip: the four team members, always. */
export const teamStrip: TeamMember[] = people

export const photoFor = (member: TeamMember) => publicImage('team', member.photo)
