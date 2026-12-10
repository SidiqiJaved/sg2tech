import { screenFor, type ModuleSlug } from '@/content/product'
import { cn } from '@/lib/cn'

/**
 * A module's screenshot: the dark capture in the default theme, the light one in the light theme.
 * `eager` is for the picture at the top of the page.
 */
export function ProductScreen({
  slug,
  eager = false,
  className,
}: {
  slug: ModuleSlug
  eager?: boolean
  className?: string
}) {
  const screen = screenFor(slug)
  const image = (src: string, theme: 'dark' | 'light') => (
    <img
      src={src}
      alt={screen.alt}
      width={1600}
      height={1000}
      loading={eager && theme === 'dark' ? 'eager' : 'lazy'}
      className={`product-screen-${theme}`}
    />
  )
  return (
    <figure className={cn('product-screen', className)}>
      {image(screen.dark, 'dark')}
      {image(screen.light, 'light')}
    </figure>
  )
}
