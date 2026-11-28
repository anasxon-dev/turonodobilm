import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getStore } from '@netlify/blobs'
import { IMAGE_KEY, type NewsStore, type StoredImage } from './memory-store'
import type { StoredMessage } from './types'

/** Netlify Blobs: free, built into every Netlify site. Store name "news". */
class NetlifyStore implements NewsStore {
  private store = getStore({ name: 'news', consistency: 'strong' })

  async getMessage(id: number) {
    return ((await this.store.get(`msg/${id}`, { type: 'json' })) as StoredMessage | null) ?? null
  }
  async putMessage(message: StoredMessage) {
    await this.store.setJSON(`msg/${message.messageId}`, message)
  }
  async deleteMessage(id: number) {
    await this.store.delete(`msg/${id}`)
  }
  async listMessages() {
    const { blobs } = await this.store.list({ prefix: 'msg/' })
    const all = await Promise.all(blobs.map((blob) => this.store.get(blob.key, { type: 'json' })))
    return all.filter(Boolean) as StoredMessage[]
  }
  async putImage(key: string, image: StoredImage) {
    if (!IMAGE_KEY.test(key)) throw new Error('bad image key')
    await this.store.set(`img/${key}`, image.bytes, { metadata: { contentType: image.contentType } })
  }
  async getImage(key: string) {
    if (!IMAGE_KEY.test(key)) return null
    const result = await this.store.getWithMetadata(`img/${key}`, { type: 'arrayBuffer' })
    if (!result) return null
    return { bytes: result.data, contentType: String(result.metadata.contentType ?? 'image/jpeg') }
  }
  async deleteImage(key: string) {
    if (IMAGE_KEY.test(key)) await this.store.delete(`img/${key}`)
  }
}

/** Local development store in .data/news (git-ignored). */
class FileStore implements NewsStore {
  constructor(private root = path.join(process.cwd(), '.data', 'news')) {}
  private msgPath = (id: number) => path.join(this.root, 'msg', `${Math.trunc(id)}.json`)

  async getMessage(id: number) {
    try {
      return JSON.parse(await readFile(this.msgPath(id), 'utf8')) as StoredMessage
    } catch {
      return null
    }
  }
  async putMessage(message: StoredMessage) {
    await mkdir(path.join(this.root, 'msg'), { recursive: true })
    await writeFile(this.msgPath(message.messageId), JSON.stringify(message, null, 2))
  }
  async deleteMessage(id: number) {
    await rm(this.msgPath(id), { force: true })
  }
  async listMessages() {
    try {
      const files = await readdir(path.join(this.root, 'msg'))
      const all = await Promise.all(files.filter((f) => f.endsWith('.json')).map((f) => this.getMessage(Number(f.slice(0, -5)))))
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
