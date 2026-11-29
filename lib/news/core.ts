// Pure news logic: no I/O. Everything here is covered by core.test.ts.
import { timingSafeEqual } from 'node:crypto'
import { DEFAULT_CHANNEL_USERNAME } from './channel.ts'
import type {
  Category,
  NewsLang,
  NewsPost,
  NormalizedMessage,
  Segment,
  StoredMessage,
  TgEntity,
  TgMessage,
  TgUpdate,
} from './types.ts'

export const VISIBLE_TAG = 'sayt'
export const PIN_TAG = 'muhim'
export const CATEGORY_TAGS: Category[] = ['tadbir', 'natija', 'elon']
export const LANG_TAGS: NewsLang[] = ['uz', 'ru', 'en']
/** Hashtags that steer the site and are hidden from the rendered text. */
export const CONTROL_TAGS = [VISIBLE_TAG, PIN_TAG, ...CATEGORY_TAGS, ...LANG_TAGS]

// ---------- auth ----------
/** Constant-time check of Telegram's X-Telegram-Bot-Api-Secret-Token header. */
export function isSecretValid(headerSecret: string | null | undefined, envSecret: string | undefined) {
  if (!envSecret || !headerSecret) return false
  const a = Buffer.from(headerSecret)
  const b = Buffer.from(envSecret)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Cuts to at most `max` characters without splitting emoji (surrogate pairs). */
function clip(text: string, max: number) {
  const chars = Array.from(text)
  return chars.length > max ? chars.slice(0, max).join('') : text
}

export function extractMessage(update: TgUpdate): { message: TgMessage; edited: boolean } | null {
  if (update.channel_post) return { message: update.channel_post, edited: false }
  if (update.edited_channel_post) return { message: update.edited_channel_post, edited: true }
  return null
}

// ---------- tags ----------
function hashtagsOf(text: string, entities: TgEntity[]): string[] {
  const fromEntities = entities
    .filter((e) => e.type === 'hashtag')
    .map((e) => text.slice(e.offset + 1, e.offset + e.length))
  const fromText = [...text.matchAll(/#([\p{L}\p{N}_]+)/gu)].map((m) => m[1])
  return [...fromEntities, ...fromText].map((tag) => tag.toLowerCase())
}

export function parseTags(text: string, entities: TgEntity[]) {
  const found = new Set(hashtagsOf(text, entities))
  return {
    visible: found.has(VISIBLE_TAG),
    pinned: found.has(PIN_TAG),
    categories: CATEGORY_TAGS.filter((tag) => found.has(tag)),
    langOverride: LANG_TAGS.find((tag) => found.has(tag)),
  }
}

function textOf(message: TgMessage) {
  return {
    text: message.text ?? message.caption ?? '',
    entities: message.entities ?? message.caption_entities ?? [],
  }
}

export function decideAction(message: TgMessage): 'store' | 'delete' {
  if (message.media_group_id) return 'store'
  const { text, entities } = textOf(message)
  return parseTags(text, entities).visible ? 'store' : 'delete'
}

export function normalizeMessage(message: TgMessage): NormalizedMessage {
  const { text, entities } = textOf(message)
  const photo = message.photo?.length
    ? [...message.photo].sort((a, b) => b.width * b.height - a.width * a.height)[0]
    : undefined
  return {
    messageId: message.message_id,
    chatId: message.chat.id,
    date: message.date,
    editDate: message.edit_date,
    mediaGroupId: message.media_group_id,
    text,
    entities,
    hasVideo: Boolean(message.video),
    channelUsername: message.chat.username ?? '',
    photo,
    videoThumb: message.video?.thumbnail ?? message.video?.thumb,
  }
}

// ---------- language ----------
const EN_WORDS = /\b(the|and|of|to|in|our|is|are|for|with|students?|school|was|were|this|on)\b/gi
const UZ_WORDS = /\b(va|bilan|uchun|maktab\w*|o[‘'`’]quvchi\w*|bugun|bo[‘'`’]l\w*|ham|bu|yil\w*)\b/gi

export function detectLang(text: string): NewsLang {
  const letters = text.match(/\p{L}/gu) ?? []
  if (!letters.length) return 'uz'
  const cyr = letters.filter((ch) => /\p{Script=Cyrillic}/u.test(ch)).length
  if (cyr / letters.length > 0.3) return /[ўқғҳЎҚҒҲ]/.test(text) ? 'uz' : 'ru'
  if (/[‘’`']/u.test(text) && /\b\w*[og][‘’`']/i.test(text)) return 'uz'
  const en = text.match(EN_WORDS)?.length ?? 0
  const uz = text.match(UZ_WORDS)?.length ?? 0
  return en > uz ? 'en' : 'uz'
}

// ---------- segments ----------
function safeHref(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  try {
    const url = new URL(raw)
    return url.protocol === 'https:' || url.protocol === 'http:' ? raw : undefined
  } catch {
    return undefined
  }
}

function hrefFor(entity: TgEntity, slice: string): string | undefined {
  switch (entity.type) {
    case 'text_link':
      return safeHref(entity.url)
    case 'url':
      return safeHref(/^https?:\/\//i.test(slice) ? slice : `https://${slice}`)
    case 'mention':
      return `https://t.me/${slice.replace(/^@/, '')}`
    default:
      return undefined
  }
}

const STYLE: Record<string, keyof Segment> = {
  bold: 'bold',
  italic: 'italic',
  underline: 'underline',
  strikethrough: 'strike',
  code: 'code',
  pre: 'pre',
  blockquote: 'quote',
  expandable_blockquote: 'quote',
  spoiler: 'spoiler',
}

/** Converts Telegram text + entities (UTF-16 offsets) into safe, plain segments. */
export function toSegments(text: string, rawEntities: TgEntity[], hiddenTags: string[]): Segment[] {
  const hidden = new Set(hiddenTags.map((t) => t.toLowerCase()))
  // Seed and scraped posts have no entities: find hashtags ourselves.
  const entities = rawEntities.some((e) => e.type === 'hashtag')
    ? rawEntities
    : [
        ...rawEntities,
        ...[...text.matchAll(/#[\p{L}\p{N}_]+/gu)].map((m) => ({ type: 'hashtag', offset: m.index!, length: m[0].length })),
      ]
  const cuts = new Set([0, text.length])
  for (const e of entities) {
    cuts.add(Math.max(0, Math.min(text.length, e.offset)))
    cuts.add(Math.max(0, Math.min(text.length, e.offset + e.length)))
  }
  const points = [...cuts].sort((a, b) => a - b)
  const out: Segment[] = []

  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i]
    const end = points[i + 1]
    const slice = text.slice(start, end)
    if (!slice) continue
    const active = entities.filter((e) => e.offset <= start && e.offset + e.length >= end)
    const hashtag = active.find((e) => e.type === 'hashtag')
    if (hashtag && hidden.has(text.slice(hashtag.offset + 1, hashtag.offset + hashtag.length).toLowerCase())) continue

    const segment: Segment = { text: slice }
    for (const e of active) {
      const style = STYLE[e.type]
      if (style) (segment as Record<string, unknown>)[style] = true
      const href = hrefFor(e, text.slice(e.offset, e.offset + e.length))
      if (href) segment.href = href
    }
    const prev = out[out.length - 1]
    if (prev && sameStyle(prev, segment)) prev.text += segment.text
    else out.push(segment)
  }

  // Tidy whitespace left behind by removed hashtags.
  for (const segment of out) segment.text = segment.text.replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ')
  if (out.length) {
    out[0].text = out[0].text.replace(/^\s+/, '')
    out[out.length - 1].text = out[out.length - 1].text.replace(/\s+$/, '')
  }
  return out.filter((s) => s.text)
}

function sameStyle(a: Segment, b: Segment) {
  const keys: (keyof Segment)[] = ['bold', 'italic', 'underline', 'strike', 'code', 'pre', 'quote', 'spoiler', 'href']
  return keys.every((k) => a[k] === b[k])
}

// ---------- grouping ----------
const TITLE_MAX = 100

function splitTitle(segments: Segment[]): { title: string; body: Segment[] } {
  const plain = segments.map((s) => s.text).join('')
  const newline = plain.indexOf('\n')
  const firstLine = (newline === -1 ? plain : plain.slice(0, newline)).trim()
  if (newline !== -1 && firstLine.length <= TITLE_MAX && firstLine.length > 0) {
    // Drop the first line (and following newlines) from the body.
    let skip = newline + 1
    while (plain[skip] === '\n') skip++
    const body: Segment[] = []
    let pos = 0
    for (const s of segments) {
      const end = pos + s.text.length
      if (end > skip) body.push({ ...s, text: s.text.slice(Math.max(0, skip - pos)) })
      pos = end
    }
    return { title: firstLine, body }
  }
  if (firstLine.length <= TITLE_MAX) return { title: firstLine, body: [] }
  const cut = clip(firstLine, TITLE_MAX)
  const space = cut.lastIndexOf(' ')
  const atWord = (space > 40 ? cut.slice(0, space) : cut).trimEnd()
  return { title: `${atWord}…`, body: segments }
}

export function groupPosts(messages: StoredMessage[]): NewsPost[] {
  const groups = new Map<string, StoredMessage[]>()
  for (const m of messages) {
    const key = m.mediaGroupId ? `g:${m.chatId}:${m.mediaGroupId}` : `m:${m.chatId}:${m.messageId}`
    groups.set(key, [...(groups.get(key) ?? []), m])
  }

  const posts: NewsPost[] = []
  for (const group of groups.values()) {
    group.sort((a, b) => a.messageId - b.messageId)
    const tagged = group.map((m) => parseTags(m.text, m.entities))
    if (!tagged.some((t) => t.visible)) continue

    const main = group.find((m) => m.text.trim()) ?? group[0]
    const tags = {
      pinned: tagged.some((t) => t.pinned),
      categories: CATEGORY_TAGS.filter((c) => tagged.some((t) => t.categories.includes(c))),
      langOverride: tagged.find((t) => t.langOverride)?.langOverride,
    }
    const segments = toSegments(main.text, main.entities, CONTROL_TAGS)
    const { title, body } = splitTitle(segments)
    const plainBody = body.map((s) => s.text).join('').replace(/\s+/g, ' ').trim()
    const first = group[0]

    posts.push({
      // Readable, unique across channels: "<channel>-<message id>".
      id: `${first.channelUsername || 'post'}-${first.messageId}`,
      date: Math.min(...group.map((m) => m.date)),
      title,
      body,
      excerpt: Array.from(plainBody).length > 180 ? `${clip(plainBody, 177).trimEnd()}…` : plainBody,
      lang: tags.langOverride ?? detectLang(main.text),
      pinned: tags.pinned,
      categories: tags.categories,
      images: group.flatMap((m) => m.images),
      hasVideo: group.some((m) => m.hasVideo),
      telegramUrl: `https://t.me/${first.channelUsername || DEFAULT_CHANNEL_USERNAME}/${first.messageId}`,
    })
  }

  return posts.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date - a.date)
}
