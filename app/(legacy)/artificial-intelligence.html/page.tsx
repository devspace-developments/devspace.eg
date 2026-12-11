import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

export const metadata = pageMetadata('ar', 'ai')
export default function AIPage() { return <SitePage page="ai" language="ar" /> }
