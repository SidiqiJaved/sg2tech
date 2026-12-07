import { useSyncExternalStore } from 'react'

/**
 * Navy is the default for every first-time visitor, whatever their system settings.
 * The inline script in index.html applies a saved choice before the first paint.
 */
export type Theme = 'navy' | 'light'

const key = 'sg2-theme'
const listeners = new Set<() => void>()
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'navy')

/** The browser toolbar follows the header colour. */
export function syncThemeColor() {
  const header = document.querySelector('.site-header')
  const meta = document.querySelector('meta[name="theme-color"]')
  if (header) meta?.setAttribute('content', getComputedStyle(header).backgroundColor)
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  syncThemeColor()
  try {
    localStorage.setItem(key, theme)
  } catch {
    // Storage can be unavailable. The choice then lasts for this visit only.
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
