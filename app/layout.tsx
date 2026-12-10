import type { Metadata, Viewport } from 'next'
import '../css/style.css'

export const metadata: Metadata = {
  title: 'DevSpace | From Learning to Earning',
  description: 'DevSpace مساحة مصرية لتعليم التكنولوجيا بالتطبيق والمشاريع والتطور المهني.',
  openGraph: {
    title: 'DevSpace — From Learning to Earning',
    description: 'مساحة للعقول الشغوفة بالتكنولوجيا والتعلم العملي.',
    type: 'website',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/full_on_navy-k1Qp0chwvLmnVmV2T7Lts94GNMZwzI.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = { themeColor: '#f7faff' }

const initialPreferences = `document.documentElement.dataset.theme='light';try{document.documentElement.dataset.theme=localStorage.getItem('devspace-theme-v2')||'light';document.documentElement.lang=localStorage.getItem('devspace-language')||'ar';document.documentElement.dir=document.documentElement.lang==='ar'?'rtl':'ltr'}catch(e){}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: initialPreferences }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
