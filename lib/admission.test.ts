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

import { parseScriptUrl } from './admission.ts'

test('parseScriptUrl accepts a clean Apps Script URL', () => {
  const url = 'https://script.google.com/macros/s/ABC_def-123/exec'
  assert.equal(parseScriptUrl(url), url)
})
test('parseScriptUrl tolerates spaces and quotes pasted into the Netlify UI', () => {
  assert.equal(parseScriptUrl('  "https://script.google.com/macros/s/ABC/exec"\n'), 'https://script.google.com/macros/s/ABC/exec')
})
test('parseScriptUrl rejects empty, non-https and other hosts', () => {
  assert.equal(parseScriptUrl(undefined), null)
  assert.equal(parseScriptUrl('script.google.com/macros/s/ABC/exec'), null)
  assert.equal(parseScriptUrl('http://script.google.com/macros/s/ABC/exec'), null)
  assert.equal(parseScriptUrl('https://evil.example/macros/s/ABC/exec'), null)
})
