// Test di lib/clientAuth.ts — `npm test` (node --test, Node 22.18 o successivo).
// Il caso che conta: il link «disiscriviti» della newsletter non deve aprire
// l'Area Cliente (audit di sicurezza del 07/12/2026).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generateToken, verifyToken, MAGIC_LINK_TTL_SECONDS } from './clientAuth.ts'
import { firma } from './tokenFirmato.ts'

process.env.AREA_CLIENTE_SECRET = 'segreto-di-prova-area-cliente'
process.env.CLIENT_AUTH_SECRET = 'segreto-di-prova-link-email'

const EMAIL = 'cliente@example.com'

function b64url(s: string): string {
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

/** Token firmato a mano con il segreto dell'Area Cliente e un payload a scelta. */
async function firmaAMano(payload: Record<string, unknown>, segreto = process.env.AREA_CLIENTE_SECRET!): Promise<string> {
  const corpo = b64url(JSON.stringify(payload))
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(segreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(corpo))
  return `${corpo}.${b64url(String.fromCharCode(...new Uint8Array(sig)))}`
}

test('un token appena generato vale e restituisce l\'email', async () => {
  const t = await generateToken(EMAIL, MAGIC_LINK_TTL_SECONDS)
  assert.equal(await verifyToken(t), EMAIL)
})

test('il token di disiscrizione della newsletter non apre l\'Area Cliente', async () => {
  const t = await firma('newsletter', { email: EMAIL })
  assert.equal(await verifyToken(t), null)
})

test('nemmeno se i due segreti fossero uguali: lo scope lo ferma', async () => {
  const prima = process.env.CLIENT_AUTH_SECRET
  process.env.CLIENT_AUTH_SECRET = process.env.AREA_CLIENTE_SECRET
  try {
    const t = await firma('newsletter', { email: EMAIL })
    assert.equal(await verifyToken(t), null)
  } finally {
    process.env.CLIENT_AUTH_SECRET = prima
  }
})

test('un token senza scadenza non vale, anche con lo scope giusto', async () => {
  assert.equal(await verifyToken(await firmaAMano({ email: EMAIL, scope: 'area-cliente' })), null)
})

test('un token senza scope (formato di prima del 07/12/2026) non vale più', async () => {
  const exp = Math.floor(Date.now() / 1000) + 3600
  assert.equal(await verifyToken(await firmaAMano({ email: EMAIL, exp })), null)
})

test('un token scaduto non vale', async () => {
  const exp = Math.floor(Date.now() / 1000) - 1
  assert.equal(await verifyToken(await firmaAMano({ email: EMAIL, exp, scope: 'area-cliente' })), null)
})

test('un token senza email non vale', async () => {
  const exp = Math.floor(Date.now() / 1000) + 3600
  assert.equal(await verifyToken(await firmaAMano({ exp, scope: 'area-cliente' })), null)
  assert.equal(await verifyToken(await firmaAMano({ email: '', exp, scope: 'area-cliente' })), null)
})

test('un token firmato con un altro segreto non vale', async () => {
  const exp = Math.floor(Date.now() / 1000) + 3600
  assert.equal(await verifyToken(await firmaAMano({ email: EMAIL, exp, scope: 'area-cliente' }, 'altro-segreto')), null)
})

test('un token manomesso non vale', async () => {
  const t = await generateToken(EMAIL)
  const [, sig] = t.split('.')
  const falso = b64url(JSON.stringify({ email: 'altro@example.com', exp: Math.floor(Date.now() / 1000) + 3600, scope: 'area-cliente' }))
  assert.equal(await verifyToken(`${falso}.${sig}`), null)
  assert.equal(await verifyToken('non-un-token'), null)
  assert.equal(await verifyToken(''), null)
})
