import { SchoolHome } from '@/components/school-home'
import { LatestNews } from '@/components/news/news-ui'
import { getNews } from '@/lib/news/get-news'

export const revalidate = 600

export default async function Page() {
  const posts = await getNews()
  return <SchoolHome news={<LatestNews posts={posts.slice(0, 3)} />} />
}
