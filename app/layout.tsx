import type { Metadata, Viewport } from 'next'
import { Manrope, Playfair_Display } from 'next/font/google'
import { LanguageProvider } from '@/components/site/language-provider'
import { MobileActionBar, SiteFooter } from '@/components/site/site-footer'
import './globals.css'

// Only the Latin files are preloaded; Cyrillic/Latin-ext files still load on demand (RU text).
const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const body = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const siteUrl = process.env.SITE_URL || 'https://turon-odobilm.netlify.app'

export const metadata: Metadata = {
  title: { default: 'Turon Odob-Ilm | Xususiy maktab', template: '%s | Turon Odob-Ilm' },
  description:
    'Turon Odob-Ilm — Farg‘ona viloyatidagi litsenziyalangan xususiy maktab. 1–11-sinflar, o‘zbek va rus tillarida. Furqat, Qo‘qon, Yaypan va Oltiariq filiallari.',
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Turon Odob-Ilm | Xususiy maktab',
    description: 'Bu yerda farzandingiz xavfsiz, qadrli va har kuni o‘sib boradi.',
    type: 'website',
    locale: 'uz_UZ',
    siteName: 'Turon Odob-Ilm',
    images: [{ url: '/images/students.webp', width: 1920, height: 1440, alt: 'Turon Odob-Ilm o‘quvchilari darsda' }],
  },
  icons: { icon: '/turon-logo-512.png', apple: '/turon-logo-512.png' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#0b0f0e' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          {children}
          <SiteFooter />
          <MobileActionBar />
        </LanguageProvider>
      </body>
    </html>
  )
}
