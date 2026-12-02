/**
 * Orientamento delle copertine del blog.
 *
 * Il sito mostra la copertina in riquadri orizzontali (16:9 nelle schede,
 * 21:9 in testa all'articolo) con object-cover al centro: una foto verticale
 * perde la parte alta, cioè quasi sempre i volti. Il 02/12/2026 l'articolo
 * sull'amministratore di condominio mostrava solo il mento della persona.
 *
 * Unsplash (imgix) restituisce le dimensioni originali con `?fm=json`, senza
 * scaricare la foto. Lo usano:
 * - generate-blog-post.mjs, per scartare le foto verticali quando sceglie;
 * - validate-blog.mjs, per bloccare una copertina verticale prima del commit.
 */

/** Larghezza/altezza minima: 4:3 = 1,33, 3:2 = 1,5. Sotto 1,25 è verticale o quasi quadrata. */
export const RAPPORTO_MINIMO = 1.25

/**
 * Foto verticali già pubblicate il cui ritaglio al centro è stato guardato a mano
 * il 02/12/2026 e regge (nessun volto tagliato). Una foto nuova non entra qui:
 * se ne sceglie una orizzontale.
 */
export const VERTICALI_VERIFICATE = new Set([
  'photo-1518780664697-55e3ad937233', // casetta rossa sul prato (affitti brevi)
  'photo-1545324418-cc1a3fa10c00', // facciata di condominio (guida condominio)
  'photo-1579684385127-1ef15d508118', // chirurghi visti dal basso (infortuni capofamiglia)
])

/** "https://images.unsplash.com/photo-123-abc?w=1200..." → "photo-123-abc" */
export function idFoto(url) {
  const m = /\/(photo-[0-9]+-[a-z0-9]+)/.exec(url || '')
  return m ? m[1] : null
}

/**
 * Dimensioni originali della foto, o null se Unsplash non risponde.
 * @param {string} url
 * @returns {Promise<{ larghezza: number, altezza: number } | null>}
 */
export async function misuraFoto(url, { timeoutMs = 10000 } = {}) {
  const base = (url || '').split('?')[0]
  if (!base.startsWith('https://images.unsplash.com/')) return null
  try {
    const res = await fetch(`${base}?fm=json`, { signal: AbortSignal.timeout(timeoutMs) })
    if (!res.ok) return null
    const meta = await res.json()
    const larghezza = Number(meta.PixelWidth)
    const altezza = Number(meta.PixelHeight)
    if (!larghezza || !altezza) return null
    return { larghezza, altezza }
  } catch {
    return null
  }
}

/**
 * @param {string} url
 * @returns {Promise<{ esito: 'ok' | 'verticale' | 'non-misurata', rapporto?: number }>}
 */
export async function controllaOrientamento(url) {
  const dim = await misuraFoto(url)
  if (!dim) return { esito: 'non-misurata' }
  const rapporto = dim.larghezza / dim.altezza
  if (rapporto >= RAPPORTO_MINIMO || VERTICALI_VERIFICATE.has(idFoto(url))) {
    return { esito: 'ok', rapporto }
  }
  return { esito: 'verticale', rapporto }
}
