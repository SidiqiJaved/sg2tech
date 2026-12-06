import { cn } from '@/lib/cn'
import { setTheme, useTheme } from '@/lib/theme'

const choices = [
  ['navy', 'Navy'],
  ['light', 'Light'],
] as const

/** Hidden until public/theme.js has run, so it never appears where it cannot work. */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme()
  return (
    <div role="group" aria-label="Colour theme" className={cn('theme-toggle', className)}>
      {choices.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
