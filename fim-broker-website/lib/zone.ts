// Le pagine locali del sito ("broker assicurativo a ..."). Le usano il footer e le
// pagine stesse per linkarsi fra loro: una pagina che nessuno linka Google la tratta
// come isolata (Search Console, 12/12/2026: "assicurazioni latina" in quarta pagina).
// Una città nuova si aggiunge qui e in app/sitemap.ts.
// `prep` è la preposizione davanti al nome ("a Latina", "ad Aprilia"): davanti a
// vocale ci vuole "ad", e non si ricava in modo affidabile dal nome.
export const ZONE = [
  { citta: 'Cisterna di Latina', prep: 'a', slug: 'broker-assicurativo-cisterna-di-latina' },
  { citta: 'Latina', prep: 'a', slug: 'broker-assicurativo-latina' },
  { citta: 'Aprilia', prep: 'ad', slug: 'broker-assicurativo-aprilia' },
] as const

export type Zona = (typeof ZONE)[number]

export function zonaHref(zona: Zona): string {
  return `/${zona.slug}`
}

/** Le altre pagine locali, per i link "lavoriamo anche a ...". */
export function altreZone(slug: Zona['slug']): Zona[] {
  return ZONE.filter((z) => z.slug !== slug)
}
