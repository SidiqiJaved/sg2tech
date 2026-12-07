import { useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/cn'
import { setTheme, syncThemeColor, useTheme } from '@/lib/theme'

/**
 * One button that switches between the navy and light themes. Its name states the action.
 * Both icons are in the markup and CSS shows the one for the switch the button would make, so the
 * icon is right from the first paint. Hidden until the inline script in index.html has run.
 */
export function ThemeButton({ className, label = false }: { className?: string; label?: boolean }) {
  const theme = useTheme()
  const next = theme === 'navy' ? 'light' : 'navy'
  const text = `Switch to ${next} theme`

  useEffect(syncThemeColor, [])

  return (
    <button
      type="button"
      className={cn('theme-button', label && 'theme-button-labelled', className)}
      aria-label={label ? undefined : text}
      onClick={() => setTheme(next)}
    >
      <Sun aria-hidden size={20} className="theme-icon-sun" />
      <Moon aria-hidden size={20} className="theme-icon-moon" />
      {label && <span>{text}</span>}
    </button>
  )
}
