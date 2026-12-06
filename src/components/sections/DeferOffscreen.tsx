import { useEffect, useRef, type ReactNode } from 'react'
import { pageSettled } from '@/components/diagrams/motion'

/**
 * Lets the browser skip sections that are far from view, but only after the page has been laid
 * out in full once. Each section's real height is then remembered, so links to #fragments and
 * the scrollbar stay accurate.
 */
export function DeferOffscreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let timer: number | undefined
    let width = window.innerWidth
    let active = true
    const defer = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => (root.dataset.defer = 'on'), 600)
    }
    // A new width changes every height: lay out in full again before deferring.
    const onResize = () => {
      if (window.innerWidth === width) return
      width = window.innerWidth
      delete root.dataset.defer
      defer()
    }
    void pageSettled().then(() => {
      if (!active) return
      defer()
      window.addEventListener('resize', onResize)
    })
    return () => {
      active = false
      window.clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div ref={ref} className="defer-offscreen">
      {children}
    </div>
  )
}
