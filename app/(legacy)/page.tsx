import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

export const metadata = pageMetadata('ar', 'home')
export default function HomePage() {
  return <SitePage page="home" language="ar" />
}
