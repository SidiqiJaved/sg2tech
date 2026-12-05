import { useEffect } from 'react'
import { metaFor } from '@/content/routes'
import { SITE_URL } from '@/content/site'

/** Keep client-side navigation consistent with the prerendered sharing metadata. */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const meta = metaFor(pathname)
    const setMeta = (attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.content = value
    }
    document.title = meta.title
    const url = SITE_URL + (meta.canonicalPath ?? (meta.path === '/' ? '/' : meta.path))
    const image = SITE_URL + (meta.shareImage ?? '/social/home.png')
    setMeta('name', 'description', meta.description)
    for (const [key, value] of Object.entries({
      title: meta.title,
      description: meta.description,
      image,
      'image:alt': meta.title,
      type: 'website',
      site_name: 'SG2 Technologies',
    }))
      setMeta('property', `og:${key}`, value)
    for (const [key, value] of Object.entries({
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      image,
    }))
      setMeta('name', `twitter:${key}`, value)
    const preview = import.meta.env.DEV || import.meta.env.VITE_NOINDEX === 'true'
    if (preview) setMeta('name', 'robots', 'noindex,nofollow')
    else if (!meta.indexable) setMeta('name', 'robots', 'noindex')
    else document.head.querySelector('meta[name="robots"]')?.remove()
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (meta.indexable && !preview) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = url
      setMeta('property', 'og:url', url)
    } else {
      canonical?.remove()
      document.head.querySelector('meta[property="og:url"]')?.remove()
    }
  }, [pathname])
}
