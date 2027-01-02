import type { Metadata } from 'next'
import { SCADENZE_CATASTROFALE, CONSEGUENZA_CATASTROFALE } from '@/lib/catastrofale'
import Link from 'next/link'
import { OG_BASE } from '@/lib/seo'
import FaqSection from '@/components/ui/FaqSection'
import { guidaPmiFaq } from '@/lib/faq/guida-pmi'
import { Icona } from '@/components/icons/TettoIcons'
import {
  ALLERTA,
  BILANCIA,
  CASCO,
  COMPUTER,
  ELENCO,
  FIAMMA,
  FURGONE,
  IDEA,
  PAUSA,
  SPUNTA,
  TELEFONO,
} from '@/lib/icone'

export const metadata: Metadata = {
  title: 'Guida Completa alle Assicurazioni per PMI',
  description:
    'Assicurazioni per PMI e artigiani: polizze obbligatorie, coperture settore per settore, massimali, cosa pesa sul premio e checklist dei rischi.',
  alternates: { canonical: '/risorse/guida-pmi' },
  openGraph: {
    ...OG_BASE,
    url: '/risorse/guida-pmi',
    type: 'article',
    images: [{ url: '/api/og?title=Guida+PMI&tag=Risorse&sub=Polizze+obbligatorie%2C+massimali%2C+premi+e+checklist+dei+rischi+per+artigiani+e+PMI.', width: 1200, height: 630 }],
  },
  twitter: {
    images: ['/api/og?title=Guida+PMI&tag=Risorse&sub=Polizze+obbligatorie%2C+massimali%2C+premi+e+checklist+dei+rischi+per+artigiani+e+PMI.'],
  },
}

const sections = [
  {
    id: 'intro',
    number: '01',
    title: "Perché un'impresa ha bisogno di assicurarsi",
  },
  {
    id: 'obbligatorie',
    number: '02',
    title: 'Le assicurazioni obbligatorie per i datori di lavoro',
  },
  {
    id: 'consigliate',
    number: '03',
    title: 'Le coperture essenziali (non obbligatorie ma necessarie)',
  },
  {
    id: 'massimali',
    number: '04',
    title: 'Come scegliere i massimali giusti',
  },
  {
    id: 'sinistri',
    number: '05',
    title: 'Come funziona la gestione di un sinistro',
  },
  {
    id: 'prezzi',
    number: '06',
    title: 'Cosa fa variare il premio delle polizze principali',
  },
  {
    id: 'settori',
    number: '07',
    title: 'Le coperture, settore per settore',
  },
  {
    id: 'checklist',
    number: '08',
    title: 'Checklist dei rischi per PMI italiane',
  },
]

// Dall'ex Osservatorio PMI (/risorse/osservatorio-pmi, ora reindirizzato qui).
// Niente fasce di premio (decisione di Arturo, 26/10/2026): erano valori di
// orientamento, non misurati, e un numero pubblicato si legge come un'offerta.
const settori = [
  { settore: 'Edilizia e costruzioni', href: '/soluzioni/settori/edilizia', coperture: 'RC, CAR, infortuni, postuma', pesa: 'cantieri aperti, subappalti, tipo di lavori', rischio: 'alto' },
  { settore: 'Manifatturiero e industria', href: '/soluzioni/settori/manifatturiero', coperture: 'RC prodotti, all risk, interruzione di esercizio', pesa: 'valore di impianti e macchinari, mercati di vendita, protezioni antincendio', rischio: 'alto' },
  { settore: 'Ristorazione e hotellerie', coperture: 'RC verso i clienti, incendio, furto', pesa: 'superficie, coperti o camere, impianti di cucina', rischio: 'medio' },
  { settore: 'Commercio al dettaglio', coperture: 'RC, furto, incendio', pesa: 'valore delle merci, zona, sistemi antifurto', rischio: 'medio' },
  { settore: 'IT e servizi digitali', coperture: 'RC professionale, cyber', pesa: 'dati trattati, clienti serviti, misure di sicurezza', rischio: 'medio-alto' },
  { settore: 'Studi professionali', href: '/soluzioni/professionisti', coperture: 'RC professionale, cyber, tutela legale', pesa: 'categoria, fatturato, massimale, retroattività', rischio: 'medio' },
  { settore: 'Trasporti e logistica', href: '/soluzioni/flotta-aziendale', coperture: 'RC vettoriale, flotta, merci trasportate', pesa: 'numero di mezzi, tratte, valore delle merci', rischio: 'alto' },
  { settore: 'Sanità privata', href: '/soluzioni/settori/medico', coperture: 'RC sanitaria, cyber, tutela legale', pesa: 'specialità, volume di prestazioni, dati sanitari', rischio: 'alto' },
]

