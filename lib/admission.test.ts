import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateAdmission } from './admission.ts'

test('requires parentName, phone and branch only', () => {
  const r = validateAdmission({ parentName: 'Aziza', phone: '+998 90 123 45 67', branch: 'Furqat' })
  assert.equal(r.ok, true)
  if (r.ok) assert.deepEqual(r.data, {
    parentName: 'Aziza', phone: '+998 90 123 45 67', branch: 'Furqat',
    childName: '', grade: '', language: '', message: '',
  })
})

test('rejects when a required field is missing', () => {
  const r = validateAdmission({ parentName: 'Aziza', branch: 'Furqat' })
  assert.deepEqual(r, { ok: false, error: 'Missing field: phone' })
})

test('rejects filled honeypot as spam', () => {
  const r = validateAdmission({ parentName: 'A', phone: '1234567', branch: 'Furqat', website: 'http://x' })
  assert.deepEqual(r, { ok: false, error: 'spam' })
})

test('trims and caps every value at 500 chars', () => {
  const r = validateAdmission({ parentName: '  Ali  ', phone: '1234567', branch: 'Furqat', message: 'x'.repeat(900) })
  assert.equal(r.ok, true)
  if (r.ok) {
    assert.equal(r.data.parentName, 'Ali')
    assert.equal(r.data.message.length, 500)
  }
})

test('rejects non-object body', () => {
  assert.deepEqual(validateAdmission(null), { ok: false, error: 'Invalid body' })
})
