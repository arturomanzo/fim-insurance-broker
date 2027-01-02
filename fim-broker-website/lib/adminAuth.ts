/**
 * Admin portal authentication — same HMAC-SHA256 mechanism as clientAuth.ts
 * but with a separate secret env var and cookie name.
 */

export const ADMIN_SESSION_COOKIE = 'fim_admin_session'
export const ADMIN_SESSION_TTL = 4 * 60 * 60 // 4 hours

/**
 * Il segreto del pannello admin e quello dell'area cliente devono restare
 * DIVERSI: sono due domini di autenticazione distinti, e una chiave di firma in
 * comune renderebbe i token di uno spendibili sull'altro. Qui c'era un fallback
 * su `CLIENT_AUTH_SECRET`, tolto il 10/08/2026 dopo aver verificato che
 * `ADMIN_AUTH_SECRET` è valorizzato su Vercel in Production e Preview, quindi il
 * fallback non era mai entrato in gioco. Il guaio non era che servisse: era che
 * il giorno in cui `ADMIN_AUTH_SECRET` sparisce il login continuerebbe a
 * funzionare **in silenzio** con la chiave sbagliata, invece di rompersi in modo
 * visibile. Un guasto che non si vede è peggio di un guasto.
 */
function getSecret(): string {
  const envSecret = process.env.ADMIN_AUTH_SECRET
  if (envSecret) return envSecret
  if (process.env.NODE_ENV === 'production') {
    throw new Error('ADMIN_AUTH_SECRET non configurato in produzione')
  }
  // In sviluppo `ADMIN_AUTH_SECRET` non è impostato su Vercel: si usa questo.
  return 'fim-admin-dev-secret-DO-NOT-USE-IN-PRODUCTION'
}

function b64urlEncode(str: string): string {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function b64urlDecode(str: string): string {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/')
  return atob(padded + '==='.slice(0, (4 - (str.length % 4)) % 4))
}

async function getKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  )
}

export async function generateAdminToken(): Promise<string> {
  const payload = b64urlEncode(JSON.stringify({ role: 'admin', exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL }))
  const key = await getKey()
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload))
  const sig = b64urlEncode(String.fromCharCode(...new Uint8Array(sigBuf)))
  return `${payload}.${sig}`
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  if (!token) return false
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [payload, sig] = parts
  try {
    const key = await getKey()
    const sigBytes = Uint8Array.from(b64urlDecode(sig), (c) => c.charCodeAt(0))
    const valid = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payload))
    if (!valid) return false
    const { role, exp } = JSON.parse(b64urlDecode(payload)) as { role: string; exp: number }
    if (role !== 'admin') return false
    if (exp < Math.floor(Date.now() / 1000)) return false
    return true
  } catch {
    return false
  }
}

export function hasAdminTokenFormat(token: string): boolean {
  return token.split('.').length === 2
}

export function verifyAdminPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD || ''
  if (!password) return false
  // Confronto a tempo costante. Niente uscita anticipata sulla lunghezza: diceva
  // quanto è lunga la password (revisione di sicurezza del 07/12/2026). Si scorre
  // sempre la stringa più lunga e la differenza di lunghezza entra nel risultato.
  // Niente node:crypto: questo file lo importa anche il middleware (runtime edge).
  const len = Math.max(input.length, password.length)
  let diff = input.length ^ password.length
  for (let i = 0; i < len; i++) {
    diff |= (input.charCodeAt(i) || 0) ^ (password.charCodeAt(i) || 0)
  }
  return diff === 0
}
