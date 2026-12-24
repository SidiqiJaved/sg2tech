import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SolutionList } from '@/components/sections/SolutionList'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'

export function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title="Software, data and automation."
        lead="We modernize applications, connect business systems, measure marketing performance and build AI tools for everyday work."
      />
      <Section>
        <h2 className="sr-only">Solution areas</h2>
        <SolutionList />
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-20">
          <p className="t-body">
            We work with the tools you already use and build custom software where those tools fall
            short.
          </p>
          <Link to="/industries/" className="arrow-link">
            See how we approach each industry <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Section>
      <CtaBand lead="Tell us what is slow, unclear or unreliable. A few sentences is enough." />
    </>
  )
}
