// Controlla che nel sito non tornino prezzi e promesse (decisione di Arturo,
// 25/10/2026) — `npm test`. Il premio lo calcola la compagnia: un "da 250€/anno",
// un "al miglior prezzo" o una "risposta garantita" sono impegni che nessuno ha
// verificato, e sul sito di un intermediario sono materiale IVASS.
// Se un caso legittimo finisce qui dentro, riscrivi la frase: non allargare i filtri.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const RADICE = join(import.meta.dirname, '..')
const CARTELLE = ['app', 'components', 'lib']
// Gli articoli del blog stanno in un JSON: valgono le stesse regole delle pagine.
const DATI = ['data/blog-posts.json']

const VIETATE: Array<{ re: RegExp; cosa: string }> = [
  { re: /\b(?:price|priceFrom):\s*'(?:da|a partire da)\s/i, cosa: 'prezzo "da X" in una scheda' },
  { re: /\b(?:price|from|to):\s*'[\d.,]+\s*€/i, cosa: 'prezzo in una tabella o in un pacchetto' },
  { re: /\bpart[eo]n?o?\s+da\s+(?:circa\s+|poche\s+)?(?:\d|centinaia)/i, cosa: 'prezzo di partenza' },
  { re: /\bcosta\s+poche\s+centinaia\b/i, cosa: 'prezzo di partenza' },
  { re: /€\s?\d[\d.,]*\s*[–-]\s*€?\s?\d/, cosa: 'fascia di prezzo' },
  { re: /\bspesa tipica\b/i, cosa: 'fascia di prezzo' },
  { re: /\d[\d.,]*\s?€\s*(?:[–-]|e|a)\s*\d[\d.,]*\s?€/, cosa: 'fascia di prezzo' },
  { re: /\bsi ripaga\b/i, cosa: 'promessa di rientro della spesa' },
  { re: /Totale indicativo/, cosa: 'totale di un pacchetto' },
  { re: /\bmiglior[ei]?\s+prezz[oi]/i, cosa: 'miglior prezzo' },
  { re: /\bprezzo migliore\b/i, cosa: 'miglior prezzo' },
  { re: /\bpiù convenient[ei]\b/i, cosa: 'promessa di convenienza' },
  { re: /\b(?:prezz[oi]|premi[o]?|tariff[ae])\s+(?:più\s+)?competitiv[oaie]\b/i, cosa: 'promessa di prezzo competitivo' },
  { re: /\+\s?1[.,]?200\b|\b1[.,]?200\s?\+/, cosa: 'numero di polizze attive non documentato (tolto dalla home il 22/11/2026)' },
  { re: />\s*Polizze attive\s*<|\b(?:label|value):\s*['"]Polizze attive['"]/i, cosa: 'contatore di polizze: serve una cifra del gestionale, con metodo e data' },
  { re: /\d[\d.,]*\s?€\s+copert[io]\b/i, cosa: 'importo dato per pagato: cosa paga la polizza lo dicono le condizioni' },
  { re: /['">]\s*Scenari reali\b|^\s*Scenari reali\s*$/i, cosa: 'esempi costruiti presentati come casi veri' },
  { re: /\brisparmi\w*\s+fino\s+al\b/i, cosa: 'risparmio quantificato' },
  { re: /\bspesa\s+fino\s+al\b/i, cosa: 'risparmio quantificato' },
  { re: /\bfino\s+al\s+\d+\s*%\s+di\s+sconto\b/i, cosa: 'sconto quantificato' },
  { re: /\bgarantit[ao]\s+entro\b/i, cosa: 'tempo di risposta garantito' },
  { re: /\bsenza sorprese\b/i, cosa: 'promessa implicita di copertura' },
  { re: /\btutela è garantita\b/i, cosa: 'garanzia di tutela' },
  { re: /\b(?:in|entro)\s+(?:24|48)\s*ore\b/i, cosa: 'tempo promesso: per il ricontatto usa RICONTATTO (lib/tempi.ts)' },
  { re: /\b(?:24|48)h\b(?!\/)/i, cosa: 'tempo promesso: per il ricontatto usa RICONTATTO (lib/tempi.ts)' },
  { re: /\btempi rapidi\b/i, cosa: 'promessa sui tempi di liquidazione' },
  { re: /\btasso di liquidazione\b/i, cosa: 'numero promozionale senza fonte' },
  { re: /['"]Sinistri gestiti['"]/, cosa: 'numero promozionale senza fonte' },
  { re: /\btutto il mercato\b|\bintero mercato\b/i, cosa: 'copertura del mercato non documentata' },
  { re: /\b(?:20|30|venti|trenta)\+?\s+(?:compagnie|partner)\b|\+\s*molte altre\b|\bmolte altre compagnie\b/i, cosa: 'numero di compagnie: vale solo l\'elenco di /trasparenza, usa COMPAGNIE_NUMERO (lib/compagnie.ts)' },
  { re: /\bmandat[oi] dirett[oi]\b/i, cosa: 'il mandato al broker lo dà il cliente: con le compagnie sono «accordi diretti»' },
  { re: /\bautorizzat[oi] (?:dall'|da )?IVASS\b/i, cosa: 'IVASS iscrive e vigila, non autorizza: «iscritto al RUI, soggetto alla vigilanza IVASS»' },
  { re: /\bnessun conflitto d['i]\s?interess[ei]\b/i, cosa: 'affermazione assoluta: i conflitti si gestiscono e si dichiarano (MUP, Sezione III)' },
  { re: /\bmiglior[ei]?\s+rapporto\s+(?:qualità|copertura|costi|protezione|prezzo|garanzie|tra\b|fra\b)/i, cosa: 'superlativo sul prezzo non verificabile' },
  { re: /\bDove potresti risparmiare\b/i, cosa: 'promessa di risparmio: di\' da cosa dipende il premio' },
  { re: /\bmassimali fino a 500\.000/i, cosa: 'massimale di tutela legale non documentato' },
  { re: /~\s?\d[\d.]*\s?€\s+netti\b/i, cosa: 'conto fiscale senza fonte' },
  { re: /\bmigliori\s+(?:compagnie|offerte|soluzioni)\b|\bsoluzioni\s+migliori\b/i, cosa: 'superlativo non verificabile' },
  { re: /\bnessun\s+competitor\b|\bleader\s+mondial/i, cosa: 'confronto con i concorrenti non verificabile' },
  { re: /nessun costo di intermediazione|senza costi aggiuntivi rispetto all'acquisto diretto/i, cosa: 'il compenso del broker è la provvigione compresa nel premio' },
  { re: /\bconsulenz[ae]\b[^.:;!?'"<>]{0,40}\bgratuit|\bgratuit[aei]\s+consulenz|\bconsulenz[ae]\b[^.:;!?'"<>]{0,40}\bgratis\b/i, cosa: 'consulenza «gratuita»: siamo pagati con la provvigione compresa nel premio (Arturo, 29/12/2026)' },
  { re: /\bconsulenz[ae]\b[^.:;!?'"<>]{0,40}\bnon (?:ti |vi )?(?:ha|hanno|costa|costano)\b[^.:;!?'"<>]{0,10}\b(?:costo|costi|niente|nulla)\b/i, cosa: 'consulenza «senza costo»: siamo pagati con la provvigione compresa nel premio (Arturo, 29/12/2026)' },
  { re: /\bcompenso\b[^.;!?]{0,40}\b(?:arriva dalle|lo paga la|a carico dell[ae]|grava sulle)\s+compagni/i, cosa: 'il compenso è la provvigione compresa nel premio, che paga il cliente' },
  { re: /\bpaghi troppo\b/i, cosa: 'promessa implicita di risparmio' },
  { re: /\bcostando troppo\b|\bstai pagando troppo\b/i, cosa: 'promessa implicita di risparmio: l\'analisi AI non ha prezzi di mercato, dice da cosa dipende il premio' },
  { re: /\b30 secondi\b/i, cosa: 'l\'analisi della polizza misurata il 01/11/2026 dura 38-42 secondi su un PDF di due pagine, di più su un contratto vero: «circa un minuto»' },
  { re: /\bprezzi indicativi\b|\bquanto cost\w+ mediamente\b/i, cosa: 'la guida PMI non ha prezzi (dice «qui non trovi una tabella di prezzi»): promettere prezzi o costi medi non mantiene la promessa' },
  { re: /\bRC\s+amministratore\b[^.'"]{0,40}\bobbligatoria\b|\bobbligatoria\s+(?:per legge\s+)?\(?L\. 220\/2012/i, cosa: 'la RC dell\'amministratore la può chiedere l\'assemblea (art. 1129 c.c.), non è un obbligo di legge' },
  { re: /\b(?:include|copre|coprono)\b[^.]{0,80}\bsanzion[ei] GDPR\b/i, cosa: 'promessa di coprire le sanzioni del Garante: in genere restano all\'azienda' },
  { re: /comma 110\b[^.]{0,40}agricol|agricol[^.]{0,80}comma 110\b/i, cosa: 'le imprese agricole le esclude il comma 111 della L. 213/2023, non il 110' },
  { re: /\bpool assicurativ/i, cosa: 'nessun pool: la L. 213/2023 obbliga le compagnie a contrarre con le imprese obbligate (commi 106 e 107)' },
  { re: /\bsenza (?:la )?(?:polizza|copertura)\b[^.]{0,80}\brischio penale\b|\brischio penale\b[^.]{0,80}\bsenza (?:la )?(?:polizza|copertura)\b/i, cosa: 'lavorare senza la polizza obbligatoria è un illecito disciplinare (D.P.R. 137/2012, art. 5), non un reato' },
  { re: /\b990\/1969\b/, cosa: 'la L. 990/1969 è abrogata: l\'obbligo RC auto sta nell\'art. 122 del D.Lgs. 209/2005' },
  { re: /\b(?:1[.,]22|6[.,]07)\s*milion|\b(?:1\.220|6\.070)\.000\b/i, cosa: 'massimali RC superati: oggi 6.450.000 € persone e 1.300.000 € cose (art. 128 CAP)' },
  { re: /\bRC patrimoniale\b[^.]{0,60}\b(?:a carico|pagat[ao])\s+(?:della|dalla|dell'|dall')\s*(?:scuola|istituto)|\b(?:la scuola|l'istituto)\s+(?:paga|può pagare|si accolla)\b[^.]{0,40}\bRC patrimoniale\b/i, cosa: 'la RC patrimoniale di Dirigente e D.S.G.A. non la può pagare la scuola: contratto nullo (art. 3, c. 59, L. 244/2007)' },
  { re: /\b49-bis\b[^.]{0,200}\bmonopattin|\bmonopattin[^.]{0,200}\b49-bis\b/i, cosa: 'l\'RC dei monopattini sta nell\'art. 1, c. 75-vicies quinquies, della L. 160/2019, modificato dall\'art. 14 della L. 177/2024: nessun art. 49-bis' },
  { re: /\bregolamento\s+(?:UE\s+|europeo\s+)?(?:n\.\s*)?2021\/2118\b/i, cosa: 'la 2021/2118 è una direttiva, recepita con il D.Lgs. 184/2023' },
  { re: /\b(?:Decreto[ -]Legge|D\.?L\.?)\s*155\/2024\b[^.]{0,60}\bobbligatori/i, cosa: 'l\'obbligo catastrofale viene dalla L. 213/2023, c. 101: il D.L. 155/2024 definisce solo i beni' },
  { re: /\b198\/2007\b[^\n]{0,80}\bavvocat|\bavvocat[^\n]{0,80}\b198\/2007\b/i, cosa: 'la scelta dell\'avvocato nella tutela legale dipende dal contratto (art. 164 CAP), non dal D.Lgs. 198/2007' },
  { re: /\bsenza (?:copertura |assicurazione )?RC\b[^.]{0,20}è reato\b/i, cosa: 'circolare senza RC auto è un illecito amministrativo (art. 193 CdS), non un reato' },
  { re: /1° gennaio 2025[^.]{0,160}catastrofal|catastrofal[^.]{0,160}1° gennaio 2025/i, cosa: 'la catastrofale non è scattata il 1° gennaio 2025: scaglioni dal 31 marzo 2025 (lib/catastrofale.ts)' },
  { re: /\bdanneggiato\b[^.]{0,100}\bsolo il nesso\b/i, cosa: 'nella responsabilità da prodotto il danneggiato prova difetto, danno e nesso (art. 120 Codice del Consumo)' },
]

// Le parole che il CLAUDE.md vieta nei testi. Valgono per ciò che si legge sul
// sito, non per i commenti del codice: le righe di commento si saltano.
const PAROLE_VIETATE = /\b(?:fondamental[ei]|inoltre|panorama|in conclusione|crucial[ei]|sinergi[ae])\b|\bnon solo\b.*\bma anche\b/i
const COMMENTO = /^\s*(?:\/\/|\/?\*)/

function fileSorgente(cartella: string): string[] {
  return readdirSync(join(RADICE, cartella), { recursive: true, encoding: 'utf-8' })
    .filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f))
    .map((f) => join(cartella, f))
}

test('nessun prezzo e nessuna promessa nelle pagine del sito', () => {
  const trovate: string[] = []
  for (const file of [...CARTELLE.flatMap(fileSorgente), ...DATI]) {
    const righe = readFileSync(join(RADICE, file), 'utf-8').split('\n')
    righe.forEach((riga, i) => {
      for (const { re, cosa } of VIETATE) {
        const m = riga.match(re)
        if (m) trovate.push(`${file}:${i + 1} — ${cosa}: «${m[0]}»`)
      }
    })
  }
  assert.deepEqual(trovate, [], `\n${trovate.join('\n')}`)
})

test('nessuna parola vietata nei testi del sito', () => {
  const trovate: string[] = []
  for (const file of [...CARTELLE.flatMap(fileSorgente), ...DATI]) {
    const righe = readFileSync(join(RADICE, file), 'utf-8').split('\n')
    righe.forEach((riga, i) => {
      if (COMMENTO.test(riga)) return
      const m = riga.match(PAROLE_VIETATE)
      if (m) trovate.push(`${file}:${i + 1} — «${m[0]}»`)
    })
  }
  assert.deepEqual(trovate, [], `\n${trovate.join('\n')}`)
})

// Le statistiche di mercato ("il 68% delle PMI...") restano solo se portano
// accanto la fonte con l'anno tra parentesi, per esempio "(Cyber Index PMI 2024)".
// Senza fonte sono numeri che nessuno può controllare (decisione del 26/10/2026).
const STATISTICA = /\b\d{1,3}(?:[.,]\d)?\s?%\s+(?:delle|dei|degli)\s+(?:PMI|famiglie|aziende|imprese|case|comuni|attacchi|incidenti)\b/i
const FONTE = /\([^)]*\b(?:19|20)\d{2}\)/
// Anche "X milioni di persone/lavoratori/italiani": un numero così va con la sua
// fonte nella stessa frase (era passato "oltre 11 milioni" al posto dei 5,8 ISTAT).
const MILIONI = /\b\d[\d.,]*\s+milioni\s+di\s+(?:persone|italiani|lavoratori|famiglie|imprese|utenti|professionisti)\b/i
const FONTE_NOMINATA = /\b(?:secondo|dati)\b[^.]{0,120}\b(?:ISTAT|ACI|INPS|INAIL|IVASS|ANIA|Politecnico|Osservatorio|Banca d'Italia|Eurostat)\b/i

test('nessuna statistica di mercato senza fonte', () => {
  const trovate: string[] = []
  for (const file of [...CARTELLE.flatMap(fileSorgente), ...DATI]) {
    const righe = readFileSync(join(RADICE, file), 'utf-8').split('\n')
    righe.forEach((riga, i) => {
      if (COMMENTO.test(riga)) return
      const m = riga.match(STATISTICA)
      if (m && !FONTE.test(riga)) trovate.push(`${file}:${i + 1} — «${m[0]}»`)
      for (const frase of riga.split(/(?<=[.!?])\s+/)) {
        const n = frase.match(MILIONI)
        if (n && !FONTE.test(frase) && !FONTE_NOMINATA.test(frase)) trovate.push(`${file}:${i + 1} — «${n[0]}»`)
      }
    })
  }
  assert.deepEqual(trovate, [], `\n${trovate.join('\n')}`)
})

test('i filtri riconoscono le frasi che hanno già fatto danni', () => {
  const esempi = [
    "price: 'da 150€/anno',",
    "{ name: 'RC Impresa', price: '400€/anno' },",
    'Polizze auto e moto al miglior prezzo',
    'per trovare il miglior rapporto qualità-prezzo.',
    'per trovare il miglior rapporto copertura-prezzo',
    'il miglior rapporto tra copertura e costo',
    'il miglior rapporto protezione/costo del mercato',
    "il broker confronta l'intero mercato",
    '              Dove potresti risparmiare',
    "'Massimali fino a 500.000€ per sinistro',",
    'arriva al dipendente come ~550€ netti',
    'al prezzo più competitivo del mercato.',
    "'Premi competitivi',",
    'il broker trova spesso tariffe più competitive',
    '<p className="text-primary font-black text-lg leading-none">+1.200</p>',
    "{ value: '1.200+', label: 'Clienti' },",
    '<p className="text-xs text-gray-500 font-medium">Polizze attive</p>',
    "{ value: '1.100', label: 'Polizze attive' },",
    "cost: '~18.000€ coperti',",
    '              Scenari reali',
    'il preventivo più conveniente',
    "'Risparmio fino al 30%',",
    'Risposta garantita entro 24 ore lavorative',
    'Copertura completa, senza sorprese',
    "parte da circa 100-150€ all'anno",
    'La polizza costa poche centinaia di euro.',
    'in molti casi si ripaga in pochi anni',
    "rc: '€1.800–4.500',",
    'la spesa tipica è tra €2.800 e €12.000 annui',
    '✓ Prezzi indicativi inclusi',
    'Quanto costano mediamente le polizze principali?',
    'Preventivo gratuito in 24 ore.',
    'Ti ricontatteremo entro 48 ore lavorative.',
    "{ num: '< 24h', label: 'Presa in carico' },",
    'con tempi rapidi e assistenza completa',
    'si colloca tipicamente tra 350€ e 600€ per dipendente all\'anno',
    "'✓ Nessun costo di intermediazione',",
    'Prenota consulenza gratuita',
    'La consulenza iniziale è sempre gratuita.',
    'siamo broker, non agenti di una compagnia, e la consulenza non ha un costo per te.',
    'La lettura è gratuita: il nostro compenso arriva dalle compagnie, solo se scegli di assicurarti con noi.',
    'Esclusivo · Gratis · Nessun competitor lo fa',
    'Accesso alle migliori compagnie del mercato',
    "{ num: '94%', label: 'Tasso di liquidazione' },",
    "{ label: '20 compagnie', desc: 'Confronto su tutto il mercato italiano' },",
    'Il massimale minimo per legge è di 6,45 milioni di euro per danni a persone e 1,22 milioni per danni a cose.',
    "law: 'L. 990/1969',",
    "tag: 'RC Amministratore obbligatoria per legge',",
    'RC Amministratore (obbligatoria L. 220/2012) e tutela legale condominiale.',
    'La cyber risk copre i costi di ripristino IT, le spese legali, le sanzioni GDPR e il danno reputazionale.',
    'RC patrimoniale del Dirigente a carico della scuola, compresa nel premio della polizza alunni.',
    "La scuola può pagare anche la RC patrimoniale del D.S.G.A.",
    'Restano fuori le imprese agricole, escluse dalla stessa legge (comma 110).',
    'il governo sta lavorando a un sistema di pool assicurativo che garantisca la copertura',
    "Esercitare senza copertura espone a sanzioni disciplinari, rischio penale per l'esercizio dell'attività e responsabilità patrimoniale illimitata.",
    'La legge modifica il D.Lgs. 285/1992 introducendo l\'articolo 49-bis, che per la prima volta equipara i monopattini elettrici ai veicoli a motore',
    'Il Regolamento UE 2021/2118, recepito in Italia nel 2023, ha introdotto significative novità nel sistema della RC Auto.',
    'Dal 1° gennaio 2025, il Decreto Legge 155/2024 rende obbligatoria per tutte le imprese italiane la stipula di polizze contro i rischi catastrofali.',
    "Libera scelta dell'avvocato di fiducia (garantita per legge dal D.Lgs. 198/2007)",
    "L'uso di un veicolo aziendale senza copertura RC è reato, con sanzioni che vanno da 866 a 3.464 euro.",
    "il danneggiato non deve necessariamente dimostrare la colpa dell'azienda, ma solo il nesso tra il prodotto e il danno subito.",
    'Dal 1° gennaio 2025 le imprese con sede in Italia sono tenute per legge a stipulare una polizza catastrofale',
  ]
  for (const esempio of esempi) {
    assert.ok(VIETATE.some(({ re }) => re.test(esempio)), `non riconosciuta: ${esempio}`)
  }
  for (const esempio of ['Protezione fondamentale per qualsiasi attività', 'Il regolamento può inoltre prevedere']) {
    assert.ok(PAROLE_VIETATE.test(esempio), `non riconosciuta: ${esempio}`)
  }
  assert.ok(COMMENTO.test('  // fondamentale per E-E-A-T'))
  assert.ok(STATISTICA.test('il 68% delle PMI italiane ha subìto almeno un attacco'))
  assert.ok(!FONTE.test('il 68% delle PMI italiane ha subìto almeno un attacco'))
  assert.ok(FONTE.test('Solo il 21% delle PMI italiane ha una polizza cyber (Cyber Index PMI 2024).'))
  assert.ok(MILIONI.test('In Italia oltre 18 milioni di persone praticano sport'))
  assert.ok(!FONTE_NOMINATA.test('In Italia oltre 18 milioni di persone praticano sport'))
  assert.ok(FONTE_NOMINATA.test("Secondo l'Osservatorio Smart Working del Politecnico di Milano, nel 2025 circa 3,57 milioni di lavoratori"))
})
