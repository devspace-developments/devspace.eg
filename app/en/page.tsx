import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

export const metadata = pageMetadata('en', 'home')
export default function Home() {
  return <SitePage page="home" language="en" />
}
