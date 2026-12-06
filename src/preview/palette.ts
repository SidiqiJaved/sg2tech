/**
 * Temporary palette switcher for design review: ?palette=current|navy|graphite|light.
 * It is imported only when VITE_PREVIEW_TOOLS is on, so production builds contain none of it
 * (scripts/prerender.mjs checks). Delete this folder once a palette is chosen.
 */
import './palettes.css'

const names = ['current', 'navy', 'graphite', 'light'] as const
type Palette = (typeof names)[number]
const key = 'sg2-palette'
const isPalette = (value: string | null): value is Palette =>
  (names as readonly string[]).includes(value ?? '')

export function startPaletteSwitcher() {
  const requested = new URLSearchParams(location.search).get('palette')
  let stored: string | null = null
  try {
    stored = sessionStorage.getItem(key)
  } catch {
    // Storage can be unavailable; the query parameter still works.
  }

  const bar = document.createElement('div')
  bar.className = key
  bar.setAttribute('role', 'group')
  bar.setAttribute('aria-label', 'Preview palette')

  const apply = (palette: Palette) => {
    document.documentElement.dataset.palette = palette
    for (const button of bar.querySelectorAll('button'))
      button.setAttribute('aria-pressed', String(button.textContent === palette))
    try {
      sessionStorage.setItem(key, palette)
    } catch {
      // See above.
    }
  }

  for (const name of names) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = name
    button.addEventListener('click', () => {
      const url = new URL(location.href)
      url.searchParams.set('palette', name)
      history.replaceState(history.state, '', url)
      apply(name)
    })
    bar.append(button)
  }
  document.body.append(bar)
  apply(isPalette(requested) ? requested : isPalette(stored) ? stored : 'current')
}
