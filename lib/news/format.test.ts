import { test } from 'node:test'
import assert from 'node:assert/strict'
import { displayTitle, formatDate } from './format.ts'

const base = { id: '1', date: 1_764_100_000, body: [], excerpt: '', lang: 'uz' as const, pinned: false, categories: [], images: [], hasVideo: false, telegramUrl: '' }

test('displayTitle keeps a real title', () => {
  assert.equal(displayTitle({ ...base, title: 'Bayram' }, 'uz'), 'Bayram')
})
test('displayTitle falls back to a localized name with the date', () => {
  assert.equal(displayTitle({ ...base, title: '' }, 'uz'), `Maktab yangiligi · ${formatDate(base.date, 'uz')}`)
  assert.equal(displayTitle({ ...base, title: '' }, 'ru'), `Новость школы · ${formatDate(base.date, 'ru')}`)
})
test('formatDate uses Tashkent time and own month names', () => {
  // 2025-11-25 19:46 UTC = 2025-11-26 00:46 in Tashkent
  assert.equal(formatDate(1_764_100_000, 'uz'), '26-noyabr, 2025')
  assert.equal(formatDate(1_764_100_000, 'en'), '26 November 2025')
})
