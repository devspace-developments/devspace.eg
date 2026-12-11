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
      { source: '/cybersecurity.html', destination: '/ar/cybersecurity', permanent: true },
      { source: '/artificial-intelligence.html', destination: '/ar/artificial-intelligence', permanent: true },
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
