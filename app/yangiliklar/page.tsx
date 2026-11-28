import type { Metadata } from 'next'
import { NewsIndex } from '@/components/news/news-pages'
import { getNews } from '@/lib/news/get-news'

export const revalidate = 600

export const metadata: Metadata = {
  title: 'Yangiliklar',
  description: 'Turon Odob-Ilm maktabi yangiliklari: tadbirlar, natijalar va e’lonlar.',
  alternates: { canonical: '/yangiliklar' },
}

export default async function NewsPage() {
  return <NewsIndex posts={await getNews()} />
}
