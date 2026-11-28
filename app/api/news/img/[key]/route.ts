import { IMAGE_KEY } from '@/lib/news/memory-store'
import { getNewsStore } from '@/lib/news/store'

export const runtime = 'nodejs'

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  if (!IMAGE_KEY.test(key)) return new Response('Not found', { status: 404 })

  const image = await getNewsStore().getImage(key)
  if (!image) return new Response('Not found', { status: 404 })

  return new Response(image.bytes, {
    headers: {
      'Content-Type': image.contentType,
      // Keys are Telegram file_unique_id values, so content at a key never changes.
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
