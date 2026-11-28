import { decideAction, extractMessage, isAuthorized, normalizeMessage } from './core.ts'
import type { NewsStore, StoredImage } from './memory-store.ts'
import type { NewsImage, TgPhotoSize, TgUpdate } from './types.ts'

export type IngestResult = 'unauthorized' | 'ignored' | 'stored' | 'deleted'

type IngestInput = {
  update: TgUpdate
  headerSecret: string | null
  env: { secret?: string; chatId?: string }
  store: NewsStore
  /** Downloads a Telegram file by id. Implemented server-side; the token never leaves it. */
  download: (fileId: string) => Promise<StoredImage>
}

/** Applies one Telegram update to the store. Returns what happened. */
export async function ingestUpdate({ update, headerSecret, env, store, download }: IngestInput): Promise<IngestResult> {
  // Secret first: anything without it is not from Telegram.
  if (!isAuthorized(headerSecret, env.secret, Number(env.chatId), env.chatId)) return 'unauthorized'

  const extracted = extractMessage(update)
  if (!extracted) return 'ignored'
  const { message } = extracted
  if (String(message.chat.id) !== String(env.chatId).trim()) return 'ignored'

  if (decideAction(message) === 'delete') {
    await store.deleteMessage(message.message_id)
    return 'deleted'
  }

  const { photo, videoThumb, ...normalized } = normalizeMessage(message)
  const previous = await store.getMessage(message.message_id)
  const known = new Map((previous?.images ?? []).map((image) => [image.key, image]))

  const images: NewsImage[] = []
  for (const size of [photo, videoThumb].filter(Boolean) as TgPhotoSize[]) {
    const key = `${size.file_unique_id}.jpg`
    const existing = known.get(key)
    if (existing) {
      images.push(existing)
      continue
    }
    const file = await download(size.file_id)
    await store.putImage(key, file)
    images.push({ key, width: size.width, height: size.height })
  }

  await store.putMessage({ ...normalized, images })
  return 'stored'
}
