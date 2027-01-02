// `npm test` (node --test, Node 22.18 o successivo).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MAX_TITOLO_OG, tagliaTesto } from './ogTesto.ts'

test('un testo che ci sta torna intatto', () => {
  const t = "Infortuni dell'artigiano e dell'autonomo: dove arriva l'INAIL e dove serve una polizza"
  assert.equal(tagliaTesto(t, MAX_TITOLO_OG), t)
})

test('il taglio cade su uno spazio e chiude coi puntini', () => {
  const t = tagliaTesto(
    "L'artigiano titolare è assicurato all'INAIL, ma l'indennità parte dopo i primi giorni e copre solo una parte del reddito.",
    90,
  )
  assert.ok(t.length <= 90)
  assert.ok(t.endsWith('…'))
  assert.ok(!t.includes(' e co…'), t)
  assert.equal(t, "L'artigiano titolare è assicurato all'INAIL, ma l'indennità parte dopo i primi giorni e…")
})

test('nessuna virgola o spazio prima dei puntini', () => {
  assert.equal(tagliaTesto('uno due, tre quattro cinque', 10), 'uno due…')
})

test('ogni titolo del blog entra intero nell immagine', () => {
  const { posts } = JSON.parse(readFileSync(new URL('../data/blog-posts.json', import.meta.url), 'utf8'))
  for (const p of posts) {
    assert.ok(p.title.length <= MAX_TITOLO_OG, `titolo troppo lungo per l'anteprima (${p.title.length}): ${p.title}`)
  }
})

test('pagine e rotta non tagliano più i testi a metà parola', () => {
  for (const f of ['app/api/og/route.tsx', 'app/api/og/linkedin/route.tsx', 'app/(marketing)/blog/[slug]/page.tsx', 'app/(marketing)/servizi/[slug]/page.tsx']) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')
    assert.ok(!/(title|sub|excerpt|shortDescription)[^\n]*\.slice\(0,/.test(src), `${f} taglia ancora un testo con slice`)
  }
})
