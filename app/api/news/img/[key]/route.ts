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
      // Short cache: when #sayt is removed the photo is deleted, and copies must expire soon.
      'Cache-Control': 'public, max-age=600',
      'Netlify-CDN-Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
