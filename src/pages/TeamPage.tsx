import { PeopleDirectory } from '@/components/sections/PeopleDirectory'
import { Perspectives } from '@/components/sections/Perspectives'
import { CtaBand, PageIntro } from '@/components/ui/Blocks'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { people } from '@/content/identity'
import { teamMembers } from '@/content/team'

export function TeamPage() {
  return (
    <>
      <PageIntro
        eyebrow="About SG2 / Our People"
        title={people.headline}
        lead={people.description[0]}
      />
      {teamMembers.length > 0 && (
        <Section>
          <h2 className="sr-only">Our team</h2>
          <PeopleDirectory />
        </Section>
      )}
      <Section tone="soft">
        <SectionHeader
          eyebrow="How we work together"
          title="Four questions for every problem."
          lead={people.description[1]}
        />
        <Perspectives />
      </Section>
      <CtaBand />
    </>
  )
}
