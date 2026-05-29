import { useEffect } from 'react'
import { siteConfig } from '@/config/site.config'

interface SEOProps {
  title?: string
  description?: string
  url?: string
  image?: string
}

type MetaAttr = 'name' | 'property'

function upsertMeta(attr: MetaAttr, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function SEO({ title, description, url, image }: SEOProps) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.name}`
      : `${siteConfig.name} — ${siteConfig.title}`
    const desc = description ?? siteConfig.description
    const canonical = url ?? siteConfig.url
    const ogImage = image ?? `${siteConfig.url}/images/profile.png`

    document.title = fullTitle

    upsertMeta('name', 'description', desc)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', desc)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', desc)
    upsertMeta('name', 'twitter:image', ogImage)
  }, [title, description, url, image])

  return null
}
