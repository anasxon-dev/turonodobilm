import type { StoredImage } from './memory-store'

const MAX_BYTES = 10 * 1024 * 1024

/**
 * Downloads a file from Telegram. The file URL contains the bot token, so it is
 * built and used only here, on the server, and never logged or returned.
 */
export async function downloadTelegramFile(fileId: string): Promise<StoredImage> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not set')

  const meta = await fetch(`https://api.telegram.org/bot${token}/getFile?file_id=${encodeURIComponent(fileId)}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })
  const json = (await meta.json()) as { ok: boolean; result?: { file_path?: string; file_size?: number } }
  if (!json.ok || !json.result?.file_path) throw new Error('getFile failed')
  if ((json.result.file_size ?? 0) > MAX_BYTES) throw new Error('file too large')

  const file = await fetch(`https://api.telegram.org/file/bot${token}/${json.result.file_path}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })
  if (!file.ok) throw new Error(`file download failed (${file.status})`)
  const bytes = await file.arrayBuffer()
  if (bytes.byteLength > MAX_BYTES) throw new Error('file too large')

  const path = json.result.file_path.toLowerCase()
  const contentType = path.endsWith('.png') ? 'image/png' : path.endsWith('.webp') ? 'image/webp' : 'image/jpeg'
  return { bytes, contentType }
}
