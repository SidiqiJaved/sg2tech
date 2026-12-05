import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import compactLogo from '@/assets/sg2-simplified-dark.svg'
import { company, contact } from '@/content/site'
import '@/styles/v91.css'

const navLinks = [
  { label: 'Home', section: 'home' },
  { label: 'Technology', section: 'technology' },
  { label: 'Expertise', section: 'expertise' },
  { label: 'Solutions', section: 'products' },
  { label: 'Company', section: 'purpose' },
  { label: 'Contact', section: 'contact' },
] as const

function useActiveSection(onHome: boolean) {
  const [section, setSection] = useState('home')

  useEffect(() => {
    if (!onHome) return

    const sections = [...navLinks].reverse().map(({ section }) => ({
      section,
      element: document.getElementById(section),
    }))
    let frame = 0
    function update() {
      frame = 0
      const threshold = window.innerHeight * 0.42
      const current = sections.find(
        ({ element }) => element && element.getBoundingClientRect().top <= threshold,
      )
      setSection(current?.section ?? 'home')
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [onHome])

  return onHome ? section : 'products'
}

export function MarketingHeader({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(onHome)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1051px)')
    const onResize = () => {
      if (desktop.matches) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setOpen(false)
      trigger.current?.focus()
    }
    desktop.addEventListener('change', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      desktop.removeEventListener('change', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function renderLinks() {
    return navLinks.map(({ label, section }) => (
      <Link
        key={section}
        to={`/#${section}`}
        aria-current={active === section ? (onHome ? 'location' : 'page') : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
      </Link>
    ))
  }

  return (
    <header className="v91-nav">
      <Link
        to="/#home"
        className="v91-nav-brand"
        aria-label="SG2 Technologies home"
        onClick={() => setOpen(false)}
      >
        <img src={compactLogo} alt="" width={144} height={67} />
      </Link>
      <nav className="v91-desktop-nav" aria-label="Primary">
        {renderLinks()}
      </nav>
      <button
        ref={trigger}
        type="button"
        className="v91-menu"
        aria-expanded={open}
        aria-controls="v91-mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
      </button>
      <nav id="v91-mobile-nav" className="v91-mobile-nav" aria-label="Mobile" hidden={!open}>
        {renderLinks()}
      </nav>
    </header>
  )
}

export function MarketingFooter({ onHome }: { onHome: boolean }) {
  return (
    <footer className="v91-footer v91-dark">
      <div className="v91-wrap">
        <div className="v91-footer-row">
          <div>
            <strong>
              {company.name}
              {onHome ? '' : ' / Franchise Management Solutions'}
            </strong>
            {onHome && <p>Software. Data. Intelligence.</p>}
          </div>
          <nav aria-label="Footer">
            {onHome ? (
              navLinks.slice(1).map(({ label, section }) => (
                <Link key={section} to={`/#${section}`}>
                  {label}
                </Link>
              ))
            ) : (
              <Link to="/#home">Corporate homepage</Link>
            )}
          </nav>
        </div>
        <div className="v91-footer-legal">
          <p>
            © {company.year} {company.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <Link to="/privacy-policy/">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms of Service</Link>
            <Link to="/eula">Clover App EULA</Link>
          </nav>
          <address>
            <a href={contact.emailHref}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
          </address>
        </div>
      </div>
    </footer>
  )
}
