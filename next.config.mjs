/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    // Only used by the NEWS_SOURCE=scrape fallback (Telegram's public CDN).
    remotePatterns: [{ protocol: 'https', hostname: '*.telesco.pe' }],
  },
}

export default nextConfig
