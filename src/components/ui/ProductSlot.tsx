import manifest from '@/content/productImages.json'
import type { ShotKey } from '@/content/product'
import { ProductShot } from './ProductShot'

/**
 * A place for one real screenshot. With the original supplied it shows the screenshot. Without
 * one it is a quiet outline in development, so the layout can be reviewed, and nothing at all in
 * a production build. It never draws interface.
 */
export function ProductSlot({ name }: { name: ShotKey }) {
  if ((manifest as Record<string, unknown>)[name]) return <ProductShot name={name} />
  if (!import.meta.env.DEV) return null
  return (
    <div className="product-slot" aria-hidden="true">
      <p>
        Screenshot slot: {name}. Add product-originals/{name}.png and run npm run images. Shown in
        development only.
      </p>
    </div>
  )
}
