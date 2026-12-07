import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { contact, contactLink, primaryNav, type NavLink } from '@/content/site'
import { Logo } from './Logo'
import { ThemeButton } from './ThemeButton'

function useCurrent() {
  const { pathname } = useLocation()
  const trim = (value: string) => value.replace(/\/+$/, '')
  const path = trim(pathname)
  return ({ to, also = [] }: NavLink): 'page' | 'true' | undefined => {
    if (path === trim(to)) return 'page'
    return [trim(to), ...also].some((prefix) => path.startsWith(`${prefix}/`) || path === prefix)
      ? 'true'
      : undefined
  }
}

/** A section link with a disclosure button for its pages. */
function NavGroup({ link }: { link: NavLink }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()
  const current = useCurrent()
  const id = `menu-${link.label.toLowerCase()}`

  useEffect(() => setOpen(false), [key])

  return (
    <div
      className="nav-group"
      data-open={open}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        setOpen(false)
        toggle.current?.focus()
      }}
    >
      <Link to={link.to} aria-current={current(link)}>
        {link.label}
      </Link>
      <button
        ref={toggle}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${link.label} menu`}
        onClick={() => setOpen((value) => !value)}
      >
        <ChevronDown aria-hidden size={16} />
      </button>
      <ul id={id} className="nav-menu">
        {link.children!.map((child) => (
          <li key={child.to}>
            <Link to={child.to} aria-current={current(child)}>
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const { key } = useLocation()
  const current = useCurrent()

  useEffect(() => setOpen(false), [key])

  useEffect(() => {
    if (!open) return
    const background = [document.getElementById('main'), document.querySelector('footer')]
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    background.forEach((el) => el?.setAttribute('inert', ''))
    const desktop = window.matchMedia('(min-width: 58rem)')
    const onResize = () => desktop.matches && setOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        trigger.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      // Keep focus inside the header while the menu covers the page.
      const items = [...(header.current?.querySelectorAll<HTMLElement>('a, button') ?? [])].filter(
        (el) => el.getClientRects().length > 0,
      )
      const first = items[0]
      const last = items.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    desktop.addEventListener('change', onResize)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      background.forEach((el) => el?.removeAttribute('inert'))
      desktop.removeEventListener('change', onResize)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header ref={header} className="site-header on-dark">
      <div className="container-page site-header-bar">
        <Link to="/" className="site-brand" aria-label="SG2 Technologies home">
          <Logo kind="simplified" width={144} height={67} />
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {primaryNav.map((link) =>
            link.children ? (
              <NavGroup key={link.to} link={link} />
            ) : (
              <Link key={link.to} to={link.to} aria-current={current(link)}>
                {link.label}
              </Link>
            ),
          )}
          <Link
            to={contactLink.to}
            className="site-nav-contact"
            aria-current={current(contactLink)}
          >
            {contactLink.label}
          </Link>
        </nav>
        <ThemeButton className="theme-button-bar" />
        <button
          ref={trigger}
          type="button"
          className="site-menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden size={26} /> : <Menu aria-hidden size={26} />}
        </button>
      </div>
      {/* Without JavaScript the menu button cannot work, so show plain links instead. */}
      <noscript>
        <style>{`.site-menu-button{display:none}.nav-toggle{display:none}.nav-group:hover .nav-menu,.nav-group:focus-within .nav-menu{display:block}`}</style>
        <nav className="noscript-nav container-page" aria-label="Site">
          {[...primaryNav, contactLink].map((link) => (
            <a key={link.to} href={link.to} className="footer-link">
              {link.label}
            </a>
          ))}
        </nav>
      </noscript>
      <nav id="mobile-nav" className="site-mobile-nav" aria-label="Mobile" hidden={!open}>
        <div className="container-page pb-10 pt-2">
          <ul>
            {[...primaryNav, contactLink].map((link) => (
              <li key={link.to}>
                <Link to={link.to} aria-current={current(link)} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
                {link.children && (
                  <ul className="site-mobile-sub">
                    {link.children.map((child) => (
                      <li key={child.to}>
                        <Link
                          to={child.to}
                          aria-current={current(child)}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <ThemeButton label className="mt-8" />
          <p className="t-label mt-8 text-accent-lift">Reach us directly</p>
          <p className="mt-1">
            <a className="footer-link" href={contact.emailHref}>
              {contact.email}
            </a>
          </p>
          <p>
            <a className="footer-link" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </p>
        </div>
      </nav>
    </header>
  )
}
