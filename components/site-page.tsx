'use client'

import { useEffect } from 'react'
import { initializeSite } from '@/js/main.js'

export function SitePage({ page }: { page: 'home' | 'cyber' | 'ai' }) {
  useEffect(() => initializeSite(page), [page])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div id="app" />
      <noscript>Please enable JavaScript to view the bilingual DevSpace website.</noscript>
    </>
  )
}
