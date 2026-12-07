import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Horizon } from '@/components/diagrams/Horizon'
import { PeopleDirectory } from '@/components/sections/PeopleDirectory'
import { WhySg2 } from '@/components/sections/WhySg2'
import { CtaBand } from '@/components/ui/Blocks'
import { DraftSlot } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { stages } from '@/content/delivery'
import { founder, showFounder } from '@/content/founder'
import { mission, people, vision } from '@/content/identity'
import { company } from '@/content/site'
import { teamMembers } from '@/content/team'

/** The two-column pattern of "Who we are": heading left, text right. */
const split = 'grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'

export function AboutPage() {
  return (
    <>
      <section className="about-open on-dark">
        <div className="container-page">
          <p className="t-label text-accent-lift">About SG2</p>
          <h1 className="about-title">
            Technology should serve the organization. <span>Not the other way around.</span>
          </h1>
          <div className="about-open-foot">
            <p className="t-lead max-w-3xl">
              SG2 Technologies is a technology solutions and software product company. Software.
              Data. Intelligence.
            </p>
          </div>
        </div>
      </section>

      <Section id="who">
        <div className={split}>
          <SectionHeader eyebrow="Who we are" title="Engineers who begin with the business." />
          <div className="space-y-6">
            <p className="t-lead">
              Organizations accumulate systems, spreadsheets and workarounds, each sensible when it
              arrived. Together they hide what is happening and make every change harder than the
              last.
            </p>
            <p className="t-body">
              We help organizations in any industry modernize what has aged, connect what is
              separate and build what is missing. We also make our own software, including SG2
              Franchise Management Solutions.
            </p>
            <div className="rule-tick pt-6">
              <h3 className="t-label text-accent-text">Our purpose</h3>
              <p className="t-h3 mt-4">{company.purpose}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="vision" tone="ink" labelledBy="vision-title">
        <div className={split}>
          <div>
            <p className="t-label mb-6 text-accent-lift">Our vision</p>
            <h2 id="vision-title" className="statement statement-split">
              {vision.statement}
            </h2>
          </div>
          <p className="t-lead">{vision.narrative}</p>
        </div>
        <Horizon />
      </Section>

      <Section id="mission" tone="soft" labelledBy="mission-title">
        <div className={split}>
          <div>
            <p className="t-label mb-6 text-accent-text">Our mission</p>
            <h2 id="mission-title" className="statement statement-split">
              {mission.statement}
            </h2>
          </div>
          <p className="t-lead">{mission.narrative}</p>
        </div>
      </Section>

      <Section id="why">
        <WhySg2 header={<SectionHeader eyebrow="Why SG2" title="A different starting point." />} />
      </Section>

      {showFounder && (
        <Section id="founder" tone="soft">
          <div className={split}>
            <SectionHeader eyebrow="Founder and leadership" title="Who leads SG2." />
            <div>
              {founder ? (
                <div className="grid gap-10 sm:grid-cols-[12rem_1fr] sm:gap-10">
                  {founder.photo && (
                    <img
                      className="person-photo"
                      src={founder.photo}
                      alt={`Portrait of ${founder.name}`}
                      width={640}
                      height={800}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <h3 className="t-h3">{founder.name}</h3>
                    <p className="t-label mt-2 text-accent-text">{founder.title}</p>
                    <p className="t-body mt-4">{founder.bio}</p>
                    <h4 className="t-label mt-8 text-fg-soft">Professional experience</h4>
                    <ul className="t-body mt-2">
                      {founder.experience.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="t-caption mt-3">
                      Individual professional experience, not SG2 client engagements.
                    </p>
                  </div>
                </div>
              ) : (
                <DraftSlot label="Founder: name, title, bio, experience and photo" />
              )}
            </div>
          </div>
        </Section>
      )}

      <Section id="people" labelledBy="people-title">
        <div className={split}>
          <div>
            <p className="t-label mb-5 text-accent-text">Our people</p>
            <h2 id="people-title" className="t-h1">
              {people.headline}
            </h2>
          </div>
          <div className="t-lead space-y-4">
            {people.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <PeopleDirectory />
        {teamMembers.length === 0 && (
          <DraftSlot className="mt-10" label="Team profiles: names, titles, bios and photos" />
        )}
      </Section>

      <Section id="delivery" tone="soft">
        <div className={split}>
          <SectionHeader eyebrow="How we deliver" title="Four stages, in the open." />
          <div>
            <ol className="grid gap-8 sm:grid-cols-2">
              {stages.map(([title], i) => (
                <li key={title} className="rule-tick pt-5">
                  <p className="t-label text-accent-text">0{i + 1}</p>
                  <h3 className="t-h3 mt-2">{title}</h3>
                </li>
              ))}
            </ol>
            <Link to="/work/#how-we-deliver" className="arrow-link mt-6">
              How we deliver, in full <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
