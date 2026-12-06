import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'
import { MarketingFooter, MarketingHeader } from './MarketingShell'

/** Restore history positions, while following explicit fragments and new page links. */
function useRouteEffects() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const currentKey = useRef(key)
  const initialized = useRef(false)

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const savePosition = () => positions.current.set(currentKey.current, window.scrollY)
    window.addEventListener('scroll', savePosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', savePosition)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useEffect(() => {
    const initial = !initialized.current
    const changed = currentKey.current !== key
    initialized.current = true
    currentKey.current = key
    if (!initial && !changed) return

    const saved = positions.current.get(key)
    if (!initial && navigationType === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, left: 0, behavior: 'instant' })
      return
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1
      if (!initial) target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: 'instant' })
    } else if (!initial) {
      document.getElementById('main')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key, navigationType])
}

export function Layout() {
  const { pathname } = useLocation()
  usePageMeta(pathname)
  useRouteEffects()
  const route = pathname.replace(/\/+$/, '')
  const v91Page =
    [
      '',
      '/technology',
      '/expertise',
      '/solutions',
      '/solutions/franchise-management',
    ].includes(route) || route.startsWith('/expertise/')

  return (
    <div className="v91-shell">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <MarketingHeader />
      <main
        id="main"
        tabIndex={-1}
        className={`v91-main outline-none${v91Page ? '' : ' v91-legacy-main'}`}
      >
        <Outlet />
      </main>
      <MarketingFooter />
    </div>
  )
}
