import type { Metadata } from 'next'

export type Language = 'ar' | 'en'
export type SitePageName = 'home' | 'cyber' | 'ai'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')

export const pagePaths: Record<SitePageName, string> = {
  home: '',
  cyber: '/cybersecurity',
  ai: '/artificial-intelligence',
}

const seo: Record<Language, Record<SitePageName, { title: string; description: string }>> = {
  ar: {
    home: { title: 'DevSpace Academy | من التعلم إلى العمل', description: 'DevSpace أكاديمية مصرية للتعليم التقني العملي. استكشف برامج الأمن السيبراني والذكاء الاصطناعي وطوّر مهاراتك بالمشاريع.' },
    cyber: { title: 'برنامج الأمن السيبراني | DevSpace Academy', description: 'اكتشف أساسيات الأمن السيبراني والشبكات والأنظمة وأمن الويب مع برنامج DevSpace العملي للمبتدئين.' },
    ai: { title: 'برنامج الذكاء الاصطناعي | DevSpace Academy', description: 'ابدأ تعلم Python وتحليل البيانات وأساسيات تعلم الآلة مع برنامج DevSpace العملي للمبتدئين.' },
  },
  en: {
    home: { title: 'DevSpace Academy | From Learning to Earning', description: 'DevSpace is an Egyptian technology education academy offering practical, project-based learning in cybersecurity and artificial intelligence.' },
    cyber: { title: 'Cybersecurity Program | DevSpace Academy', description: 'Build your foundation in cybersecurity, networks, systems and web security with DevSpace’s practical beginner program.' },
    ai: { title: 'Artificial Intelligence Program | DevSpace Academy', description: 'Learn Python, data analysis and machine learning fundamentals with DevSpace’s practical beginner program.' },
  },
}

export function pageMetadata(language: Language, page: SitePageName): Metadata {
  const { title, description } = seo[language][page]
  const path = pagePaths[page]
  const absolute = siteUrl ? new URL(`/${language}${path}`, siteUrl).toString() : undefined
  const languages = siteUrl ? {
    ar: new URL(`/ar${path}`, siteUrl).toString(),
    en: new URL(`/en${path}`, siteUrl).toString(),
    'x-default': new URL(`/ar${path}`, siteUrl).toString(),
  } : undefined
  const image = siteUrl ? new URL('/og-image.png', siteUrl).toString() : 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/horizontal_on_navy-iduZ2IhEfvq5wb8506bhk12pRz6nLX.png'
  return {
    title, description,
    robots: { index: true, follow: true },
    ...(absolute ? { alternates: { canonical: absolute, languages } } : {}),
    openGraph: { title, description, type: 'website', locale: language === 'ar' ? 'ar_EG' : 'en_US', ...(absolute ? { url: absolute } : {}), images: [{ url: image, width: 1200, height: 630, alt: 'DevSpace Academy — From Learning to Earning' }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    icons: { icon: [{ url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' }, { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' }, { url: '/icon.svg', type: 'image/svg+xml' }], apple: '/apple-icon.png' },
  }
}
