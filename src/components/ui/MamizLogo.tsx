import { product } from '@/content/product'
import { cn } from '@/lib/cn'

/**
 * The Mamiz lockup, used as supplied: never redraw, recolour or crop it. Spacing in site.css keeps
 * clear space of a quarter of the symbol height around it.
 * `themed` is for bands that are navy by default and light in the light theme.
 */
export function MamizLogo({ themed = false }: { themed?: boolean }) {
  const image = (src: string, className?: string) => (
    <img src={src} alt={product.fullName} width={740} height={220} className={className} />
  )
  return (
    <span className={cn('mamiz-logo', themed && 'is-themed')}>
      {image(product.logo.light, 'mamiz-logo-light')}
      {themed && image(product.logo.onNavy, 'mamiz-logo-navy')}
    </span>
  )
}
