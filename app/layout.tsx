import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = process.env.SITE_URL || 'https://turonodobilm.netlify.app'

export const metadata: Metadata = {
  title: 'Turon Odob-Ilm | Xususiy maktab',
  description: 'Turon Odob-Ilm — zamonaviy bilim, kuchli tarbiya va keng dunyoqarash uyg‘unlashgan xususiy maktab.',
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Turon Odob-Ilm | Xususiy maktab',
    description: 'Bilim, odob va kelajak — bir maktabda.',
    type: 'website',
    locale: 'uz_UZ',
    images: [{ url: '/images/students.webp', width: 1920, height: 1440, alt: 'Turon Odob-Ilm o‘quvchilari darsda' }],
  },
  icons: { icon: '/turon-logo-512.png', apple: '/turon-logo-512.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#0b0f0e' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  )
}
