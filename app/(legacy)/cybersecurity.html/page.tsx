import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

export const metadata = pageMetadata('ar', 'cyber')
export default function CybersecurityPage() { return <SitePage page="cyber" language="ar" /> }
