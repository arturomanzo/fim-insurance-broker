// Quali cookie si cancellano alla revoca del consenso — `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { tracciaDaCancellare } from './consent.ts'

const ANALITICI = ['_ga', '_ga_F6DB47VZ4Z', '_clck', '_clsk']
const MARKETING = ['_gcl_au', '_gcl_aw', '_gcl_ls', '_fbp', '_fbc']
const DEL_SITO = ['fim-cookie-consent', 'fim_campagna', 'fim_utm', 'fim_session']

test('col rifiuto si cancellano tutte le tracce, mai le voci del sito', () => {
  const no = { analytics: false, marketing: false }
  for (const n of [...ANALITICI, ...MARKETING]) assert.equal(tracciaDaCancellare(n, no), true, n)
  for (const n of DEL_SITO) assert.equal(tracciaDaCancellare(n, no), false, n)
})

test('le due finalità si cancellano in modo indipendente', () => {
  for (const n of ANALITICI) {
    assert.equal(tracciaDaCancellare(n, { analytics: true, marketing: false }), false, n)
    assert.equal(tracciaDaCancellare(n, { analytics: false, marketing: true }), true, n)
  }
  for (const n of MARKETING) {
    assert.equal(tracciaDaCancellare(n, { analytics: true, marketing: false }), true, n)
    assert.equal(tracciaDaCancellare(n, { analytics: false, marketing: true }), false, n)
  }
})

// Google non si carica dal layout: lì partirebbe prima della scelta sul banner.
test('il layout non carica Google Tag Manager', () => {
  const layout = readFileSync(join(import.meta.dirname, '..', 'app', 'layout.tsx'), 'utf8')
  assert.doesNotMatch(layout, /googletagmanager\.com/)
})
