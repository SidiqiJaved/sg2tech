import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { DraftSlot } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { proof } from '@/content/proof'
import { isProduction } from '@/lib/env'

export function ProofSlot() {
  if (!proof && isProduction) return null
  return (
    <Section id="proof">
      {proof ? (
        <div className="rule-tick pt-6">
          <p className="t-label text-accent-text">{proof.label}</p>
          <p className="t-h3 mt-4 max-w-3xl">{proof.text}</p>
          {proof.link && (
            <Link to={proof.link.to} className="arrow-link mt-3">
              {proof.link.label} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      ) : (
        <>
          <h2 className="sr-only">Reserved proof slot</h2>
          <DraftSlot label="Proof slot: case study teaser or founder line" />
        </>
      )}
    </Section>
  )
}
