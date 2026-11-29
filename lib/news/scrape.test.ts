import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseChannelHtml } from './scrape.ts'

const html = `
<div class="tgme_widget_message_wrap js-widget_message_wrap"><div class="tgme_widget_message text_not_supported_wrap js-widget_message" data-post="turonodobilm/41">
  <a class="tgme_widget_message_photo_wrap 1 js-message_photo" style="width:800px;background-image:url('https://cdn4.telesco.pe/file/aaa.jpg')"></a>
  <a class="tgme_widget_message_photo_wrap 2 js-message_photo" style="width:800px;background-image:url('https://cdn4.telesco.pe/file/bbb.jpg')"></a>
  <div class="tgme_widget_message_text js-message_text" dir="auto"><b>Sport bayrami</b><br/>O&#39;quvchilar &amp; ustozlar <a href="?q=%23sayt">#sayt</a> <a href="?q=%23tadbir">#tadbir</a></div>
  <time datetime="2026-11-20T09:15:00+00:00" class="time">09:15</time>
</div></div>
<div class="tgme_widget_message_wrap js-widget_message_wrap"><div class="tgme_widget_message js-widget_message" data-post="turonodobilm/42">
  <div class="tgme_widget_message_text js-message_text" dir="auto">Ichki xabar</div>
  <time datetime="2026-11-21T09:15:00+00:00" class="time">09:15</time>
</div></div>
<div class="tgme_widget_message_wrap js-widget_message_wrap"><div class="tgme_widget_message js-widget_message" data-post="turonodobilm/43">
  <i class="tgme_widget_message_video_thumb" style="background-image:url('https://cdn5.telesco.pe/file/vvv.jpg')"></i>
  <div class="tgme_widget_message_text js-message_text" dir="auto">Video <a href="?q=%23sayt">#sayt</a></div>
  <time datetime="2026-11-22T09:15:00+00:00" class="time">09:15</time>
</div></div>`

test('parseChannelHtml reads id, text, photos, video thumb and date', () => {
  const messages = parseChannelHtml(html, 'turonodobilm')
  assert.equal(messages.length, 3)
  const [album, , video] = messages
  assert.equal(album.messageId, 41)
  assert.equal(album.text, "Sport bayrami\nO'quvchilar & ustozlar #sayt #tadbir")
  assert.deepEqual(album.images.map((i) => i.key), ['https://cdn4.telesco.pe/file/aaa.jpg', 'https://cdn4.telesco.pe/file/bbb.jpg'])
  assert.equal(album.date, Date.parse('2026-11-20T09:15:00+00:00') / 1000)
  assert.equal(video.hasVideo, true)
  assert.deepEqual(video.images.map((i) => i.key), ['https://cdn5.telesco.pe/file/vvv.jpg'])
})

test('parseChannelHtml ignores image URLs outside telesco.pe', () => {
  const evil = html.replace('https://cdn4.telesco.pe/file/aaa.jpg', 'https://evil.example/x.jpg')
  const [album] = parseChannelHtml(evil, 'turonodobilm')
  assert.deepEqual(album.images.map((i) => i.key), ['https://cdn4.telesco.pe/file/bbb.jpg'])
})
