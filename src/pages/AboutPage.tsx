import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Horizon } from '@/components/diagrams/Horizon'
import { PeopleDirectory } from '@/components/sections/PeopleDirectory'
import { Perspectives } from '@/components/sections/Perspectives'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { mission, people, principles, values, vision } from '@/content/identity'
import { company, contact } from '@/content/site'
import { teamMembers } from '@/content/team'

const chapters = [
  ['who', 'Who we are'],
  ['vision', 'Vision'],
  ['mission', 'Mission'],
  ['why', 'Why SG2'],
  ['people', 'Our people'],
  ['values', 'Our values'],
] as const

const ways = [
  [
    'Bring us a challenge',
    'Something is slow, unclear or unreliable and you want it understood properly.',
    '/contact?inquiry=custom',
  ],
  [
    'See a solution',
    'Walk through how we approach restaurant finance and franchise operations.',
    '/contact?inquiry=demo',
  ],
  [
    'Strengthen what you run',
    'Connect, modernize or extend the systems you already depend on.',
    '/services/custom-software-development#integrations',
  ],
] as const

export function AboutPage() {
  const leaders = teamMembers.filter((member) => member.group === 'leadership')
  return (
    <>
      <section className="about-open on-dark">
        <div className="container-page">
          <p className="t-label text-copper-lift">About SG2</p>
          <h1 className="about-title">
            Technology should serve the organization. <span>Not the other way around.</span>
          </h1>
          <div className="about-open-foot">
            <p className="t-lead">
              SG2 Technologies is a software, data and intelligence engineering company. We help
              organizations whose work has become more complicated than it needs to be, and we build
              what makes it clear.
            </p>
            <nav aria-label="On this page">
              <ul className="about-index">
                {chapters.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="footer-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <Section id="who">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeader eyebrow="Who we are" title="Engineers who begin with the business." />
          <Reveal className="space-y-6">
            <p className="t-lead">
              Organizations accumulate systems, spreadsheets and workarounds, each sensible when it
              arrived. Together they hide what is happening and make every change harder than the
              last.
            </p>
            <p className="t-body">
              We untangle that across industries. In restaurant groups it means seeing sales,
              platform payouts and royalties across many locations. In marketing it means one
              measured view of many channels. In any enterprise it means systems that finally work
              as one.
            </p>
            <div className="rule-tick pt-6">
              <h3 className="t-label text-copper-deep">Our purpose</h3>
              <p className="t-h3 mt-4">{company.purpose}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="vision" tone="ink" labelledBy="vision-title">
        <Reveal>
          <p className="t-label mb-6 text-copper-lift">Our vision</p>
          <h2 id="vision-title" className="statement">
            {vision.statement}
          </h2>
        </Reveal>
        <Horizon />
        <p className="t-lead max-w-3xl">{vision.narrative}</p>
      </Section>

      <Section id="mission" tone="soft" labelledBy="mission-title">
        <Reveal className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <p className="t-label pt-3 text-copper-deep">Our mission</p>
          <div>
            <h2 id="mission-title" className="statement">
              {mission.statement}
            </h2>
            <p className="t-lead mt-8 max-w-3xl">{mission.narrative}</p>
          </div>
        </Reveal>
      </Section>

      <Section id="why">
        <SectionHeader
          eyebrow="Why SG2"
          title="What our principles mean when you work with us."
          className="mb-12"
        />
        <dl>
          {principles.map(({ id, name, practice }) => (
            <Reveal
              key={id}
              className="rule-tick grid gap-3 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
            >
              <dt className="t-h3">{name}</dt>
              <dd className="t-lead">{practice}</dd>
            </Reveal>
          ))}
        </dl>
        <Link to="/work" className="arrow-link mt-4">
          How we deliver software <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </Section>

      <Section id="people" tone="soft" labelledBy="people-title">
        <div className="split-head">
          <div>
            <p className="t-label mb-5 text-copper-deep">Our people</p>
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
        <Perspectives />
        <PeopleDirectory members={leaders} />
        {teamMembers.length > leaders.length && (
          <div className="mt-12">
            <Button to="/about/team" variant="secondary">
              Meet everyone
            </Button>
          </div>
        )}
      </Section>

      <Section id="values" labelledBy="values-title">
        <p className="t-label mb-5 text-copper-deep">Our values</p>
        <h2 id="values-title" className="sr-only">
          Our values
        </h2>
        <Reveal>
          <p className="manifesto">
            {values.map(([value, meaning]) => (
              <span key={value}>
                <strong>{value}</strong> {meaning}{' '}
              </span>
            ))}
          </p>
        </Reveal>
      </Section>

      <Section id="engage" tone="ink" labelledBy="engage-title">
        <SectionHeader
          eyebrow="Work with us"
          title={<span id="engage-title">Start where you are.</span>}
          className="mb-10"
        />
        <ul className="engage-list">
          {ways.map(([title, detail, to]) => (
            <li key={title}>
              <Link to={to}>
                <h3 className="t-h3">{title}</h3>
                <span className="t-body">{detail}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="t-body mt-8">
          Or write to{' '}
          <a className="underline underline-offset-4 hover:text-white" href={contact.emailHref}>
            {contact.email}
          </a>
          .
        </p>
      </Section>
    </>
  )
}
