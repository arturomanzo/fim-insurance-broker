// Test di lib/linkNeiCampi.ts — `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contieneLink } from './linkNeiCampi.ts'

test('blocca i link dello spam di dicembre 2026 e le varianti', () => {
  for (const s of [
    'https://share.google/4PjPYBfjqqbnI8GbU',
    'You’re a winner-> https://share.google/4PjPYBfjqqbnI8GbU',
    'Claim your reward> https://examplename.com',
    'HTTP://EXAMPLE.COM',
    'www.example.com',
    'share.google/abc',
    'ｈｔｔｐｓ://example.com',
  ]) assert.equal(contieneLink(s), true, s)
})

test('lascia passare nomi e oggetti veri', () => {
  for (const s of [
    '', 'Mario Rossi', "Niccolò D'Angelo", 'Rossi S.r.l.', 'Ditta.it S.r.l.', 'Bianchi S.a.s. di M.Bianchi & C.',
    'Polizza casa', 'RC auto/moto', 'Rinnovo 12/01/2027', 'Preventivo RCA + furto/incendio', 'Info: polizza n. 123/45',
  ]) assert.equal(contieneLink(s), false, s)
})
