import { useEffect, useRef } from 'react'

/* Continuous motion waits until the page has loaded, so it never competes with first paint. */
let settled: Promise<void> | undefined
export function pageSettled() {
  settled ??= new Promise((resolve) => {
    const later = () => window.setTimeout(resolve, 1200)
    if (document.readyState === 'complete') later()
    else window.addEventListener('load', later, { once: true })
  })
  return settled
}

/**
 * Moving content that starts by itself must stop within 5 seconds (WCAG 2.2.2), so each diagram
 * may run for this long in total, counted only while it is live. After that it rests, with its
 * signals frozen in place, and stays at rest.
 */
const RUN_BUDGET_MS = 4500

/**
 * Drives a diagram through `data-state`:
 * waiting (below the fold, unassembled) → live (in view, within its run budget) → paused
 * (out of view or budget spent). Reduced motion renders `static`.
 * Off-screen diagrams do no animation work.
 */
export function useDiagramMotion<T extends HTMLElement>(onChange?: (live: boolean) => void) {
  const ref = useRef<T>(null)
  const notify = useRef(onChange)
  notify.current = onChange

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Narrow screens hide the travelling signals (see diagrams.css), so their timeline rests too.
    const wide = window.matchMedia('(min-width: 64rem)')
    let inView = false
    let ready = false
    let active = true
    let remaining = RUN_BUDGET_MS
    let liveSince = 0
    let budgetTimer: number | undefined

    const stopClock = () => {
      if (!liveSince) return
      remaining -= performance.now() - liveSince
      liveSince = 0
      window.clearTimeout(budgetTimer)
    }

    const apply = () => {
      const state = reduce.matches
        ? 'static'
        : inView
          ? ready && remaining > 0
            ? 'live'
            : 'paused'
          : root.dataset.state === 'waiting' ||
              (!root.dataset.state && root.getBoundingClientRect().top > window.innerHeight * 0.9)
            ? 'waiting'
            : 'paused'
      if (state === 'live') {
        if (!liveSince) {
          liveSince = performance.now()
          budgetTimer = window.setTimeout(() => {
            stopClock()
            remaining = 0
            if (active) apply()
          }, remaining)
        }
      } else stopClock()
      root.dataset.state = state
      root.querySelectorAll('svg').forEach((svg) => {
        if (state === 'live' && wide.matches) svg.unpauseAnimations?.()
        else svg.pauseAnimations?.()
      })
      notify.current?.(state === 'live')
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false
        apply()
      },
      { threshold: 0.2 },
    )
    apply()
    observer.observe(root)
    reduce.addEventListener('change', apply)
    wide.addEventListener('change', apply)
    void pageSettled().then(() => {
      ready = true
      if (active) apply()
    })
    return () => {
      active = false
      stopClock()
      observer.disconnect()
      reduce.removeEventListener('change', apply)
      wide.removeEventListener('change', apply)
    }
  }, [])

  return ref
}
