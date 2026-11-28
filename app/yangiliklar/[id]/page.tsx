import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NewsArticle } from '@/components/news/news-pages'
import { displayTitle } from '@/lib/news/format'
import { newsImageSrc } from '@/lib/news/image-src'
import { getNews, getNewsPost } from '@/lib/news/get-news'

export const revalidate = 600

type Props = { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return (await getNews()).slice(0, 20).map((post) => ({ id: post.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getNewsPost((await params).id)
  if (!post) return {}
  const cover = post.images[0]
  const title = displayTitle(post, 'uz')
  return {
    title,
    description: post.excerpt || title,
    alternates: { canonical: `/yangiliklar/${post.id}` },
    openGraph: {
      type: 'article',
      title,
      description: post.excerpt || title,
      publishedTime: new Date(post.date * 1000).toISOString(),
      images: cover ? [{ url: newsImageSrc(cover), width: cover.width, height: cover.height }] : undefined,
    },
  }
}

export default async function NewsPostPage({ params }: Props) {
  const post = await getNewsPost((await params).id)
  if (!post) notFound()
  return <NewsArticle post={post} />
}
