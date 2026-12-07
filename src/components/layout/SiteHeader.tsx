import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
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

/** Time the menu stays open after the pointer leaves, so crossing the gap does not flicker. */
const CLOSE_DELAY = 150

/**
 * A section link with a disclosure button for its pages.
 * Opens on mouse hover, on keyboard focus and on click or tap of the button. Hover alone is never
 * the only way: the button works with touch, mouse and keyboard.
 */
function NavGroup({ link }: { link: NavLink }) {
  const [open, setOpen] = useState(false)
  // Pinned: opened by a click, tap or key press, so leaving with the pointer does not close it.
  const pinned = useRef(false)
  // Set when focus returns to the button after Escape, so that focus does not reopen the menu.
  const skipFocusOpen = useRef(false)
  const timer = useRef<number | undefined>(undefined)
  const group = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const { key } = useLocation()
  const current = useCurrent()
  const id = `menu-${link.label.toLowerCase()}`

  const show = () => {
    window.clearTimeout(timer.current)
    setOpen(true)
  }
  const hide = () => {
    window.clearTimeout(timer.current)
    pinned.current = false
    setOpen(false)
  }
  const hideSoon = () => {
    window.clearTimeout(timer.current)
    if (!pinned.current) timer.current = window.setTimeout(hide, CLOSE_DELAY)
  }

  useEffect(hide, [key])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  // A press anywhere outside closes the menu.
  useEffect(() => {
    if (!open) return
    const onPress = (event: PointerEvent) => {
      if (!group.current?.contains(event.target as Node)) hide()
    }
    document.addEventListener('pointerdown', onPress)
    return () => document.removeEventListener('pointerdown', onPress)
  }, [open])

  const items = () => [...(menu.current?.querySelectorAll<HTMLElement>('a') ?? [])]

  return (
    <div
      ref={group}
      className="nav-group"
      data-open={open}
      onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && hideSoon()}
      onFocus={(event) => {
        if (skipFocusOpen.current) skipFocusOpen.current = false
        else if (event.target.matches(':focus-visible')) show()
      }}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && hide()}
      onKeyDown={(event) => {
        const links = items()
        const at = links.indexOf(document.activeElement as HTMLElement)
        if (event.key === 'Escape' && open) {
          hide()
          if (document.activeElement !== toggle.current) {
            skipFocusOpen.current = true
            toggle.current?.focus()
          }
        } else if (event.key === 'ArrowDown') {
          event.preventDefault()
          flushSync(show)
          links[at + 1 < links.length ? at + 1 : at < 0 ? 0 : at]?.focus()
        } else if (event.key === 'ArrowUp' && open) {
          event.preventDefault()
          if (at > 0) links[at - 1]?.focus()
          else if (at === 0) toggle.current?.focus()
        } else if (event.key === 'Home' && at >= 0) {
          event.preventDefault()
          links[0]?.focus()
        } else if (event.key === 'End' && at >= 0) {
          event.preventDefault()
          links.at(-1)?.focus()
        }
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
        onClick={() => {
          if (open && pinned.current) hide()
          else {
            pinned.current = true
            show()
          }
        }}
      >
        <ChevronDown aria-hidden size={16} />
      </button>
      <ul ref={menu} id={id} className="nav-menu">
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

/** One entry of the mobile menu: a link, and its pages as a list or an accordion. */
function MobileItem({ link, close }: { link: NavLink; close: () => void }) {
  const [expanded, setExpanded] = useState(false)
  const current = useCurrent()
  const id = `mobile-sub-${link.label.toLowerCase()}`
  const sub = link.children && (
    <ul id={id} className="site-mobile-sub" hidden={link.collapsible && !expanded}>
      {link.children.map((child) => (
        <li key={child.to}>
          <Link to={child.to} aria-current={current(child)} onClick={close}>
            {child.label}
          </Link>
        </li>
      ))}
    </ul>
  )
  return (
    <li>
      {link.collapsible ? (
        <div className="mobile-row">
          <Link to={link.to} aria-current={current(link)} onClick={close}>
            {link.label}
          </Link>
          <button
            type="button"
            className="mobile-expand"
            aria-expanded={expanded}
            aria-controls={id}
            aria-label={`${link.label} pages`}
            onClick={() => setExpanded((value) => !value)}
          >
            <ChevronDown aria-hidden size={20} />
          </button>
        </div>
      ) : (
        <Link to={link.to} aria-current={current(link)} onClick={close}>
          {link.label}
        </Link>
      )}
      {sub}
    </li>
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
              <MobileItem key={link.to} link={link} close={() => setOpen(false)} />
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
