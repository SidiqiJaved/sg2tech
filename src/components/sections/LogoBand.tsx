import { integrations } from '@/content/platforms'
import { LogoMarquee } from './LogoMarquee'

/** Delivered integrations as a slow marquee. */
export function LogoBand({ labelledBy }: { labelledBy: string }) {
  return <LogoMarquee items={integrations} labelledBy={labelledBy} />
}
