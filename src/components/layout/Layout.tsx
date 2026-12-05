import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'
import { Footer } from './Footer'
import { Header } from './Header'
import { MarketingFooter, MarketingHeader } from './MarketingShell'

/** Keep fragment links and keyboard focus working across client-side navigations. */
function useRouteEffects() {
  const { pathname, hash } = useLocation()
  const previous = useRef({ pathname, hash })
  useEffect(() => {
    const samePage = previous.current.pathname === pathname
    const navigated = !samePage || previous.current.hash !== hash
    previous.current = { pathname, hash }
    const target = hash ? document.getElementById(hash.slice(1)) : null

    if (target) {
      if (navigated) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
      target.scrollIntoView({ behavior: navigated && samePage ? 'auto' : 'instant' })
    } else if (!samePage || !hash) {
      if (navigated) document.getElementById('main')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
}

export function Layout() {
  const { pathname } = useLocation()
  usePageMeta(pathname)
  useRouteEffects()
  const route = pathname.replace(/\/+$/, '')
  const onHome = route === ''
  if (onHome || route === '/solutions/franchise-management') {
    return (
      <div className="v91-shell">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MarketingHeader key={route} onHome={onHome} />
        <main id="main" tabIndex={-1} className="v91-main outline-none">
          <Outlet />
        </main>
        <MarketingFooter onHome={onHome} />
      </div>
    )
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
