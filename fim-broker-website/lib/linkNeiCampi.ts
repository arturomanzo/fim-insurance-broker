// Link dove non ne serve nessuno: nel nome e nell'oggetto del modulo contatti.
// Dal 27/12/2026 un bot ci scriveva un link truffa con l'email di un estraneo,
// a cui arrivava la nostra conferma («Gentile <link>»). Nel messaggio i link
// restano ammessi: un cliente può citare una pagina.
const LINK = /https?:|:\/\/|\bwww\.|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\/\S/i

/** Vero se il testo contiene un indirizzo web. «Rossi S.r.l.» e «Ditta.it» no. */
export function contieneLink(testo: string): boolean {
  return LINK.test(testo.normalize('NFKC'))
}

/** Risposta dei moduli quando il link sta nel nome. */
export const ERRORE_LINK_NEL_NOME = 'Togli il link dal nome.'
