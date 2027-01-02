/**
 * Dipartimento Scuole — costanti condivise fra pagina, form e route.
 *
 * Il progetto scuole ha una casella propria: tutto ciò che arriva dal sito
 * per gli istituti scolastici va lì, non su info@. La casella è su Aruba,
 * attiva dal 21/08/2026.
 */

export const SCUOLE_EMAIL = 'dipartimentoscuole@fimbroker.it'
export const SCUOLE_PEC = 'fiminsurancebrokersas@pec.it'

export const SCUOLE_DOCS = {
  dieciDomande: {
    href: '/docs/scuole-dieci-domande.pdf',
    label: 'Dieci domande sulla polizza della vostra scuola',
    desc: 'La checklist in PDF, da compilare a matita e tenere in segreteria.',
  },
  brochure: {
    href: '/docs/scuole-la-scuola-e-i-suoi-rischi.pdf',
    label: 'La scuola e i suoi rischi',
    desc: 'Guida per Dirigenti Scolastici e Direttori S.G.A.: la mappa dei rischi, la norma, le scoperture, il metodo.',
  },
} as const

/**
 * Il modulo del Dipartimento Scuole ha due versioni (10/12/2026):
 * - `istituto`: check-up delle polizze della scuola, risposta all'istituto;
 * - `rc-patrimoniale`: check-up della polizza personale di colpa grave di
 *   Dirigente o D.S.G.A. La paga la persona, non la scuola: email personale,
 *   niente tipo di istituto, e la mail al Dipartimento lo dice nell'oggetto.
 * Arrivano tutte e due a dipartimentoscuole@ (app/api/scuole/route.ts).
 */
export type ModuloScuole = 'istituto' | 'rc-patrimoniale'

export function isModuloRcPatrimoniale(value: unknown): boolean {
  return value === 'rc-patrimoniale'
}

export const RUOLI = [
  { value: 'dirigente', label: 'Dirigente Scolastico' },
  { value: 'dsga', label: 'Direttore S.G.A.' },
  { value: 'segreteria', label: 'Assistente amministrativo / segreteria' },
  { value: 'docente', label: 'Docente o altro personale' },
  { value: 'altro', label: 'Altro' },
] as const

export const TIPI_ISTITUTO = [
  { value: 'comprensivo', label: 'Istituto comprensivo' },
  { value: 'superiore', label: 'Istituto superiore o liceo' },
  { value: 'paritaria', label: 'Scuola paritaria' },
  { value: 'altro', label: 'Altro (convitto, CPIA, ...)' },
] as const

export type RuoloValue = (typeof RUOLI)[number]['value']
export type TipoIstitutoValue = (typeof TIPI_ISTITUTO)[number]['value']

export const RUOLO_LABELS: Record<RuoloValue, string> = Object.fromEntries(
  RUOLI.map((r) => [r.value, r.label]),
) as Record<RuoloValue, string>

export const TIPO_ISTITUTO_LABELS: Record<TipoIstitutoValue, string> = Object.fromEntries(
  TIPI_ISTITUTO.map((t) => [t.value, t.label]),
) as Record<TipoIstitutoValue, string>

export function isValidRuolo(value: string): value is RuoloValue {
  return RUOLI.some((r) => r.value === value)
}

export function isValidTipoIstituto(value: string): value is TipoIstitutoValue {
  return TIPI_ISTITUTO.some((t) => t.value === value)
}


/**
 * Video del Dipartimento Scuole. Titolo e sottotitolo sono quelli forniti da
 * chi ha girato il video e vanno pubblicati così, senza cambiarli (mail del
 * 08/12/2026). Il file sta in public/videos, compresso per il web: la CSP del
 * sito ammette media solo dallo stesso dominio.
 */
export interface VideoScuola {
  id: string
  /** Etichetta fuori dal titolo, per le serie: «Parte 1 di 2» */
  parte?: string
  titolo: string
  /** Solo se fornito da chi ha girato il video */
  sottotitolo?: string
  src: string
  poster: string
  /** Durata ISO 8601, per lo schema VideoObject */
  durata: string
  pubblicato: string
  /** Pagina che ospita il video intero */
  pagina: string
  /** Video girato in verticale (9:16): si mostra stretto e centrato */
  verticale?: boolean
}

export const VIDEO_RC_PATRIMONIALE_ATTO_1: VideoScuola = {
  id: 'video-colpa-grave-2027',
  parte: 'Parte 1 di 2',
  titolo:
    'COLPA GRAVE, DAL 1° GENNAIO 2027: DS E DSGA SONO DAVVERO PROTETTI O LE LORO POLIZZE NASCONDONO NUOVE INSIDIE?',
  sottotitolo:
    'Polizze patrimoniali a confronto: quali offrono una tutela realmente efficace e quali clausole rischiano di trasformare una garanzia assicurativa in una falsa sicurezza?',
  src: '/videos/scuole-colpa-grave-2027-atto-1.mp4',
  poster: '/videos/scuole-colpa-grave-2027-atto-1.jpg',
  durata: 'PT4M28S',
  pubblicato: '2026-12-10',
  pagina: '/soluzioni/scuole/rc-patrimoniale-dirigente-dsga',
}

