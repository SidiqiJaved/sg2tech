import { clients } from '@/content/clients'
import { teamPlatforms } from '@/content/platforms'
import { LogoBand } from './LogoBand'
import { LogoRow } from './LogoRow'

/** Delivered integrations, the platforms the team works in and the businesses that use the software. */
export function PlatformGroups() {
  return (
    <>
      <div className="platform-group rule-tick">
        <h3 id="platforms-delivered" className="t-label text-accent-text">
          Point-of-sale & delivery platforms
        </h3>
        <LogoBand labelledBy="platforms-delivered" />
      </div>
      <div className="platform-group rule-tick mt-8">
        <h3 id="platforms-team" className="t-label text-accent-text">
          Data, analytics & marketing platforms
        </h3>
        <LogoRow items={teamPlatforms} labelledBy="platforms-team" />
      </div>
      <ClientsRow className="mt-8" />
    </>
  )
}

/** "Trusted by": built from one list in content/clients.ts. Renders nothing if the list is empty. */
export function ClientsRow({
  className,
  as: Heading = 'h3',
}: {
  className?: string
  as?: 'h3' | 'p'
}) {
  if (!clients.length) return null
  return (
    <div className={`platform-group rule-tick ${className ?? ''}`}>
      <Heading id="clients-heading" className="t-label text-accent-text">
        Trusted by
      </Heading>
      <LogoRow items={clients} labelledBy="clients-heading" />
    </div>
  )
}
