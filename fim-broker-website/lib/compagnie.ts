/**
 * Elenco delle imprese di assicurazione con cui FIM Insurance Broker opera.
 *
 * Non è solo materiale di marketing: la Sezione IV del MUP (Allegato 3 al
 * Reg. IVASS 40/2018) impone al distributore che NON opera in regime di
 * esclusiva di comunicare al contraente la denominazione delle imprese di cui
 * distribuisce i contratti. La norma consente di assolvere l'obbligo con la
 * pubblicazione sul proprio sito, dandone avviso nel Modulo — che è
 * esattamente quello che fa /trasparenza.
 *
 * Fonte di verità unica: aggiornare QUI, non nelle singole pagine.
 * ⚠️ Dalbogg non è più operativa: non va reinserita.
 * ⚠️ WAKAM: riammessa il 29/10/2026 (comunicato IVASS), canale FIM da confermare.
 *    Resta fuori dall'elenco, anche se nel gestionale ha ancora polizze in corso,
 *    finché il canale non conferma per iscritto e Arturo non dà l'ok. Se si torna
 *    a distribuirla va aggiunta qui, da dove la legge la Sezione IV del MUP.
 */

export type TipoRapporto = 'accordo-diretto' | 'collaborazione-agenzia' | 'partner-prodotto'

export const RAPPORTO_LABELS: Record<TipoRapporto, string> = {
  // Mai «mandato»: il mandato al broker lo dà il cliente, non la compagnia.
  'accordo-diretto': 'Accordo diretto di collaborazione',
  'collaborazione-agenzia': 'Collaborazione tramite agenzia',
  'partner-prodotto': 'Partner per prodotto',
}

export interface Compagnia {
  name: string
  rapporto: TipoRapporto
  /** Dettaglio operativo, mostrato per le collaborazioni orizzontali. */
  note?: string
}

// Aggiunto il 23/12/2026: X Underwriting (accordo del 04/11/2026).
// Coface resta fuori finché non c'è l'accordo scritto con l'agenzia di Roma
// (Reg. IVASS 40/2018, art. 42, c. 4): decisione di Arturo del 23/12/2026.
// Rivisto il 24/10/2026 sulle polizze in corso nel gestionale e sui rapporti
// confermati da Arturo. Prima e AEC sono intermediari: la nota nomina le imprese
// che stanno dietro, perché il MUP chiede la denominazione delle imprese.
// Usciti perché senza polizze: Zurich, Groupama, Cattolica, Reale Mutua, Aviva, Ergo, SACE.
export const COMPAGNIE: readonly Compagnia[] = [
  { name: 'Allianz', rapporto: 'collaborazione-agenzia', note: 'Agenzia di Velletri' },
  { name: 'Bene Assicurazioni', rapporto: 'collaborazione-agenzia', note: 'Agenzia di Velletri' },
  { name: 'HDI', rapporto: 'collaborazione-agenzia', note: 'Agenzia di Genzano di Roma' },
  { name: 'Generali', rapporto: 'collaborazione-agenzia', note: 'Agenzia di Latina' },
  { name: 'AXA', rapporto: 'collaborazione-agenzia', note: 'Agenzia di Nettuno' },
  { name: 'Prima Assicurazioni', rapporto: 'accordo-diretto', note: 'imprese Great Lakes Insurance SE e Triglav' },
  { name: 'Allianz Direct', rapporto: 'accordo-diretto' },
  { name: 'DUAL Italia', rapporto: 'accordo-diretto', note: 'impresa Arch Insurance' },
  { name: 'Roland Italia', rapporto: 'accordo-diretto' },
  { name: 'AEC Underwriting', rapporto: 'accordo-diretto', note: "imprese Accelerant e Lloyd's" },
  { name: 'MetLife', rapporto: 'accordo-diretto' },
  { name: 'X Underwriting', rapporto: 'accordo-diretto', note: 'impresa Markel Insurance SE' },
  { name: 'Unipol', rapporto: 'partner-prodotto' },
] as const

/** Solo i nomi, per le vetrine marketing (es. TrustedBrands in home). */
export const COMPAGNIE_NOMI = COMPAGNIE.map((c) => c.name)

/**
 * Quanti sono i rapporti in elenco. È l'unico numero di compagnie che il sito può
 * pubblicare: si aggiorna da solo e chi legge lo può contare in /trasparenza.
 */
export const COMPAGNIE_NUMERO = String(COMPAGNIE.length)

/** Imprese distribuite in collaborazione orizzontale con altri intermediari RUI. */
export const COMPAGNIE_COLLABORAZIONE = COMPAGNIE.filter(
  (c) => c.rapporto === 'collaborazione-agenzia',
)
