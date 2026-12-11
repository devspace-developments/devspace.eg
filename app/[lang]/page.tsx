import { notFound } from 'next/navigation'
import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

type Props = { params: Promise<{ lang: string }> }
export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  if (lang !== 'ar' && lang !== 'en') return {}
  return pageMetadata(lang, 'home')
}
export default async function Home({ params }: Props) {
  const { lang } = await params
  if (lang !== 'ar' && lang !== 'en') notFound()
  return <SitePage page="home" language={lang} />
}
