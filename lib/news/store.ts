import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getStore } from '@netlify/blobs'
import { IMAGE_KEY, type NewsStore, type StoredImage } from './memory-store'
import type { StoredMessage } from './types'

/** Fails fast instead of letting a stuck storage call hold the function for 30s. */
function withTimeout<T>(promise: Promise<T>, label: string, ms = 8000): Promise<T> {
  let timer: ReturnType<typeof setTimeout>
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`blobs ${label} timed out after ${ms}ms`)), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

/**
 * Netlify Blobs: free, built into every Netlify site. Store name "news".
 *
 * Note: on Netlify, `get()` of a key that does not exist never resolves (verified on a
 * deploy preview, Nov 2026), while `getMetadata()` returns null at once. So every
 * read checks existence with getMetadata first.
 */
class NetlifyStore implements NewsStore {
  private store = getStore({ name: 'news', consistency: 'strong' })

  private async exists(key: string) {
    return (await withTimeout(this.store.getMetadata(key), 'getMetadata')) !== null
  }

  async getMessage(chatId: number, id: number) {
    const key = `msg/${chatId}_${id}`
    if (!(await this.exists(key))) return null
    return ((await withTimeout(this.store.get(key, { type: 'json' }), 'get')) as StoredMessage | null) ?? null
  }
  async putMessage(message: StoredMessage) {
    await withTimeout(this.store.setJSON(`msg/${message.chatId}_${message.messageId}`, message), 'setJSON')
  }
  async deleteMessage(chatId: number, id: number) {
    await withTimeout(this.store.delete(`msg/${chatId}_${id}`), 'delete')
  }
  async listMessages() {
    const { blobs } = await withTimeout(this.store.list({ prefix: 'msg/' }), 'list')
    // Keys come from list(), so they exist; still guarded by the timeout.
    const all = await Promise.all(
      blobs.map((blob) => withTimeout(this.store.get(blob.key, { type: 'json' }), 'get').catch(() => null)),
    )
    return all.filter(Boolean) as StoredMessage[]
  }
  async putImage(key: string, image: StoredImage) {
    if (!IMAGE_KEY.test(key)) throw new Error('bad image key')
    await withTimeout(this.store.set(`img/${key}`, image.bytes, { metadata: { contentType: image.contentType } }), 'set')
  }
  async getImage(key: string) {
    if (!IMAGE_KEY.test(key)) return null
    const blobKey = `img/${key}`
    if (!(await this.exists(blobKey))) return null
    const result = await withTimeout(this.store.getWithMetadata(blobKey, { type: 'arrayBuffer' }), 'getWithMetadata')
    if (!result) return null
    return { bytes: result.data, contentType: String(result.metadata.contentType ?? 'image/jpeg') }
  }
  async deleteImage(key: string) {
    if (IMAGE_KEY.test(key)) await withTimeout(this.store.delete(`img/${key}`), 'delete')
  }
}

/** Local development store in .data/news (git-ignored). */
class FileStore implements NewsStore {
  constructor(private root = path.join(process.cwd(), '.data', 'news')) {}
  private msgPath = (chatId: number, id: number) => path.join(this.root, 'msg', `${Math.trunc(chatId)}_${Math.trunc(id)}.json`)

  async getMessage(chatId: number, id: number) {
    return this.readMessage(this.msgPath(chatId, id))
  }
  private async readMessage(file: string) {
    try {
      return JSON.parse(await readFile(file, 'utf8')) as StoredMessage
    } catch {
      return null
    }
  }
  async putMessage(message: StoredMessage) {
    await mkdir(path.join(this.root, 'msg'), { recursive: true })
    await writeFile(this.msgPath(message.chatId, message.messageId), JSON.stringify(message, null, 2))
  }
  async deleteMessage(chatId: number, id: number) {
    await rm(this.msgPath(chatId, id), { force: true })
  }
  async listMessages() {
    try {
      const files = await readdir(path.join(this.root, 'msg'))
      const all = await Promise.all(files.filter((f) => f.endsWith('.json')).map((f) => this.readMessage(path.join(this.root, 'msg', f))))
      return all.filter(Boolean) as StoredMessage[]
    } catch {
      return []
    }
  }
  async putImage(key: string, image: StoredImage) {
    if (!IMAGE_KEY.test(key)) throw new Error('bad image key')
    await mkdir(path.join(this.root, 'img'), { recursive: true })
    await writeFile(path.join(this.root, 'img', key), Buffer.from(image.bytes))
    await writeFile(path.join(this.root, 'img', `${key}.type`), image.contentType)
  }
  async getImage(key: string) {
    if (!IMAGE_KEY.test(key)) return null
    try {
      const bytes = await readFile(path.join(this.root, 'img', key))
      const contentType = await readFile(path.join(this.root, 'img', `${key}.type`), 'utf8').catch(() => 'image/jpeg')
      return { bytes: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer, contentType }
    } catch {
      return null
    }
  }
  async deleteImage(key: string) {
    if (!IMAGE_KEY.test(key)) return
    await rm(path.join(this.root, 'img', key), { force: true })
    await rm(path.join(this.root, 'img', `${key}.type`), { force: true })
  }
}

let instance: NewsStore | undefined

/** NEWS_STORE=file|netlify. Defaults to Netlify Blobs in production, files in development. */
export function getNewsStore(): NewsStore {
  if (!instance) {
    const kind = process.env.NEWS_STORE ?? (process.env.NODE_ENV === 'production' ? 'netlify' : 'file')
    instance = kind === 'file' ? new FileStore() : new NetlifyStore()
  }
  return instance
}
