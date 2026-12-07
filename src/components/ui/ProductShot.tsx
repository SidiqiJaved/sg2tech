import { useEffect, useRef, useState, type MouseEvent } from 'react'
import manifest from '@/content/productImages.json'
import { shots, type ShotKey } from '@/content/product'
import { cn } from '@/lib/cn'
import { Placeholder } from './Placeholder'

type Entry = { width: number; height: number; widths: number[]; hash: string }
const images = manifest as Record<string, Entry>
const dir = '/product'

/**
 * A real product screenshot at several sizes (AVIF, WebP, PNG), with its intrinsic size so the
 * layout never shifts, and lazy loading. "View full size" loads the full-resolution original in a
 * dialog only when asked; without JavaScript it opens the file in a new tab.
 * With no original supplied yet it shows a placeholder, which fails a production build.
 */
export function ProductShot({
  name,
  sizes = '(min-width: 1100px) 1100px, 100vw',
  priority = false,
  className,
}: {
  name: ShotKey
  sizes?: string
  priority?: boolean
  className?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  // The full-resolution original is only requested once the visitor asks to zoom.
  const [zoom, setZoom] = useState(false)
  useEffect(() => {
    if (zoom && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [zoom])
  const { alt, missing } = shots[name]
  const entry = images[name]
  if (!entry) return <Placeholder label={missing} className={cn('aspect-[16/10]', className)} />

  const set = (ext: string) =>
    entry.widths.map((w) => `${dir}/${name}-${w}.${ext} ${w}w`).join(', ')
  // The fallback is the largest PNG up to 1200 px wide, or the original if it is smaller.
  const fallback = entry.widths.filter((w) => w <= 1200).at(-1) ?? entry.widths[0]
  const original = `${dir}/${name}-full.png?v=${entry.hash}`

  const open = (event: MouseEvent) => {
    if (typeof dialog.current?.showModal !== 'function') return
    event.preventDefault()
    setZoom(true)
  }

  return (
    <figure className={cn('product-shot', className)}>
      <picture>
        <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
        <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
        <img
          src={`${dir}/${name}-${fallback}.png`}
          srcSet={set('png')}
          sizes={sizes}
          width={entry.width}
          height={entry.height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </picture>
      <figcaption className="product-shot-caption">
        <span>Sample data</span>
        <a href={original} target="_blank" rel="noopener" onClick={open}>
          View full size
          <span className="sr-only"> of this screenshot, {alt.split('.')[0]}</span>
        </a>
      </figcaption>
      <dialog
        ref={dialog}
        className="product-zoom"
        aria-label={`Full size screenshot. ${alt.split('.')[0]}`}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        onClose={() => setZoom(false)}
      >
        <form method="dialog">
          <button type="submit" className="product-zoom-close">
            Close
          </button>
        </form>
        <div className="product-zoom-scroll">
          {zoom && <img src={original} alt={alt} width={entry.width} height={entry.height} />}
        </div>
      </dialog>
    </figure>
  )
}
