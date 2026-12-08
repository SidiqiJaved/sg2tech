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
        title="What we solve."
        lead="Four areas where we put software, data and intelligence to work."
      />
      <Section>
        <h2 className="sr-only">Solution areas</h2>
        <SolutionList />
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-20">
          <p className="t-body">
            Custom engineering underpins all four. When a solution needs something that does not
            exist yet, we build it.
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
