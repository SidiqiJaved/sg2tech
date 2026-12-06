/**
 * The people shown on /about and /about/team. Edit this file only: no page changes are needed.
 *
 * Add approved information only. No stock or generated portraits and no sample entries,
 * because everything here is public. While the list is empty the pages show the
 * "Our People" narrative without any profiles.
 *
 * {
 *   name: 'Full Name',
 *   title: 'Professional title',
 *   group: 'leadership',                 // 'leadership' | 'engineering' | 'product-business'
 *   bio: 'Two or three sentences.',
 *   expertise: ['Area one', 'Area two'],
 *   background: ['Prior role or field'], // optional: the individual's own experience.
 *                                        // Never restate it as SG2 company experience.
 *   photo: '/team/full-name.jpg',        // optional, file in public/team, portrait 4:5
 *   linkedin: 'https://www.linkedin.com/in/…', // optional
 * }
 */
export type TeamGroup = 'leadership' | 'engineering' | 'product-business'

export interface TeamMember {
  name: string
  title: string
  group: TeamGroup
  bio: string
  expertise: string[]
  background?: string[]
  photo?: string
  linkedin?: string
}

export const teamGroups: { id: TeamGroup; label: string }[] = [
  { id: 'leadership', label: 'Founders and leadership' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'product-business', label: 'Product and business' },
]

export const teamMembers: TeamMember[] = []
