import { screenFor, type ScreenSlug } from '@/content/product'
import { cn } from '@/lib/cn'

/**
 * A product screenshot (a module, or the overview in the hero): the dark capture in the default theme, the light one in the light theme.
 * `eager` is for the picture at the top of the page.
 */
export function ProductScreen({
  slug,
  eager = false,
  className,
}: {
  slug: ScreenSlug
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
