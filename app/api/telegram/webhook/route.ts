import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { isSecretValid } from '@/lib/news/core'
import { NEWS_TAG } from '@/lib/news/get-news'
import { ingestUpdate } from '@/lib/news/ingest'
import { getNewsStore } from '@/lib/news/store'
import { downloadTelegramFile } from '@/lib/news/telegram'
import type { TgUpdate } from '@/lib/news/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const headerSecret = request.headers.get('x-telegram-bot-api-secret-token')
  // Cheap check first: requests without the secret never get their body parsed.
  if (!isSecretValid(headerSecret, process.env.TELEGRAM_WEBHOOK_SECRET)) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  let update: TgUpdate
  try {
    update = (await request.json()) as TgUpdate
  } catch {
    return NextResponse.json({ ok: true })
  }

  try {
    const result = await ingestUpdate({
      update,
      headerSecret,
      env: { secret: process.env.TELEGRAM_WEBHOOK_SECRET, chatId: process.env.TELEGRAM_CHANNEL_ID },
      store: getNewsStore(),
      download: downloadTelegramFile,
    })

    if (result === 'unauthorized') return NextResponse.json({ ok: false }, { status: 401 })
    if (result === 'stored' || result === 'deleted') {
      revalidateTag(NEWS_TAG, { expire: 0 })
      revalidatePath('/')
      revalidatePath('/yangiliklar')
      revalidatePath('/yangiliklar/[id]', 'page')
    }
    return NextResponse.json({ ok: true, result })
  } catch (error) {
    // Never log the update body or URLs: file URLs contain the bot token.
    console.error('[telegram-webhook] ingest failed:', error instanceof Error ? error.message : 'unknown error')
    // 500 makes Telegram retry later.
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
