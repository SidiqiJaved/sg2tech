import { SectionHeader } from '@/components/ui/SectionHeader'
import { whyShort } from '@/content/identity'

/** Homepage "Why SG2": heading and body on the left, four numbered points in a 2x2 grid on the right. */
export function WhyShort() {
  return (
    <>
      <div className="why-short">
        <div>
          <SectionHeader
            eyebrow="Why SG2"
            title={<span id="why-title">{whyShort.heading}</span>}
            lead={whyShort.body}
          />
        </div>
        <ol className="why-short-grid">
          {whyShort.points.map(([title, detail], i) => (
            <li key={title} className="rule-tick">
              <p className="t-label text-accent-text" aria-hidden="true">
                0{i + 1}
              </p>
              <h3 className="t-h3 mt-2">{title}</h3>
              <p className="t-body mt-2">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="t-h3 why-short-close">{whyShort.closing}</p>
    </>
  )
}
