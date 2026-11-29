import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'

export const metadata: Metadata = {
  title: 'Maktab haqida',
  description: 'Turon Odob-Ilm — Farg‘ona viloyatidagi litsenziyalangan xususiy maktab: missiya, rasmiy ma’lumot va yondashuv.',
  alternates: { canonical: '/maktab' },
}

export default function Page() {
  return <PageShell />
}
