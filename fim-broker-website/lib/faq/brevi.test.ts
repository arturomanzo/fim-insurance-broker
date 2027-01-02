// Le risposte brevi di /faq non devono scollarsi dalle pagine complete — `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { FAQ_BREVI } from './brevi.ts'

const RADICE = join(import.meta.dirname, '..', '..')
/** Due righe su computer: oltre, la risposta va nella pagina completa. */
const MASSIMO = 185

// I sorgenti usano virgolette diverse: si confronta il testo senza gli escape.
const senzaEscape = (s: string) => s.replace(/\\(['"])/g, '$1')

test('ogni risposta breve ha la sua domanda nella pagina completa', () => {
  for (const c of FAQ_BREVI) {
    const lungo = senzaEscape(readFileSync(join(RADICE, `lib/faq/${c.slug}.ts`), 'utf-8'))
    assert.ok(lungo.includes(`slug: '${c.slug}'`), c.slug)
    for (const i of c.items) assert.ok(lungo.includes(i.question), `${c.slug}: «${i.question}» non c'è più`)
    assert.ok(existsSync(join(RADICE, 'app/(marketing)', c.href, 'page.tsx')), `${c.href} non esiste`)
  }
})

test('le risposte di /faq restano brevi e non si ripetono', () => {
  const domande = FAQ_BREVI.flatMap((c) => c.items.map((i) => i.question))
  assert.equal(new Set(domande).size, domande.length)
  for (const i of FAQ_BREVI.flatMap((c) => c.items)) {
    assert.ok(i.answer.length <= MASSIMO, `${i.answer.length} caratteri: «${i.question}»`)
  }
})
