// TEMPORARY diagnostics for Netlify Blobs on deploy previews. Remove after debugging.
import { getStore } from '@netlify/blobs'

export const dynamic = 'force-dynamic'

async function probe(label: string, fn: () => Promise<unknown>) {
  const started = Date.now()
  try {
    const result = await Promise.race([
      fn().then((value) => ({ ok: true, value: JSON.stringify(value)?.slice(0, 80) })),
      new Promise<{ ok: false; error: string }>((resolve) => setTimeout(() => resolve({ ok: false, error: 'timeout 6s' }), 6000)),
    ])
    return { label, ms: Date.now() - started, ...result }
  } catch (error) {
    return { label, ms: Date.now() - started, ok: false, error: error instanceof Error ? `${error.name}: ${error.message}`.slice(0, 200) : 'unknown' }
  }
}

export async function GET() {
  const env = {
    NETLIFY_BLOBS_CONTEXT: Boolean(process.env.NETLIFY_BLOBS_CONTEXT),
    NETLIFY: process.env.NETLIFY ?? null,
    CONTEXT: process.env.CONTEXT ?? null,
    NODE_ENV: process.env.NODE_ENV ?? null,
  }
  const results = [
    await probe('eventual.list', () => getStore('news').list({ prefix: 'msg/' }).then((r) => r.blobs.length)),
    await probe('eventual.get-missing', () => getStore('news').get('img/x.jpg')),
    await probe('strong.list', () => getStore({ name: 'news', consistency: 'strong' }).list({ prefix: 'msg/' }).then((r) => r.blobs.length)),
    await probe('strong.getWithMetadata-missing', () => getStore({ name: 'news', consistency: 'strong' }).getWithMetadata('img/x.jpg', { type: 'arrayBuffer' })),
  ]
  return Response.json({ env, results })
}
