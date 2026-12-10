import { Link } from 'react-router-dom'
import { LinkedInIcon } from '@/components/ui/LinkedInIcon'
import { Logo } from './Logo'
import { company, contact, footerGroups } from '@/content/site'

const legal = [
  ['Privacy Policy', '/privacy-policy/'],
  ['Terms of Service', '/terms-and-conditions'],
  ['SMS Terms', '/terms-and-conditions#sms'],
  ['Clover App EULA', '/eula'],
] as const

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:py-20">
        <div className="col-span-2 lg:col-span-1">
          <Logo
            kind="primary"
            alt="SG2 Technologies"
            width={280}
            height={130}
            loading="lazy"
            className="-ml-5 h-auto w-[17.5rem]"
          />
          <p className="mt-2 max-w-xs text-on-dark-soft">{company.positioning}</p>
          <p className="mt-1 text-on-dark-muted">{contact.location}</p>
          <ul className="mt-3">
            <li>
              <a className="footer-link" href={contact.emailHref}>
                {contact.email}
              </a>
            </li>
            <li>
              <a className="footer-link" href={contact.phoneHref}>
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                className="footer-link gap-2"
                href={contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.label} aria-label={group.label}>
            <p className="t-label mb-2 text-accent-lift">{group.label}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link className="footer-link text-[0.9375rem]" to={link.to}>
                    {link.label}
                  </Link>
                  {link.note && <p className="text-sm text-on-dark-muted">{link.note}</p>}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-edge-dark">
        <div className="container-page flex flex-col gap-x-8 py-4 text-sm lg:flex-row lg:items-center lg:justify-between">
          <p className="py-2 text-on-dark-muted">
            © {company.year} {company.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6">
            {legal.map(([label, to]) => (
              <Link key={to} className="footer-link" to={to}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
