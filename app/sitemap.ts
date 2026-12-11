import type { MetadataRoute } from 'next'
import { pagePaths, siteUrl } from '@/lib/site-seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return []
  return Object.values(pagePaths).flatMap((path) => {
    const ar = `${siteUrl}${path || '/'}`
    const en = `${siteUrl}/en${path}`
    return [ar, en].map((url) => ({ url, alternates: { languages: { ar, en, 'x-default': ar } } }))
  })
}
