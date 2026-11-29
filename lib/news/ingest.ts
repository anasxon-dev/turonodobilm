import { decideAction, extractMessage, isSecretValid, normalizeMessage, parseTags } from './core.ts'
import type { NewsStore, StoredImage } from './memory-store.ts'
import type { NewsImage, StoredMessage, TgPhotoSize, TgUpdate } from './types.ts'

export type IngestResult = 'unauthorized' | 'ignored' | 'stored' | 'deleted'

type IngestInput = {
  update: TgUpdate
  headerSecret: string | null
  env: { secret?: string; chatId?: string }
  store: NewsStore
  /** Downloads a Telegram file by id. Implemented server-side; the token never leaves it. */
  download: (fileId: string) => Promise<StoredImage>
}

const keyOf = (source: TgPhotoSize) => `${source.file_unique_id}.jpg`

/**
 * Applies one Telegram update to the store.
 *
 * Photos follow the post's visibility: they are downloaded only while the post
 * (or its album) carries #sayt, and deleted as soon as it no longer does.
 */
export async function ingestUpdate({ update, headerSecret, env, store, download }: IngestInput): Promise<IngestResult> {
  // Secret first: anything without it is not from Telegram.
  if (!isSecretValid(headerSecret, env.secret)) return 'unauthorized'

  const extracted = extractMessage(update)
  if (!extracted) return 'ignored'
  const { message } = extracted
  // Only our own channel(s) may write to the store. TELEGRAM_CHANNEL_ID may list several, comma-separated.
  const allowed = (env.chatId ?? '').split(',').map((id) => id.trim()).filter(Boolean)
  if (!allowed.includes(String(message.chat.id))) return 'ignored'

  const chatId = message.chat.id
  const previous = await store.getMessage(chatId, message.message_id)

  if (decideAction(message) === 'delete') {
    if (!previous) return 'ignored'
    await Promise.all(previous.images.map((image) => store.deleteImage(image.key)))
    await store.deleteMessage(chatId, message.message_id)
    return 'deleted'
  }

  const { photo, videoThumb, ...normalized } = normalizeMessage(message)
  const sources = [photo, videoThumb].filter(Boolean) as TgPhotoSize[]
  const keep = new Set(sources.map(keyOf))

  // If an edit replaced the photo, drop the old file.
  const oldImages = previous?.images ?? []
  await Promise.all(oldImages.filter((image) => !keep.has(image.key)).map((image) => store.deleteImage(image.key)))

  const record: StoredMessage = { ...normalized, sources, images: oldImages.filter((image) => keep.has(image.key)) }
  await store.putMessage(record)

  let group = [record]
  if (message.media_group_id) {
    const others = (await store.listMessages()).filter(
      (m) => m.chatId === chatId && m.mediaGroupId === message.media_group_id && m.messageId !== record.messageId,
    )
    // Use the record we just wrote rather than trusting a listing to already include it.
    group = [...others, record]
  }
  const visible = group.some((m) => parseTags(m.text, m.entities).visible)

  for (const member of group) {
    if (visible) {
      const have = new Map(member.images.map((image) => [image.key, image]))
      const missing = (member.sources ?? []).filter((source) => !have.has(keyOf(source)))
      if (!missing.length) continue
      for (const source of missing) {
        await store.putImage(keyOf(source), await download(source.file_id))
        have.set(keyOf(source), { key: keyOf(source), width: source.width, height: source.height })
      }
      const images: NewsImage[] = (member.sources ?? []).map((source) => have.get(keyOf(source))!).filter(Boolean)
      await store.putMessage({ ...member, images })
    } else if (member.images.length) {
      await Promise.all(member.images.map((image) => store.deleteImage(image.key)))
      await store.putMessage({ ...member, images: [] })
    }
  }

  return 'stored'
}
