import { integrations } from '@/content/platforms'
import { LogoRow } from './LogoRow'

/** Delivered integrations as a still row of logos. */
export function LogoBand() {
  return <LogoRow items={integrations} label="Integrations delivered by SG2" />
}
