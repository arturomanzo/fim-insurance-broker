// Test di lib/coperture.ts — `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getCoperture, isProfile } from './coperture.ts'

test('riconosce solo i quattro profili', () => {
  for (const p of ['privato', 'professionista', 'pmi', 'impresa']) assert.equal(isProfile(p), true)
  for (const p of ['', 'constructor', 'https://example.com']) assert.equal(isProfile(p), false)
})

test('le coperture dipendono dalle risposte', () => {
  const nomi = (answers: Record<string, boolean>) => getCoperture('pmi', 'Tecnologia / IT', answers).map((c) => c.nome)
  assert.deepEqual(nomi({ coperture: true }), ['RC Impresa / RC Prodotti', 'All Risk Aziendale (Property)', 'Cyber Risk Insurance'])
  assert.ok(nomi({ veicoli: true, dipendenti: true }).includes('Flotta Aziendale'))
})
