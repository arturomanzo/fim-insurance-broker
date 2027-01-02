import { createHash, timingSafeEqual } from 'node:crypto'

// Confronto di segreti a tempo costante, come `secretsMatch` del gestionale.
// Un `!==` su una stringa esce al primo carattere diverso: il tempo di risposta
// racconta quanti caratteri sono giusti. Qui si confrontano i digest SHA-256, che
// hanno sempre 32 byte, così non trapela nemmeno la lunghezza.
// Solo runtime Node (usa node:crypto): non importarlo dal middleware.
export function secretsMatch(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false // segreto non configurato = nessun accesso
  const ha = createHash('sha256').update(a).digest()
  const hb = createHash('sha256').update(b).digest()
  return timingSafeEqual(ha, hb)
}

/** `Authorization: Bearer <CRON_SECRET>` controllato a tempo costante. */
export function cronAutorizzato(authorization: string | null | undefined, cronSecret: string | null | undefined): boolean {
  if (!cronSecret) return false
  return secretsMatch(authorization ?? '', `Bearer ${cronSecret}`)
}
