// Fallback news source: the public web preview at https://t.me/s/<channel>.
// Fragile by nature (Telegram can change the markup at any time) — use only
// when the bot is not set up. Enable with NEWS_SOURCE=scrape.
import type { NewsImage, StoredMessage } from './types.ts'

const CDN = /^https:\/\/cdn\d*\.telesco\.pe\//

function decodeEntities(text: string) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
}

function htmlToText(html: string) {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim()
}

function backgroundUrls(block: string, className: string): NewsImage[] {
  const re = new RegExp(`class="[^"]*${className}[^"]*"[^>]*background-image:url\\('([^']+)'\\)`, 'g')
  return [...block.matchAll(re)]
    .map((m) => m[1])
    .filter((url) => CDN.test(url))
    .map((key) => ({ key, width: 1280, height: 960 }))
}

export function parseChannelHtml(html: string, channel: string): StoredMessage[] {
  const blocks = html.split('tgme_widget_message_wrap').slice(1)
  const messages: StoredMessage[] = []
  for (const block of blocks) {
    const post = block.match(/data-post="[^"/]+\/(\d+)"/)
    if (!post) continue
    const textHtml = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? ''
    const datetime = block.match(/<time[^>]*datetime="([^"]+)"/)?.[1]
    const photos = backgroundUrls(block, 'tgme_widget_message_photo_wrap')
    const videoThumbs = backgroundUrls(block, 'tgme_widget_message_video_thumb')
    messages.push({
      messageId: Number(post[1]),
      chatId: 0,
      date: datetime ? Math.floor(Date.parse(datetime) / 1000) : 0,
      text: htmlToText(textHtml),
      entities: [],
      images: [...photos, ...videoThumbs],
      hasVideo: videoThumbs.length > 0,
      channelUsername: channel,
    })
  }
  return messages
}

export async function scrapeChannel(channel: string): Promise<StoredMessage[]> {
  const response = await fetch(`https://t.me/s/${encodeURIComponent(channel)}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; school-site-news/1.0)' },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 600 },
  } as RequestInit)
  if (!response.ok) throw new Error(`t.me/s returned ${response.status}`)
  return parseChannelHtml(await response.text(), channel)
}
