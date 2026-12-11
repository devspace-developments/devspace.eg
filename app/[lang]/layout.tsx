import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { SiteDocument } from '@/components/site-document'
import '../../css/style.css'

export const dynamicParams = false
export function generateStaticParams() { return [{ lang: 'ar' }, { lang: 'en' }] }

export default async function LocalizedLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== 'ar' && lang !== 'en') notFound()
  return <SiteDocument language={lang}>{children}</SiteDocument>
}
