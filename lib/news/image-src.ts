import type { NewsImage } from './types'

/** Where the browser loads a news image from. Telegram file URLs are never exposed. */
export function newsImageSrc(image: NewsImage) {
  if (image.key.startsWith('/') || image.key.startsWith('https://')) return image.key
  return `/api/news/img/${image.key}`
}
