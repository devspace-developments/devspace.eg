/** @type {import('next').NextConfig} */
const pagesExport = process.env.CLOUDFLARE_PAGES_EXPORT === '1'
if (pagesExport && !process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error('Set NEXT_PUBLIC_SITE_URL to the final public site origin before building for Cloudflare Pages.')
}
const nextConfig = {
  ...(pagesExport ? { output: 'export', trailingSlash: false } : {}),
  images: { unoptimized: true },
  ...(!pagesExport ? { async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/cybersecurity.html', destination: '/programs/cybersecurity', permanent: true },
      { source: '/artificial-intelligence.html', destination: '/programs/artificial-intelligence', permanent: true },
      { source: '/ar', destination: '/', permanent: true },
      { source: '/ar/cybersecurity', destination: '/programs/cybersecurity', permanent: true },
      { source: '/ar/artificial-intelligence', destination: '/programs/artificial-intelligence', permanent: true },
      { source: '/en/cybersecurity', destination: '/en/programs/cybersecurity', permanent: true },
      { source: '/en/artificial-intelligence', destination: '/en/programs/artificial-intelligence', permanent: true },
    ]
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
      ],
    }]
  } } : {}),
}

export default nextConfig
