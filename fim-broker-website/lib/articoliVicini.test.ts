// `npm test` (node --test, Node 22.18 o successivo).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { articoliVicini } from './articoliVicini.ts'

type Sezione = { link?: { frase: string; testo: string; href: string } }
type Post = { slug: string; category: string; sections: Sezione[] }
const { posts } = JSON.parse(readFileSync(new URL('../data/blog-posts.json', import.meta.url), 'utf8')) as { posts: Post[] }

const p = (slug: string, category: string) => ({ slug, category })
const prova = [p('a', 'Casa'), p('b', 'Auto'), p('c', 'Casa'), p('d', 'Casa'), p('e', 'Auto')]

test('prima la stessa categoria, in cerchio, poi il resto del blog', () => {
  assert.deepEqual(articoliVicini(prova, 'c', 3).map((x) => x.slug), ['d', 'a', 'e'])
})

test('mai se stesso, mai doppioni, sempre il numero chiesto', () => {
  for (const { slug } of posts) {
    const v = articoliVicini(posts, slug, 4).map((x) => x.slug)
    assert.equal(new Set(v).size, 4)
    assert.ok(!v.includes(slug))
  }
})

test('chi non è solo nella sua categoria riceve almeno un link da un altro articolo', () => {
  const ricevuti = new Set(posts.flatMap((x) => articoliVicini(posts, x.slug, 4).map((v) => v.slug)))
  const nonSoli = posts.filter((x) => posts.some((y) => y !== x && y.category === x.category))
  assert.deepEqual(nonSoli.map((x) => x.slug).filter((s) => !ricevuti.has(s)), [])
})

test('i link dentro gli articoli portano a pagine che esistono', () => {
  for (const { slug, sections } of posts) {
    for (const { link } of sections) {
      if (!link) continue
      const esiste = link.href.startsWith('/blog/')
        ? posts.some((x) => `/blog/${x.slug}` === link.href)
        : existsSync(new URL(`../app/(marketing)${link.href}/page.tsx`, import.meta.url))
      assert.ok(esiste, `${slug}: ${link.href}`)
      assert.notEqual(link.href, `/blog/${slug}`)
    }
  }
})
