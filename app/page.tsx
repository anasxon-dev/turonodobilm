import { SchoolHome } from '@/components/school-home'
import { LatestNews } from '@/components/news/news-ui'
import { getNews } from '@/lib/news/get-news'

export const revalidate = 600

/** A post counts as "new" (pulsing badge in the hero) for this long. */
const FRESH_FOR_SECONDS = 14 * 24 * 60 * 60

export default async function Page() {
  const posts = await getNews()
  // Newest by date, even if an older post is pinned to the top of the list.
  const newest = posts.reduce<(typeof posts)[number] | undefined>((a, p) => (!a || p.date > a.date ? p : a), undefined)
  // Freshness is decided on the server so the HTML and the browser agree (no hydration mismatch).
  const latestNews = newest ? { post: newest, fresh: Date.now() / 1000 - newest.date < FRESH_FOR_SECONDS } : undefined
  return <SchoolHome news={<LatestNews posts={posts.slice(0, 3)} />} latestNews={latestNews} />
}