const COLORI_RISCHIO: Record<string, string> = {
  medio: 'bg-yellow-100 text-yellow-800',
  'medio-alto': 'bg-orange-100 text-orange-800',
  alto: 'bg-red-100 text-red-800',
}

const dimensioni = [
  { taglia: 'Da 1 a 4 dipendenti', nota: 'RC e tutela di base: spesso basta una multirischio ben costruita.' },
  { taglia: 'Da 5 a 19', nota: 'RC, all risk e cyber. Con i dipendenti entrano gli infortuni.' },
  { taglia: 'Da 20 a 49', nota: 'Pacchetto completo: conviene un programma unico con le scadenze allineate.' },
  { taglia: 'Da 50 a 249', nota: 'Programma integrato, con analisi dei rischi e polizze dedicate.' },
]

export default function GuidaPmiPage() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary py-14 md:py-20 text-white">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/80">Guida PMI</span>
          </div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-4 py-1.5 text-sm font-semibold mb-5 text-accent-light">
              <Icona forma={ELENCO} size={16} />
              Guida gratuita
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
              Guida Completa alle<br />Assicurazioni per PMI
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-6">
              Tutto quello che artigiani, commercianti, PMI e professionisti devono sapere
              sulle assicurazioni — spiegato in modo chiaro, senza gergo tecnico.
            </p>
            <div className="flex flex-wrap gap-4 text-white/70 text-sm">
              <span><Icona forma={SPUNTA} size={18} className="inline-block align-[-0.15em] mr-2" />Cosa fa variare il premio</span>
              <span><Icona forma={SPUNTA} size={18} className="inline-block align-[-0.15em] mr-2" />Normativa italiana</span>
              <span><Icona forma={SPUNTA} size={18} className="inline-block align-[-0.15em] mr-2" />Checklist dei rischi</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* Sidebar — indice */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-gray-50 rounded-2xl p-6 border border-gray-200">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Indice</p>
              <nav className="space-y-2">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="flex items-start gap-2 text-sm text-gray-600 hover:text-primary transition-colors group"
                  >
                    <span className="text-accent-cta font-black text-xs mt-0.5 flex-shrink-0">{s.number}</span>
                    <span className="group-hover:underline leading-tight">{s.title}</span>
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-gray-200">
                <Link href="/preventivo" className="btn-primary w-full text-center text-sm py-3 block">
                  Preventivo gratuito
                </Link>
                <a href="tel:+390696883381" className="mt-2 text-center text-sm text-gray-500 hover:text-primary block">
                  <Icona forma={TELEFONO} size={16} className="inline-block align-[-0.15em] mr-2" />
                  06 96883381
                </a>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-3 prose prose-gray max-w-none">

            {/* 01 */}
            <section id="intro" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">01</span>
                <h2 className="text-2xl font-black text-primary m-0">Perché un&apos;impresa ha bisogno di assicurarsi</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                In Italia molte PMI scoprono di essere sottoassicurate solo quando arriva il sinistro.
                Il risultato: quando accade un sinistro rilevante (incendio, infortunio grave, contestazione di un cliente),
                l&apos;impresa si trova a dover far fronte a costi che possono arrivare a centinaia di migliaia di euro.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Le assicurazioni non sono un costo inutile: sono il meccanismo che trasferisce il rischio dall&apos;imprenditore
                alla compagnia assicurativa, in cambio di un premio annuale certo e relativamente contenuto.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 not-prose mb-4">
                <p className="text-blue-800 text-sm font-semibold mb-2"><Icona forma={IDEA} size={16} className="inline-block align-[-0.15em] mr-2" />Il concetto chiave</p>
                <p className="text-blue-700 text-sm leading-relaxed">
                  Un incendio nel capannone può costare centinaia di migliaia di euro. La polizza all-risk costa una frazione di quella cifra.
                  La logica è semplice: paghi una piccola certezza per evitare una grande incertezza.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <strong>Il ruolo del broker assicurativo</strong> — a differenza di un agente che rappresenta una sola compagnia,
                il broker (come FIM) è un consulente indipendente che lavora nell&apos;interesse del cliente.
                Confronta le offerte delle compagnie del mercato, negozia le condizioni e ti assiste nei sinistri.
                È pagato con una provvigione compresa nel premio.
              </p>
            </section>

            {/* 02 */}
            <section id="obbligatorie" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">02</span>
                <h2 className="text-2xl font-black text-primary m-0">Le assicurazioni obbligatorie</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Queste coperture sono imposte dalla legge. Operare senza di esse espone a sanzioni amministrative e penali.
              </p>
              <div className="space-y-4 not-prose mb-6">
                {[
                  {
                    name: 'INAIL — Infortuni sul Lavoro',
                    law: 'D.P.R. 1124/1965',
                    who: 'Tutti i datori di lavoro con dipendenti',
                    desc: "Copre infortuni sul lavoro e malattie professionali. L'INAIL gestisce direttamente la copertura: l'imprenditore versa i contributi periodicamente. Attenzione: l'INAIL copre solo una parte dell'esposizione — vedi sezione 3.",
                  },
                  {
                    name: 'RC Auto — Responsabilità Civile Autoveicoli',
                    law: 'D.Lgs. 209/2005, art. 122',
                    who: 'Chi fa circolare un veicolo a motore',
                    desc: 'Obbligatoria per i veicoli a motore, compresi quelli aziendali. Non copre i danni al proprio veicolo.',
                  },
                  {
                    name: 'RC Professionale',
                    law: 'D.P.R. 137/2012 e altre norme di categoria',
                    who: 'Avvocati, ingegneri, architetti, medici, commercialisti, ecc.',
                    desc: 'Obbligatoria per la maggior parte delle professioni ordinistiche. Copre i danni causati ai clienti per errori, omissioni o negligenze professionali.',
                  },
                  {
                    name: 'Assicurazione Catastrofi Naturali per Imprese',
                    law: 'L. 213/2023, art. 1 co. 101-111',
                    who: 'Tutte le imprese con immobili/macchinari iscritti a bilancio, escluse le agricole',
                    desc: `Obbligo scattato a scaglioni, ${SCADENZE_CATASTROFALE}: oggi vale per tutte. Per chi non è in regola ${CONSEGUENZA_CATASTROFALE}.`,
                    urgent: true,
                  },
                ].map((item) => (
                  <div key={item.name} className={`border rounded-xl p-5 ${item.urgent ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'}`}>
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className={`font-bold text-lg m-0 ${item.urgent ? 'text-red-800' : 'text-primary'}`}>{item.name}</h3>
                      {item.urgent && (
                        <span className="text-xs font-bold bg-red-600 text-white px-2.5 py-1 rounded-full">OBBLIGO DAL 2025</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-2">Riferimento normativo: <code className="bg-gray-100 px-1.5 py-0.5 rounded">{item.law}</code></p>
                    <p className="text-xs font-semibold text-gray-600 mb-2">Chi è obbligato: {item.who}</p>
                    <p className="text-sm text-gray-600 leading-relaxed m-0">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03 */}
            <section id="consigliate" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">03</span>
                <h2 className="text-2xl font-black text-primary m-0">Le coperture essenziali (non obbligatorie ma necessarie)</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Non obbligatorie per legge, ma indispensabili nella pratica. Queste polizze coprono i rischi che, se non gestiti, portano molte PMI a chiudere.
              </p>
              <div className="not-prose space-y-4">
                {[
                  {
                    icon: FIAMMA,
                    name: 'All-risk Sede, Capannone e Macchinari',
                    priority: 'Alta',
                    desc: 'Copre la struttura fisica (muri, impianti, tetto), le attrezzature e le scorte da incendio, furto, allagamento ed eventi atmosferici. Include spesso l\'interruzione di esercizio. È la polizza che più frequentemente salva le PMI.',
                  },
                  {
                    icon: BILANCIA,
                    name: 'RC Impresa (Responsabilità Civile verso Terzi)',
                    priority: 'Alta',
                    desc: "Copre i danni causati a terzi nell'esercizio dell'attività: un cliente che si fa male, un prodotto difettoso, danni causati da dipendenti durante il lavoro. Senza questa polizza, un singolo sinistro grave può azzerare il patrimonio aziendale.",
                  },
                  {
                    icon: CASCO,
                    name: 'Infortuni Dipendenti (Integrativa INAIL)',
                    priority: 'Alta per datori di lavoro',
                    desc: "L'INAIL copre solo parte degli infortuni e con limiti significativi. La polizza integrativa colma il gap: indennità dal primo giorno, rimborso spese mediche private, capitali aggiuntivi per invalidità grave. Sempre più richiesta nei contratti collettivi.",
                  },
                  {
                    icon: COMPUTER,
                    name: 'Cyber Risk',
                    priority: 'Media-Alta',
                    desc: "Un ransomware blocca i tuoi sistemi. Dati dei clienti rubati. Sanzioni GDPR. La cyber risk copre i costi di ripristino IT, le spese legali e la gestione della crisi; le sanzioni del Garante in genere restano all'azienda. Non è più solo per le grandi aziende: le PMI sono un bersaglio frequente, perché spesso sono meno protette.",
                  },
                  {
                    icon: PAUSA,
                    name: 'Interruzione di Esercizio',
                    priority: 'Media',
                    desc: "Se un sinistro (incendio, alluvione) blocca la produzione, questa polizza copre il mancato guadagno durante il periodo di fermo. È spesso inclusa nella polizza all-risk. Senza di essa, l'impresa deve far fronte alle spese fisse (affitti, stipendi) senza incassi.",
                  },
                  {
                    icon: FURGONE,
                    name: 'Merci in Transito',
                    priority: 'Media',
                    desc: "Copre le merci durante il trasporto, sia con mezzi propri che attraverso corrieri terzi. Un danno alle merci in consegna può significare perdere il cliente e pagare il risarcimento. Il corriere ha una responsabilità limitata per legge.",
                  },
                ].map((item) => (
                  <div key={item.name} className="flex items-start gap-4 bg-white border border-gray-200 rounded-xl p-5">
                    <Icona forma={item.icon} size={48} className="text-primary" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <h3 className="font-bold text-primary m-0 text-base">{item.name}</h3>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          item.priority.startsWith('Alta') ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          Priorità {item.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed m-0">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 */}
            <section id="massimali" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">04</span>
                <h2 className="text-2xl font-black text-primary m-0">Come scegliere i massimali giusti</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Il massimale è l&apos;importo massimo che la compagnia pagherà in caso di sinistro. Sceglierlo bene conta più di quanto sembri:
                un massimale troppo basso lascia scoperti i rischi maggiori; uno troppo alto aumenta inutilmente il premio.
              </p>
              <div className="not-prose bg-amber-50 border border-amber-200 rounded-xl p-5 mb-5">
                <p className="text-amber-800 text-sm font-semibold mb-2"><Icona forma={ALLERTA} size={16} className="inline-block align-[-0.15em] mr-2" />Il rischio della sottoassicurazione</p>
                <p className="text-amber-700 text-sm leading-relaxed m-0">
                  Se assicuri macchinari che valgono 200.000€ per soli 100.000€, in caso di sinistro totale riceverai solo il 50% del danno reale.
                  Questo principio — chiamato &ldquo;regola proporzionale&rdquo; — si applica anche ai sinistri parziali.
                  Un sinistro da 40.000€ verrebbe rimborsato solo 20.000€.
                </p>
              </div>
              <div className="not-prose space-y-3">
                {[
                  { polizza: 'RC Impresa', regola: 'Minimo 1M€. Per attività con molto pubblico (negozi, ristoranti) o prodotti complessi, considera 2-5M€.' },
                  { polizza: 'All-risk sede e macchinari', regola: 'Deve corrispondere al valore di ricostruzione/sostituzione a nuovo, non al valore di mercato. Aggiorna ogni 2-3 anni per tenere conto dell\'inflazione.' },
                  { polizza: 'RC Professionale', regola: 'Dipende dal fatturato e dal tipo di attività. Per consulenti e professionisti: minimo 500.000€. Per chi lavora su grandi progetti: 1-5M€.' },
                  { polizza: 'Cyber Risk', regola: 'Considera i costi di ripristino IT, il fermo e le richieste di risarcimento dei clienti. Minimo 250.000€ per PMI; 1M€+ per chi gestisce molti dati sensibili.' },
                ].map((item) => (
                  <div key={item.polizza} className="flex gap-3 bg-white border border-gray-200 rounded-lg p-4">
                    <span className="text-accent font-black flex-shrink-0">→</span>
                    <div>
                      <span className="font-bold text-primary text-sm">{item.polizza}: </span>
                      <span className="text-gray-600 text-sm">{item.regola}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 05 */}
            <section id="sinistri" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">05</span>
                <h2 className="text-2xl font-black text-primary m-0">Come funziona la gestione di un sinistro</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Conoscere il processo prima che accada un sinistro fa la differenza tra un rimborso rapido e anni di contenzioso.
              </p>
              <div className="not-prose space-y-4">
                {[
                  { step: '1', title: 'Denuncia immediata alla compagnia', desc: "Hai l'obbligo contrattuale di denunciare il sinistro entro i termini indicati in polizza (spesso 3-5 giorni). Il ritardo può ridurre o annullare il rimborso. Con FIM hai un numero dedicato per le emergenze." },
                  { step: '2', title: 'Documentazione del danno', desc: "Fotografa tutto prima di rimuovere o riparare. Raccogli fatture, preventivi di riparazione, inventari delle merci danneggiate. Più documentazione hai, più veloce e completo sarà il rimborso." },
                  { step: '3', title: 'Perizia della compagnia', desc: "La compagnia nomina un perito per valutare il danno. Hai il diritto di nominare il tuo perito (controperizia) se non sei d'accordo con la valutazione. FIM ti assiste in questa fase." },
                  { step: '4', title: 'Liquidazione', desc: "Dopo la perizia, la compagnia propone un importo di liquidazione. Prima di accettarlo, controlla che corrisponda alle garanzie, alle franchigie e agli scoperti scritti in polizza. I tempi dipendono dal danno, dalla perizia e dai documenti: se mancano, la pratica si ferma." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 bg-white border border-gray-200 rounded-xl p-5">
                    <span className="w-8 h-8 rounded-full bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">{item.step}</span>
                    <div>
                      <h3 className="font-bold text-primary mb-1 m-0">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed m-0">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 mt-5 not-prose">
                <p className="text-primary text-sm font-semibold mb-1">Cosa fa FIM quando c&apos;è un sinistro</p>
                <p className="text-gray-600 text-sm leading-relaxed m-0">
                  Controlliamo la denuncia prima che parta, ti diciamo quali documenti servono e seguiamo la pratica con la compagnia fino alla risposta. Se la proposta non torna con quello che c&apos;è scritto in polizza, lo facciamo presente. L&apos;importo dipende dal contratto e dalla perizia: non possiamo garantirlo.
                </p>
              </div>
            </section>

            {/* 06 */}
            <section id="prezzi" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">06</span>
                <h2 className="text-2xl font-black text-primary m-0">Cosa fa variare il premio</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Il premio lo calcola la compagnia sui dati della singola impresa, per questo qui non trovi una tabella di prezzi.
                Trovi le voci che pesano di più, polizza per polizza: sono le informazioni da tenere pronte quando chiedi un preventivo.
              </p>
              <div className="not-prose overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="text-left p-3 rounded-tl-lg font-semibold">Polizza</th>
                      <th className="text-left p-3 rounded-tr-lg font-semibold">Cosa pesa sul premio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'RC Impresa', fattori: 'settore, fatturato, massimale, sinistri passati' },
                      { name: 'All-risk sede e macchinari', fattori: 'valori assicurati, tipo di edificio, protezioni antincendio e antifurto' },
                      { name: 'RC Professionale', fattori: 'categoria professionale, fatturato, massimale, retroattività' },
                      { name: 'Infortuni dipendenti', fattori: 'mansioni, numero di addetti, somme assicurate' },
                      { name: 'Flotta aziendale', fattori: 'numero e tipo di veicoli, uso, sinistri passati' },
                      { name: 'Cyber Risk', fattori: 'fatturato, settore, dati trattati, misure di sicurezza' },
                      { name: 'Merci in transito', fattori: 'valore delle merci, tragitti, mezzi usati' },
                      { name: 'Catastrofi naturali', fattori: 'zona, valori assicurati, franchigia scelta' },
                    ].map((row, i) => (
                      <tr key={row.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-3 border-b border-gray-100 text-gray-700 font-medium">{row.name}</td>
                        <td className="p-3 border-b border-gray-100 text-gray-600">{row.fattori}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-3 not-prose">
                Il numero che conta è il preventivo sui tuoi dati reali, con le offerte di più compagnie a confronto.
              </p>
            </section>

            {/* 07 */}
            <section id="settori" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">07</span>
                <h2 className="text-2xl font-black text-primary m-0">Le coperture, settore per settore</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Per un&apos;impresa con 5-20 dipendenti: le coperture da guardare per prime in ogni settore e le voci che la compagnia pesa quando calcola il premio.
              </p>
              <div className="not-prose overflow-x-auto">
                <table className="w-full min-w-[40rem] text-sm border-collapse">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="text-left p-3 rounded-tl-lg font-semibold">Settore</th>
                      <th className="text-left p-3 font-semibold">Coperture chiave</th>
                      <th className="text-left p-3 font-semibold">Cosa pesa sul premio</th>
                      <th className="text-left p-3 rounded-tr-lg font-semibold">Rischio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {settori.map((row, i) => (
                      <tr key={row.settore} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-3 border-b border-gray-100 text-primary font-semibold">
                          {row.href ? <Link href={row.href} className="underline">{row.settore}</Link> : row.settore}
                        </td>
                        <td className="p-3 border-b border-gray-100 text-gray-700">{row.coperture}</td>
                        <td className="p-3 border-b border-gray-100 text-gray-600">{row.pesa}</td>
                        <td className="p-3 border-b border-gray-100">
                          <span className={`inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-xs font-semibold ${COLORI_RISCHIO[row.rischio]}`}>{row.rischio}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500 mt-3 mb-8 not-prose">
                La catastrofale non è in tabella perché l&apos;obbligo vale in ogni settore, con la sola eccezione delle imprese agricole: la trovi fra le obbligatorie, nella sezione 02.
              </p>
              <h3 className="text-lg font-bold text-primary mb-3">Cosa cambia con le dimensioni</h3>
              <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dimensioni.map((d) => (
                  <div key={d.taglia} className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="font-bold text-primary text-sm mb-1">{d.taglia}</p>
                    <p className="text-sm text-gray-600 leading-relaxed m-0">{d.nota}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mt-5">
                Non sai da dove partire? Il <Link href="/calcolatore-rischi" className="text-primary font-semibold underline">calcolatore dei rischi</Link> ti dice quali coperture guardare per prime.
              </p>
            </section>

            {/* 08 */}
            <section id="checklist" className="mb-12 scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-primary text-white font-black text-sm flex items-center justify-center flex-shrink-0">08</span>
                <h2 className="text-2xl font-black text-primary m-0">Checklist dei rischi per PMI italiane</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-5">
                Usa questa checklist per verificare se la tua impresa è adeguatamente protetta. Per ogni punto senza spunta, valuta se il rischio è rilevante per la tua attività.
              </p>
              <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { category: 'Obblighi legali', items: ['Ho in regola i versamenti INAIL', 'Tutti i veicoli aziendali hanno RC auto', 'Ho la RC professionale (se categoria obbligata)', 'Ho valutato l\'obbligo catastrofi naturali 2025'] },
                  { category: 'Protezione sede e beni', items: ['La sede/capannone è assicurata contro incendio', 'I macchinari sono assicurati al valore di ricostruzione', 'Le scorte e le merci sono coperte', 'Ho copertura per interruzione di esercizio'] },
                  { category: 'Responsabilità verso terzi', items: ['Ho RC impresa per danni a clienti e terzi', 'Prodotto/servizio: ho RC prodotto se necessario', 'Ho tutela legale in caso di contestazioni', 'I dipendenti operando per mio conto sono coperti'] },
                  { category: 'Rischi digitali e personale', items: ['Ho valutato il rischio cyber per i miei dati', 'I dipendenti hanno copertura integrativa infortuni', 'Ho un piano di disaster recovery IT', 'Le merci in transito sono assicurate'] },
                ].map((group) => (
                  <div key={group.category} className="bg-white border border-gray-200 rounded-xl p-5">
                    <h3 className="font-bold text-primary text-sm mb-3">{group.category}</h3>
                    <ul className="space-y-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="w-4 h-4 border-2 border-gray-300 rounded flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <div className="not-prose mb-12">
              <FaqSection items={guidaPmiFaq.items} background="none" />
            </div>

            {/* CTA finale */}
            <div className="bg-primary rounded-2xl p-8 text-white not-prose">
              <h3 className="text-2xl font-black mb-3">Hai trovato lacune nella tua copertura?</h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                FIM Insurance Broker offre un&apos;analisi gratuita della tua copertura attuale.
                In 30 minuti identifichiamo i gap, confrontiamo le offerte delle compagnie e ti proponiamo la soluzione più adatta.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/prenota-consulenza" className="btn-primary px-6 py-3">
                  Prenota una consulenza
                </Link>
                <Link href="/preventivo" className="btn-outline-white px-6 py-3">
                  Richiedi preventivo
                </Link>
                <a href="tel:+390696883381" className="btn-outline-white px-6 py-3">
                  <Icona forma={TELEFONO} size={18} />
                  06 96883381
                </a>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}
