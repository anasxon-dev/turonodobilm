import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  decideAction,
  detectLang,
  extractMessage,
  groupPosts,
  isSecretValid,
  normalizeMessage,
  parseTags,
  toSegments,
} from './core.ts'
import type { StoredMessage, TgEntity, TgMessage } from './types.ts'

const CHAT = -1001234567890

/** Builds hashtag entities for every #tag in the text, like Telegram does. */
function tags(text: string): TgEntity[] {
  return [...text.matchAll(/#[\p{L}\p{N}_]+/gu)].map((m) => ({ type: 'hashtag', offset: m.index!, length: m[0].length }))
}

function msg(partial: Partial<TgMessage>): TgMessage {
  return { message_id: 1, date: 1_700_000_000, chat: { id: CHAT, type: 'channel', username: 'turonodobilm' }, ...partial }
}

function stored(partial: Partial<StoredMessage>): StoredMessage {
  return {
    messageId: 1,
    chatId: CHAT,
    date: 1_700_000_000,
    text: '',
    entities: [],
    images: [],
    hasVideo: false,
    channelUsername: 'turonodobilm',
    ...partial,
  }
}

// ---------- authorization ----------
test('isSecretValid accepts the matching secret', () => {
  assert.equal(isSecretValid('s3cret', 's3cret'), true)
})
test('isSecretValid rejects a wrong secret', () => {
  assert.equal(isSecretValid('nope', 's3cret'), false)
})
test('isSecretValid rejects when header or env secret is missing', () => {
  assert.equal(isSecretValid('', ''), false)
  assert.equal(isSecretValid(null, 's3cret'), false)
  assert.equal(isSecretValid('s3cret', undefined), false)
})

// ---------- update extraction ----------
test('extractMessage reads channel_post and edited_channel_post', () => {
  const m = msg({ text: 'a' })
  assert.deepEqual(extractMessage({ update_id: 1, channel_post: m }), { message: m, edited: false })
  assert.deepEqual(extractMessage({ update_id: 2, edited_channel_post: m }), { message: m, edited: true })
  assert.equal(extractMessage({ update_id: 3 }), null)
})

// ---------- tags ----------
test('parseTags: #sayt makes it visible, #muhim pins, categories collected, case-insensitive', () => {
  const text = 'Bayram! #Sayt #muhim #tadbir #natija'
  assert.deepEqual(parseTags(text, tags(text)), {
    visible: true,
    pinned: true,
    categories: ['tadbir', 'natija'],
    langOverride: undefined,
  })
})
test('parseTags: no #sayt means hidden', () => {
  const text = 'Ichki xabar #tadbir'
  assert.equal(parseTags(text, tags(text)).visible, false)
})
test('parseTags: language override hashtag', () => {
  const text = 'Hello #sayt #en'
  assert.equal(parseTags(text, tags(text)).langOverride, 'en')
})
test('parseTags falls back to regex when entities are missing', () => {
  assert.equal(parseTags('Yangilik #sayt', []).visible, true)
})

// ---------- decide ----------
test('decideAction: single post without #sayt is deleted (edit removed the tag)', () => {
  assert.equal(decideAction(msg({ text: 'Endi saytda emas' })), 'delete')
})
test('decideAction: single post with #sayt is stored', () => {
  const text = 'Yangilik #sayt'
  assert.equal(decideAction(msg({ text, entities: tags(text) })), 'store')
})
test('decideAction: album part is always stored (caption may be on another photo)', () => {
  assert.equal(decideAction(msg({ media_group_id: 'g1', photo: [] })), 'store')
})

// ---------- normalize ----------
test('normalizeMessage uses caption, picks the largest photo, keeps video thumbnail', () => {
  const text = 'Rasm #sayt'
  const n = normalizeMessage(
    msg({
      message_id: 7,
      caption: text,
      caption_entities: tags(text),
      photo: [
        { file_id: 's', file_unique_id: 'us', width: 320, height: 240 },
        { file_id: 'l', file_unique_id: 'ul', width: 1280, height: 960 },
      ],
      media_group_id: 'g9',
    }),
  )
  assert.equal(n.text, text)
  assert.equal(n.photo?.file_id, 'l')
  assert.equal(n.mediaGroupId, 'g9')
  assert.equal(n.channelUsername, 'turonodobilm')
  const v = normalizeMessage(
    msg({ video: { file_id: 'v', width: 1, height: 1, thumbnail: { file_id: 't', file_unique_id: 'ut', width: 320, height: 180 } } }),
  )
  assert.equal(v.hasVideo, true)
  assert.equal(v.videoThumb?.file_id, 't')
})

// ---------- language ----------
test('detectLang: Russian Cyrillic', () => {
  assert.equal(detectLang('Сегодня в школе прошёл праздник'), 'ru')
})
test('detectLang: Uzbek Cyrillic letters mean uz', () => {
  assert.equal(detectLang('Бугун мактабда байрам бўлди, ўқувчилар қатнашди'), 'uz')
})
test('detectLang: Uzbek Latin', () => {
  assert.equal(detectLang('Bugun maktabimizda bayram bo‘lib o‘tdi va o‘quvchilar qatnashdi'), 'uz')
})
test('detectLang: English', () => {
  assert.equal(detectLang('Today our students took part in the city olympiad and won three prizes'), 'en')
})

// ---------- segments ----------
test('toSegments applies bold with UTF-16 offsets after an emoji', () => {
  const text = '🎉 Tabriklaymiz!'
  // "🎉" is 2 UTF-16 units, then a space: bold starts at 3
  const segs = toSegments(text, [{ type: 'bold', offset: 3, length: 13 }], [])
  assert.deepEqual(segs, [{ text: '🎉 ' }, { text: 'Tabriklaymiz!', bold: true }])
})
test('toSegments drops control hashtags but keeps other text', () => {
  const text = 'Bayram #sayt #tadbir'
  const segs = toSegments(text, tags(text), ['sayt', 'tadbir'])
  assert.equal(segs.map((s) => s.text).join(''), 'Bayram')
})
test('toSegments hides control hashtags even when entities are missing (scrape/seed)', () => {
  const segs = toSegments('Bayram o‘tdi #sayt #tadbir\n#maktab', [], ['sayt', 'tadbir'])
  assert.equal(segs.map((s) => s.text).join(''), 'Bayram o‘tdi\n#maktab')
})
test('toSegments refuses javascript: links', () => {
  const text = 'Bosing'
  const segs = toSegments(text, [{ type: 'text_link', offset: 0, length: 6, url: 'javascript:alert(1)' }], [])
  assert.deepEqual(segs, [{ text: 'Bosing' }])
})
test('toSegments keeps https text_link and turns mentions into t.me links', () => {
  const text = 'Sayt @turonodobilm'
  const segs = toSegments(
    text,
    [
      { type: 'text_link', offset: 0, length: 4, url: 'https://example.uz' },
      { type: 'mention', offset: 5, length: 13 },
    ],
    [],
  )
  assert.deepEqual(segs, [
    { text: 'Sayt', href: 'https://example.uz' },
    { text: ' ' },
    { text: '@turonodobilm', href: 'https://t.me/turonodobilm' },
  ])
})

// ---------- grouping ----------
test('groupPosts merges an album whose caption is on the last photo', () => {
  const caption = 'Sport bayrami\nO‘quvchilar musobaqada #sayt #tadbir'
  const posts = groupPosts([
    stored({ messageId: 10, mediaGroupId: 'A', images: [{ key: 'a1', width: 1, height: 1 }] }),
    stored({ messageId: 11, mediaGroupId: 'A', images: [{ key: 'a2', width: 1, height: 1 }] }),
    stored({ messageId: 12, mediaGroupId: 'A', text: caption, entities: tags(caption), images: [{ key: 'a3', width: 1, height: 1 }] }),
  ])
  assert.equal(posts.length, 1)
  assert.equal(posts[0].id, 'turonodobilm-10')
  assert.equal(posts[0].title, 'Sport bayrami')
  assert.deepEqual(posts[0].images.map((i) => i.key), ['a1', 'a2', 'a3'])
  assert.deepEqual(posts[0].categories, ['tadbir'])
  assert.equal(posts[0].telegramUrl, 'https://t.me/turonodobilm/10')
})
test('groupPosts hides an album with no #sayt anywhere', () => {
  assert.equal(groupPosts([stored({ messageId: 20, mediaGroupId: 'B', text: 'Ichki' })]).length, 0)
})
test('groupPosts puts pinned first, then newest first', () => {
  const t1 = 'Eski #sayt'
  const t2 = 'Yangi #sayt'
  const t3 = 'Muhim #sayt #muhim'
  const posts = groupPosts([
    stored({ messageId: 1, date: 100, text: t1, entities: tags(t1) }),
    stored({ messageId: 2, date: 300, text: t2, entities: tags(t2) }),
    stored({ messageId: 3, date: 50, text: t3, entities: tags(t3) }),
  ])
  assert.deepEqual(posts.map((p) => p.id), ['turonodobilm-3', 'turonodobilm-2', 'turonodobilm-1'])
  assert.equal(posts[0].pinned, true)
})
test('groupPosts truncates a long single-line text into title and keeps full body', () => {
  const long = 'Bu juda uzun birinchi qator '.repeat(10) + '#sayt'
  const [post] = groupPosts([stored({ messageId: 5, text: long, entities: tags(long) })])
  assert.ok(post.title.length <= 101)
  assert.ok(post.title.endsWith('…'))
  assert.ok(post.body.map((s) => s.text).join('').startsWith('Bu juda uzun'))
})

// ---------- review fixes ----------
test('a hashtag-only caption yields an empty title (UI supplies the fallback)', () => {
  const caption = '#sayt #tadbir'
  const [post] = groupPosts([stored({ messageId: 80, text: caption, entities: tags(caption), images: [{ key: 'x.jpg', width: 1, height: 1 }] })])
  assert.equal(post.title, '')
  assert.equal(post.excerpt, '')
})
test('title and excerpt truncation never split an emoji', () => {
  const long = '🎉'.repeat(120) + ' #sayt'
  const [post] = groupPosts([stored({ messageId: 81, text: long, entities: tags(long) })])
  // A string is well formed when every UTF-16 surrogate is part of a pair.
  const broken = (s: string) => !s.isWellFormed()
  assert.ok(post.title.endsWith('…'))
  assert.ok(!broken(post.title), 'title contains a broken surrogate pair')
  const body = 'Sarlavha\n' + '🎈'.repeat(200) + ' #sayt'
  const [p2] = groupPosts([stored({ messageId: 82, text: body, entities: tags(body) })])
  assert.ok(!broken(p2.excerpt), 'excerpt contains a broken surrogate pair')
})
