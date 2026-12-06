import { useEffect, useRef, useSyncExternalStore } from 'react'

/* One site-wide pause switch (WCAG 2.2.2), remembered per visitor. */
const KEY = 'sg2-motion'
const listeners = new Set<() => void>()
let paused: boolean | undefined

function read() {
  if (paused === undefined) {
    try {
      paused = window.localStorage.getItem(KEY) === 'off'
    } catch {
      paused = false
    }
    if (paused) document.documentElement.dataset.motion = 'off'
  }
  return paused
}

export function setMotionPaused(next: boolean) {
  paused = next
  if (next) document.documentElement.dataset.motion = 'off'
  else delete document.documentElement.dataset.motion
  try {
    window.localStorage.setItem(KEY, next ? 'off' : 'on')
  } catch {
    /* storage unavailable: the choice lasts for this visit */
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, read, () => false)
}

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
 * Drives a diagram through `data-state`:
 * waiting (below the fold, unassembled) → live (in view) → paused (out of view or switched off).
 * Reduced motion renders `static`. Off-screen diagrams do no animation work.
 */
export function useDiagramMotion<T extends HTMLElement>(onChange?: (live: boolean) => void) {
  const ref = useRef<T>(null)
  const userPaused = useMotionPaused()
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

    const apply = () => {
      const state = reduce.matches
        ? 'static'
        : userPaused
          ? 'paused'
          : inView
            ? ready
              ? 'live'
              : 'paused'
            : root.dataset.state === 'waiting' ||
                (!root.dataset.state && root.getBoundingClientRect().top > window.innerHeight * 0.9)
              ? 'waiting'
              : 'paused'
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
      observer.disconnect()
      reduce.removeEventListener('change', apply)
      wide.removeEventListener('change', apply)
    }
  }, [userPaused])

  return ref
}
