import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SitePage } from '@/components/site-page'

const programs = {
  'cybersecurity.html': {
    page: 'cyber',
    title: 'Cybersecurity Level 01 | DevSpace',
    description: 'اكتشف برنامج الأمن السيبراني التأسيسي من DevSpace.',
  },
  'artificial-intelligence.html': {
    page: 'ai',
    title: 'Artificial Intelligence Level 01 | DevSpace',
    description: 'ابدأ رحلتك في Python والذكاء الاصطناعي مع DevSpace.',
  },
} as const

type Slug = keyof typeof programs

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(programs).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const program = programs[slug as Slug]
  if (!program) return {}
  return { title: program.title, description: program.description, openGraph: { title: program.title, description: program.description } }
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = programs[slug as Slug]
  if (!program) notFound()
  return <SitePage page={program.page} />
}
