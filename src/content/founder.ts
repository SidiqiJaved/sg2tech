import { isProduction } from '@/lib/env'

/**
 * The founder. `experience` is the individual's professional history and must never be
 * presented as SG2 client work. No employer or client logos.
 */
export interface Founder {
  name: string
  title: string
  bio: string
  /** Approved wording only. */
  experience: string[]
  /** File in public/team, portrait 4:5. */
  photo?: string
}

// TODO(sg2): approved name, title, bio, experience wording and photo.
export const founder = null as Founder | null

/** The Leadership section renders in production only once the founder is approved. */
export const showFounder = !!founder || !isProduction
