import { useEffect, useRef, useState } from 'react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { demoCta, homeLink, mobileLinks, navGroups, topLevelLinks } from '@/content/site'
import { cn } from '@/lib/cn'
import { Logo } from './Logo'

/** Location with the hash applied after mount, so the first client render matches the prerendered HTML. */
function useNavLocation() {
  const { pathname, search, hash: current } = useLocation()
  const [hash, setHash] = useState('')
  useEffect(() => setHash(current), [current])
  return { pathname, search, hash }
}

/** A nav link is active only when it matches the real route (and hash, when the link has one). */
const trimSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

function isActive(to: string, pathname: string, hash: string) {
  const [path = '', h = ''] = to.split('#')
  if (trimSlash(pathname) !== trimSlash(path)) return false
  if (h) return hash === `#${h}`
  return !hash || !navGroups.some((g) => g.links.some((l) => l.to === `${trimSlash(path)}${hash}`))
}

function DesktopGroup({ group }: { group: (typeof navGroups)[number] }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { pathname, hash } = useNavLocation()
  const groupActive = group.links.some((l) => isActive(l.to, pathname, hash))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const panelId = `nav-${group.label.toLowerCase()}`
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        // Keyboard only: after Tab, close the panel if focus has moved outside this group.
        if (e.key !== 'Tab') return
        setTimeout(() => {
          if (!ref.current?.contains(document.activeElement)) setOpen(false)
        }, 0)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'relative flex items-center gap-1 rounded px-3 py-2 text-[0.95rem] font-medium hover:text-copper-deep',
          'text-ink',
          groupActive &&
            'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-copper',
        )}
      >
        {group.label}
        <ChevronDown
          aria-hidden
          size={15}
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      <div id={panelId} hidden={!open} className="absolute left-0 top-full z-50 w-80 pt-2">
        <ul className="border border-line bg-paper p-2 shadow-[0_18px_40px_-20px_rgba(27,40,41,0.35)]">
          {group.links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                aria-current={isActive(l.to, pathname, hash) ? 'page' : undefined}
                className={cn(
                  'block rounded border-l-2 px-3 py-3 hover:bg-ivory',
                  isActive(l.to, pathname, hash)
                    ? 'border-copper bg-ivory/60'
                    : 'border-transparent',
                )}
              >
                <span
                  className={cn(
                    'block font-medium',
                    isActive(l.to, pathname, hash) ? 'text-copper-deep' : 'text-ink',
                  )}
                >
                  {l.label}
                </span>
                {l.description && <span className="t-caption block">{l.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function MobileTopLink({
  link,
  pathname,
  hash,
}: {
  link: (typeof topLevelLinks)[number]
  pathname: string
  hash: string
}) {
  const active = isActive(link.to, pathname, hash)
  return (
    <Link
      to={link.to}
      aria-current={active ? 'page' : undefined}
      className={cn('block py-3 font-display text-xl tracking-tight', active && 'text-copper-deep')}
    >
      {link.label}
    </Link>
  )
}

/** Top-level link. React Router sets aria-current="page" when it matches exactly. */
function TopLink({ link }: { link: (typeof topLevelLinks)[number] }) {
  return (
    <RouterNavLink
      to={link.to}
      end
      className={({ isActive }) =>
        cn(
          'relative rounded px-3 py-2 text-[0.95rem] font-medium text-ink hover:text-copper-deep',
          isActive &&
            'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-copper',
        )
      }
    >
      {link.label}
    </RouterNavLink>
  )
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, search, hash } = useNavLocation()
  const menuBtn = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => setMobileOpen(false), [pathname, search, hash])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!mobileOpen) return
    const trigger = menuBtn.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const background = [document.getElementById('main'), document.querySelector('footer')]
    background.forEach((el) => el?.setAttribute('inert', ''))
    menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    const controls = () =>
      [
        menuBtn.current,
        ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a') ?? []),
      ].filter((el): el is HTMLElement => !!el)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        trigger?.focus()
      }
      if (event.key === 'Tab') {
        const items = controls()
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => {
      if (desktop.matches) setMobileOpen(false)
    }
    desktop.addEventListener('change', onResize)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      background.forEach((el) => el?.removeAttribute('inert'))
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-paper transition-[border-color] duration-300',
        scrolled || mobileOpen ? 'border-b border-line' : 'border-b border-transparent',
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <TopLink link={homeLink} />
          {navGroups.map((g) => (
            <DesktopGroup key={g.label} group={g} />
          ))}
          {topLevelLinks.map((l) => (
            <TopLink key={l.to} link={l} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={demoCta.to}
            className="hidden rounded-full bg-copper px-5 py-2.5 text-[0.9rem] font-medium text-ink transition-colors hover:bg-ink hover:text-white sm:inline-block"
          >
            {demoCta.label}
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="-mr-2.5 rounded p-2.5 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            {mobileOpen ? <X aria-hidden size={26} /> : <Menu aria-hidden size={26} />}
          </button>
        </div>
      </div>

      <nav
        ref={menuRef}
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-paper lg:hidden"
      >
        <div className="container-page py-6">
          <Link
            to={demoCta.to}
            className="block rounded-full bg-copper px-6 py-3 text-center font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {demoCta.label}
          </Link>
          <ul className="mt-5 divide-y divide-line">
            {mobileLinks.map((link) => (
              <li key={link.to}>
                <MobileTopLink link={link} pathname={pathname} hash={hash} />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
