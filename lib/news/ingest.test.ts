import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ingestUpdate } from './ingest.ts'
import { MemoryStore } from './memory-store.ts'
import type { TgMessage, TgUpdate } from './types.ts'

const CHAT = -1001234567890
const env = { secret: 'top-secret', chatId: String(CHAT) }

function post(partial: Partial<TgMessage>, edited = false): TgUpdate {
  const message: TgMessage = { message_id: 1, date: 1_700_000_000, chat: { id: CHAT, type: 'channel', username: 'turonodobilm' }, ...partial }
  return edited ? { update_id: 2, edited_channel_post: message } : { update_id: 1, channel_post: message }
}

function setup() {
  const store = new MemoryStore()
  const downloads: string[] = []
  const download = async (fileId: string) => {
    downloads.push(fileId)
    return { bytes: new TextEncoder().encode(`img:${fileId}`).buffer as ArrayBuffer, contentType: 'image/jpeg' }
  }
  return { store, downloads, run: (update: TgUpdate, secret = env.secret) => ingestUpdate({ update, headerSecret: secret, env, store, download }) }
}

const photo = [{ file_id: 'F1', file_unique_id: 'U1', width: 1280, height: 960 }]

test('rejects a wrong secret without touching the store', async () => {
  const { store, run } = setup()
  assert.equal(await run(post({ text: 'x #sayt' }), 'bad'), 'unauthorized')
  assert.equal((await store.listMessages()).length, 0)
})

test('ignores posts from another chat', async () => {
  const { store, run } = setup()
  const update = post({ text: 'x #sayt', chat: { id: -100555, type: 'channel' } })
  assert.equal(await run(update), 'ignored')
  assert.equal((await store.listMessages()).length, 0)
})

test('stores a #sayt post and downloads its photo once', async () => {
  const { store, downloads, run } = setup()
  assert.equal(await run(post({ caption: 'Bayram #sayt', photo })), 'stored')
  const [saved] = await store.listMessages()
  assert.equal(saved.text, 'Bayram #sayt')
  assert.deepEqual(saved.images, [{ key: 'U1.jpg', width: 1280, height: 960 }])
  assert.deepEqual(downloads, ['F1'])
  assert.ok(await store.getImage('U1.jpg'))

  // Editing the caption keeps the same photo: no second download.
  assert.equal(await run(post({ caption: 'Bayram! #sayt', photo, edit_date: 1_700_000_100 }, true)), 'stored')
  assert.deepEqual(downloads, ['F1'])
})

test('editing #sayt away deletes the stored post', async () => {
  const { store, run } = setup()
  await run(post({ text: 'Yangilik #sayt' }))
  assert.equal(await run(post({ text: 'Yangilik' }, true)), 'deleted')
  assert.equal((await store.listMessages()).length, 0)
})

test('a post without #sayt is never stored', async () => {
  const { store, downloads, run } = setup()
  assert.equal(await run(post({ caption: 'Ichki', photo })), 'ignored')
  assert.equal((await store.listMessages()).length, 0)
  assert.deepEqual(downloads, [])
})

test('video posts keep only the thumbnail', async () => {
  const { store, downloads, run } = setup()
  await run(post({ caption: 'Video #sayt', video: { file_id: 'V', width: 1, height: 1, thumbnail: { file_id: 'T', file_unique_id: 'UT', width: 320, height: 180 } } }))
  const [saved] = await store.listMessages()
  assert.equal(saved.hasVideo, true)
  assert.deepEqual(saved.images.map((i) => i.key), ['UT.jpg'])
  assert.deepEqual(downloads, ['T'])
})

// ---------- review fixes: image lifecycle ----------
const albumPart = (id: number, extra: Partial<TgMessage> = {}) =>
  post({ message_id: id, media_group_id: 'ALB', photo: [{ file_id: `F${id}`, file_unique_id: `U${id}`, width: 800, height: 600 }], ...extra })

test('album photos are not downloaded until the group carries #sayt', async () => {
  const { store, downloads, run } = setup()
  await run(albumPart(31))
  await run(albumPart(32))
  assert.deepEqual(downloads, [])
  assert.equal(await store.getImage('U31.jpg'), null)

  await run(albumPart(33, { caption: 'Bayram #sayt' }))
  assert.deepEqual([...downloads].sort(), ['F31', 'F32', 'F33'])
  const { groupPosts } = await import('./core.ts')
  const [album] = groupPosts(await store.listMessages())
  assert.deepEqual(album.images.map((i) => i.key), ['U31.jpg', 'U32.jpg', 'U33.jpg'])
})

test('an album never tagged #sayt keeps no photos at all', async () => {
  const { store, downloads, run } = setup()
  await run(albumPart(41, { caption: 'Ichki albom' }))
  await run(albumPart(42))
  assert.deepEqual(downloads, [])
  assert.equal(await store.getImage('U41.jpg'), null)
})

test('editing #sayt away from an album caption deletes all its photos', async () => {
  const { store, run } = setup()
  await run(albumPart(51))
  await run(albumPart(52, { caption: 'Bayram #sayt' }))
  assert.ok(await store.getImage('U51.jpg'))
  const editedUpdate = { update_id: 9, edited_channel_post: (albumPart(52, { caption: 'Bayram', edit_date: 1_700_000_200 }).channel_post)! }
  await run(editedUpdate)
  assert.equal(await store.getImage('U51.jpg'), null)
  assert.equal(await store.getImage('U52.jpg'), null)
})

test('removing #sayt from a single post deletes its photo too', async () => {
  const { store, run } = setup()
  await run(post({ message_id: 61, caption: 'Rasm #sayt', photo }))
  assert.ok(await store.getImage('U1.jpg'))
  assert.equal(await run(post({ message_id: 61, caption: 'Rasm', photo }, true)), 'deleted')
  assert.equal(await store.getImage('U1.jpg'), null)
})

test('an ordinary post without #sayt and no stored copy is ignored, not deleted', async () => {
  const { run } = setup()
  assert.equal(await run(post({ message_id: 71, text: 'Oddiy post' })), 'ignored')
})
