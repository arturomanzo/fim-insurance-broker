// Coperture consigliate dal calcolatore rischi. Le usano la pagina e
// /api/calcolatore: la mail al cliente si scrive da qui, mai dai testi ricevuti
// nella richiesta, che chiunque può cambiare.
export type Profile = 'privato' | 'professionista' | 'pmi' | 'impresa'

export interface Copertura {
  nome: string
  priorita: 'urgente' | 'alta' | 'consigliata'
  motivo: string
  slug: string
}

const PROFILI: readonly string[] = ['privato', 'professionista', 'pmi', 'impresa']

export function isProfile(valore: string): valore is Profile {
  return PROFILI.includes(valore)
}

export function getCoperture(profile: Profile, settore: string | null, answers: Record<string, boolean>): Copertura[] {
  const res: Copertura[] = []

  if (profile === 'privato') {
    if (answers.casa) {
      res.push({ nome: 'Assicurazione Casa', priorita: 'urgente', motivo: 'Protegge il tuo immobile da incendio, furto e responsabilità civile del proprietario.', slug: 'casa' })
    }
    if (answers.carico) {
      res.push({ nome: 'Polizza Vita / Caso Morte', priorita: 'alta', motivo: 'Con familiari a carico, proteggere il reddito familiare è una priorità assoluta.', slug: 'vita' })
    }
    res.push({
      nome: 'RC Auto + Kasko',
      priorita: answers.auto ? 'alta' : 'consigliata',
      motivo: answers.auto
        ? "Usi l'auto per lavoro: verifica che la polizza includa l'uso professionale e non solo privato."
        : 'Ottimizza costo e copertura della tua polizza auto confrontando le offerte delle compagnie con cui lavoriamo.',
      slug: 'auto',
    })
    res.push({ nome: 'Assicurazione Salute', priorita: 'consigliata', motivo: "Accesso rapido a visite specialistiche e cure private, senza lunghe liste d'attesa del SSN.", slug: 'salute' })
  }

  if (profile === 'professionista') {
    res.push({
      nome: 'RC Professionale',
      priorita: !answers.rc ? 'urgente' : 'alta',
      motivo: !answers.rc
        ? 'Non hai una RC professionale attiva: è obbligatoria per molte categorie e protegge il tuo patrimonio personale da richieste di risarcimento.'
        : 'Ottimizza massimali e condizioni della tua RC professionale in base al volume di attività.',
      slug: 'aziendali',
    })
    if (answers.dati) {
      res.push({ nome: 'Polizza Cyber & Privacy', priorita: 'alta', motivo: 'Tratti dati sensibili: sei esposto a rischi GDPR e data breach. La cyber insurance copre sanzioni, ripristino dati e danni ai clienti.', slug: 'aziendali' })
    }
    res.push({ nome: 'Tutela Legale Professionale', priorita: 'consigliata', motivo: 'Copre le spese legali in caso di controversie con clienti, fornitori o autorità di vigilanza.', slug: 'aziendali' })
    res.push({ nome: 'Vita Caso Morte', priorita: 'consigliata', motivo: 'Se la famiglia vive del tuo reddito, in caso di decesso un capitale le dà il tempo di riorganizzarsi.', slug: 'vita' })
  }

  if (profile === 'pmi') {
    res.push({
      nome: 'RC Impresa / RC Prodotti',
      priorita: !answers.coperture ? 'urgente' : 'alta',
      motivo: !answers.coperture
        ? "Non hai coperture aziendali: la RC impresa è il primo passo per tutelare l'attività da danni causati a terzi."
        : 'Verifica che la RC copra adeguatamente tutti i prodotti e servizi erogati.',
      slug: 'aziendali',
    })
    res.push({ nome: 'All Risk Aziendale (Property)', priorita: 'alta', motivo: 'Protegge locali, macchinari, attrezzature e merci da incendio, furto e danni accidentali.', slug: 'aziendali' })
    if (settore === 'Tecnologia / IT' || settore === 'Servizi Professionali') {
      res.push({ nome: 'Cyber Risk Insurance', priorita: 'alta', motivo: 'Nel tuo settore il rischio informatico è elevato. La cyber insurance è diventata imprescindibile per le PMI digitali.', slug: 'aziendali' })
    }
    if (answers.veicoli) {
      res.push({ nome: 'Flotta Aziendale', priorita: 'alta', motivo: 'Una polizza flotta unica ottimizza i costi e semplifica la gestione di tutti i veicoli aziendali.', slug: 'auto' })
    }
    if (answers.dipendenti) {
      res.push({ nome: 'Welfare & Salute Dipendenti', priorita: 'consigliata', motivo: 'Polizze sanitarie e infortuni per i dipendenti: benefit molto apprezzato e fiscalmente agevolato.', slug: 'salute' })
    }
  }

  if (profile === 'impresa') {
    res.push({ nome: 'Programma Assicurativo Integrato', priorita: 'urgente', motivo: "Un'impresa strutturata necessita di un programma coordinato: property, liability, D&O, cyber, fleet.", slug: 'aziendali' })
    if (answers.dati) {
      res.push({ nome: 'Cyber Insurance Enterprise', priorita: 'urgente', motivo: 'Gestisci dati digitali: il rischio cyber è classificato come top risk globale per le imprese. La copertura deve essere adeguata alla scala.', slug: 'aziendali' })
    }
    res.push({ nome: 'D&O (Directors & Officers)', priorita: 'alta', motivo: 'Protegge dirigenti e amministratori da responsabilità personali per decisioni aziendali e nei confronti di azionisti/terzi.', slug: 'aziendali' })
    if (answers.sedi) {
      res.push({ nome: 'All Risk Property Multi-Sede', priorita: 'alta', motivo: 'Con più sedi, una polizza centralizzata garantisce copertura coerente e riduce i costi complessivi.', slug: 'aziendali' })
    }
    res.push({ nome: 'Welfare & Benefits Aziendali', priorita: 'consigliata', motivo: "Coperture sanitarie, infortuni e vita per i dipendenti: fattore chiave nell'attrarre e trattenere talenti.", slug: 'salute' })
  }

  return res
}
