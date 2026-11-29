import { unstable_cache } from 'next/cache'
import { newsChannelUsername } from './channel'
import { groupPosts } from './core'
import { scrapeChannel } from './scrape'
import { seedMessages } from './seed'
import { getNewsStore } from './store'
import type { NewsPost } from './types'

export const NEWS_TAG = 'news'

async function loadPosts(): Promise<NewsPost[]> {
  try {
    const messages =
      process.env.NEWS_SOURCE === 'scrape'
        ? await scrapeChannel(newsChannelUsername())
        : await getNewsStore().listMessages()
    const posts = groupPosts(messages)
    if (!posts.length && process.env.NODE_ENV !== 'production') return groupPosts(seedMessages)
    return posts
  } catch (error) {
    console.error('[news] failed to load posts:', error instanceof Error ? error.message : 'unknown error')
    return process.env.NODE_ENV !== 'production' ? groupPosts(seedMessages) : []
  }
}

/** All visible posts, pinned first. Cached; the Telegram webhook expires the "news" tag. */
export const getNews = unstable_cache(loadPosts, ['news-posts-v1'], { tags: [NEWS_TAG], revalidate: 600 })

export async function getNewsPost(id: string) {
  return (await getNews()).find((post) => post.id === id)
}

