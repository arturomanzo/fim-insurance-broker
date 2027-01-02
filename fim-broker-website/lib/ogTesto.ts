// I testi delle immagini di anteprima (/api/og, /api/og/linkedin).
// Il 26/11/2026 il post Facebook dell'articolo sugli infortuni degli artigiani è uscito
// con il titolo tagliato a «dove s» e il sottotitolo a «e co»: la rotta tagliava il titolo
// a 70 caratteri e la pagina del blog l'estratto a 90, a metà parola. 40 articoli su 56
// avevano il titolo più lungo di 70. Qui il taglio cade su uno spazio e chiude coi puntini,
// e solo oltre limiti che i titoli veri non raggiungono.

/** Il titolo più lungo che l'immagine regge (su tre righe al corpo più piccolo). */
export const MAX_TITOLO_OG = 130

/** Il sottotitolo: due righe, tre al massimo. */
export const MAX_SOTTOTITOLO_OG = 120

/**
 * Accorcia `testo` a `max` caratteri al massimo senza spezzare una parola:
 * taglia all'ultimo spazio e aggiunge «…». Un testo che ci sta torna intatto.
 */
export function tagliaTesto(testo: string, max: number): string {
  const t = testo.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const pezzo = t.slice(0, max - 1)
  const spazio = pezzo.lastIndexOf(' ')
  const base = spazio > max * 0.6 ? pezzo.slice(0, spazio) : pezzo
  return base.replace(/[\s,;:.\-–—]+$/, '') + '…'
}

/** Corpo del titolo in pixel: più è lungo, più è piccolo, così entra intero. */
export function corpoTitoloOg(titolo: string): number {
  if (titolo.length <= 45) return 54
  if (titolo.length <= 80) return 44
  return 38
}