export const VIDEO_RC_PATRIMONIALE_ATTO_2: VideoScuola = {
  id: 'video-colpa-grave-2027-parte-2',
  parte: 'Parte 2 di 2',
  titolo:
    'SE SEI ISCRITTO A PIÙ SINDACATI E HAI SOTTOSCRITTO PIÙ POLIZZE PER LO STESSO RISCHIO, SEI DAVVERO PIÙ SICURO O RISCHI CHE SI ESCLUDANO A VICENDA, RITROVANDOTI SENZA LA TUTELA CHE CREDEVI DI AVERE?',
  src: '/videos/scuole-colpa-grave-2027-atto-2.mp4',
  poster: '/videos/scuole-colpa-grave-2027-atto-2.jpg',
  durata: 'PT3M',
  pubblicato: '2026-12-10',
  pagina: '/soluzioni/scuole/rc-patrimoniale-dirigente-dsga',
}

/** Atto II nella versione verticale mandata da RMSI il 16/12/2026, aggiunta sotto l'orizzontale */
export const VIDEO_RC_PATRIMONIALE_ATTO_2_VERTICALE: VideoScuola = {
  id: 'video-colpa-grave-2027-parte-2-verticale',
  parte: 'Parte 2 di 2 · versione verticale',
  titolo: VIDEO_RC_PATRIMONIALE_ATTO_2.titolo,
  src: '/videos/scuole-colpa-grave-2027-atto-2-verticale.mp4',
  poster: '/videos/scuole-colpa-grave-2027-atto-2-verticale.jpg',
  durata: 'PT2M52S',
  pubblicato: '2026-12-16',
  pagina: '/soluzioni/scuole/rc-patrimoniale-dirigente-dsga',
  verticale: true,
}

/** I video sulla RC patrimoniale, nell'ordine in cui vanno visti */
export const VIDEO_RC_PATRIMONIALE = [
  VIDEO_RC_PATRIMONIALE_ATTO_1,
  VIDEO_RC_PATRIMONIALE_ATTO_2,
  VIDEO_RC_PATRIMONIALE_ATTO_2_VERTICALE,
]

/**
 * Video sulle polizze scolastiche, mandati da RMSI il 21/12/2026 (mail «mettere
 * sul tuo sito in giornata I VIDEO» e «SECONDO VIDEO DA METTERE SUL SITO»).
 * Titoli e sottotitoli come scritti nelle mail, maiuscole comprese.
 */
export const VIDEO_POLIZZE_SCOLASTICHE_PARTE_1: VideoScuola = {
  id: 'video-polizze-scolastiche-parte-1',
  parte: 'Parte 1',
  titolo: 'POLIZZE SCOLASTICHE: ECCELLENTI IN APPARENZA, RISCHIOSE NELLE CLAUSOLE!',
  sottotitolo:
    'DS e DSGA, sapete davvero cosa avete sottoscritto? Nelle pieghe dei contratti potrebbero nascondersi insidie capaci di esporre il vostro patrimonio personale.',
  src: '/videos/scuole-polizze-scolastiche-parte-1.mp4',
  poster: '/videos/scuole-polizze-scolastiche-parte-1.jpg',
  durata: 'PT3M26S',
  pubblicato: '2026-12-21',
  pagina: '/soluzioni/scuole',
}

export const VIDEO_POLIZZE_SCOLASTICHE_PARTE_2: VideoScuola = {
  id: 'video-polizze-scolastiche-parte-2',
  parte: 'Parte 2',
  titolo:
    'POLIZZE SCOLASTICHE DA 6/7 EURO: E SE, OLTRE A COSTARE POCO, VALGONO ANCORA MENO PERCHÉ SONO VUOTE DI GARANZIE?',
  sottotitolo: 'SAREBBE CORRETTO PER LA POPOLAZIONE SCOLASTICA CHE PAGA IL PREMIO?\nGuarda cosa abbiamo scoperto',
  src: '/videos/scuole-polizze-scolastiche-parte-2.mp4',
  poster: '/videos/scuole-polizze-scolastiche-parte-2.jpg',
  durata: 'PT9M33S',
  pubblicato: '2026-12-21',
  pagina: '/soluzioni/scuole',
}

/** I video sulle polizze scolastiche, nell'ordine in cui vanno visti */
export const VIDEO_POLIZZE_SCOLASTICHE = [VIDEO_POLIZZE_SCOLASTICHE_PARTE_1, VIDEO_POLIZZE_SCOLASTICHE_PARTE_2]
