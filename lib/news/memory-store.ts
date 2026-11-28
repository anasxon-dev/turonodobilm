import type { StoredMessage } from './types.ts'

export type StoredImage = { bytes: ArrayBuffer; contentType: string }

/** Persistence used by the news pipeline. One record per Telegram message. */
export interface NewsStore {
  getMessage(messageId: number): Promise<StoredMessage | null>
  putMessage(message: StoredMessage): Promise<void>
  deleteMessage(messageId: number): Promise<void>
  listMessages(): Promise<StoredMessage[]>
  putImage(key: string, image: StoredImage): Promise<void>
  getImage(key: string): Promise<StoredImage | null>
  deleteImage(key: string): Promise<void>
}

/** Image keys we create are "<telegram file_unique_id>.jpg". Anything else is rejected. */
export const IMAGE_KEY = /^[A-Za-z0-9_-]{1,128}\.(jpg|png|webp)$/

/** In-memory store for tests. */
export class MemoryStore implements NewsStore {
  private messages = new Map<number, StoredMessage>()
  private images = new Map<string, StoredImage>()

  async getMessage(id: number) {
    return this.messages.get(id) ?? null
  }
  async putMessage(message: StoredMessage) {
    this.messages.set(message.messageId, structuredClone(message))
  }
  async deleteMessage(id: number) {
    this.messages.delete(id)
  }
  async listMessages() {
    return [...this.messages.values()]
  }
  async putImage(key: string, image: StoredImage) {
    this.images.set(key, image)
  }
  async getImage(key: string) {
    return this.images.get(key) ?? null
  }
  async deleteImage(key: string) {
    this.images.delete(key)
  }
}
