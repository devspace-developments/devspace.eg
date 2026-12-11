import { notFound } from 'next/navigation'
import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

const programs = { cybersecurity: 'cyber', 'artificial-intelligence': 'ai' } as const
type Props = { params: Promise<{ lang: string; slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(programs).map((slug) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params
  const page = programs[slug as keyof typeof programs]
  if ((lang !== 'ar' && lang !== 'en') || !page) return {}
  return pageMetadata(lang, page)
}
export default async function Program({ params }: Props) {
  const { lang, slug } = await params
  const page = programs[slug as keyof typeof programs]
  if ((lang !== 'ar' && lang !== 'en') || !page) notFound()
  return <SitePage page={page} language={lang} />
}
