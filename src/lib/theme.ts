import { useSyncExternalStore } from 'react'

/** Navy is the default. public/theme.js applies the saved choice before the first paint. */
export type Theme = 'navy' | 'light'

const key = 'sg2-theme'
const listeners = new Set<() => void>()
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'navy')

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  // The browser toolbar follows the header colour.
  const header = document.querySelector('.site-header')
  const meta = document.querySelector('meta[name="theme-color"]')
  if (header) meta?.setAttribute('content', getComputedStyle(header).backgroundColor)
  try {
    localStorage.setItem(key, theme)
  } catch {
    // The choice then lasts for this visit only.
  }
  listeners.forEach((listener) => listener())
}

export function useTheme() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    read,
    (): Theme => 'navy',
  )
}
