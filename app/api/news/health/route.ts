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
  const store = getStore('news')
  const results = [
    await probe('set diag/x', () => store.set('diag/x', 'hello', { metadata: { a: 1 } }).then(() => 'ok')),
    await probe('get existing', () => store.get('diag/x')),
    await probe('getWithMetadata existing', () => store.getWithMetadata('diag/x').then((r) => r?.metadata)),
    await probe('getMetadata missing', () => store.getMetadata('diag/missing')),
    await probe('list prefix missing', () => store.list({ prefix: 'diag/missing' }).then((r) => r.blobs.length)),
    await probe('get missing', () => store.get('diag/missing')),
    await probe('delete diag/x', () => store.delete('diag/x').then(() => 'ok')),
  ]
  return Response.json({ env, results })
}
