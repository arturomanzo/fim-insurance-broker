// Le conferme automatiche dei moduli vanno a un indirizzo che nessuno ha
// verificato: non devono riportare testo scritto da chi compila (spam di
// dicembre 2026) e il nome con un link si rifiuta. — `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Queste due non riportano niente di scritto da chi compila: il link di accesso
// usa il nome che sta nel gestionale, la newsletter chiede solo l'email.
const ESCLUSE = ['area-cliente/request-access', 'newsletter']

const moduli = readdirSync('app/api', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('route.ts'))
  .map((f) => ({ rotta: f.replace('/route.ts', ''), testo: readFileSync(join('app/api', f), 'utf8') }))
  .filter(({ rotta, testo }) => testo.includes('to: [email]') && !ESCLUSE.includes(rotta))

test('trova tutti i moduli che mandano una conferma', () => {
  assert.deepEqual(moduli.map((m) => m.rotta).sort(), [
    'calcolatore', 'collabora', 'contact', 'lead-magnet', 'prenota', 'preventivo',
    'preventivo-auto/complete', 'scuole', 'second-opinion', 'sinistri',
  ])
})

for (const { rotta, testo } of moduli) {
  test(`${rotta}: rifiuta il link nel nome e non saluta col nome ricevuto`, () => {
    assert.match(testo, /contieneLink\(nome\)/)
    // «>» prima del saluto: esclude il mailto di risposta nelle mail a FIM.
    assert.doesNotMatch(testo, />\s*(?:Gentile|Ciao)\s*(?:<strong>)?\$\{/)
  })
}
