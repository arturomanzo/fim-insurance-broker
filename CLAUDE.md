# FIM Insurance Broker — Guida per Claude

Sito pubblico di **FIM Insurance Broker S.a.s.** di Manzo Arturo & C. — broker assicurativo italiano indipendente con sede a Cisterna di Latina (LT). Iscrizione RUI Sez. B n. B000405449. P.IVA 02637640596.

Questo file è letto automaticamente da Claude Code all'inizio di ogni sessione e serve a dare contesto sulla struttura, le convenzioni e lo stato corrente del progetto.

---

## Struttura del repository

```
/fim-insurance-broker
├── fim-broker-website/     ← progetto principale (Next.js 15) — LAVORA QUI
├── api/                    ← API legacy (deprecato, NON toccare)
├── index.html, rescue.html ← file legacy (deprecato, NON toccare)
├── fima-chatbot.js         ← widget legacy (deprecato)
├── briefing_patch.js       ← script legacy (deprecato)
└── vercel.json
```

**Regola:** lavora SEMPRE dentro `fim-broker-website/` salvo richiesta esplicita del contrario.

---

## Pattern da seguire (IMPORTANTE)

### Form client-side
Riferimento: `components/forms/ContactForm.tsx` e `components/forms/CollaboraForm.tsx`.

- `'use client'` in cima
- `useState` per `formData` + `status: 'idle' | 'loading' | 'success' | 'error'`
- Campo honeypot `website` nascosto visivamente (anti-bot)
- Lettura UTM da `sessionStorage` key `fim_utm` in `useEffect`
- Ogni modulo che porta un cliente crea il lead nel gestionale (dal 01/11/2026 tutti: preventivo, calcolatore, FIMA, analizza-polizza, contatti, prenotazione, scuole, seconda opinione, preventivo auto, guida PMI; resta fuori solo «Collabora», che è una candidatura). Prima `inviaLead` (`lib/codaLead.ts`, con la coda se il gestionale non risponde), poi le mail. Il lead si costruisce in `lib/leadModuli.ts` con l'id della mail al team come `lead_id`.
- Iscrizione alla newsletter solo con una casella marketing separata, facoltativa e spenta di default (calcolatore, guida PMI).
- Un modulo con file manda `multipart/form-data`: la rotta va aggiunta a `API_POST_MULTIPART_ALLOWED` in `middleware.ts`, altrimenti prende 415. Vercel rifiuta i corpi sopra 4,5 MB: tetto sul totale dei file.
- Il modulo allega `campagna: campagnaPerInvio()` (`lib/campagnaBrowser.ts`) al POST, e la route passa `pulisciCampagna(body.campagna)` a `inviaLead` (`lib/campagna.ts`). gclid/fbclid ci sono solo col consenso marketing. Test: `npm test`
- Submit → `fetch('/api/...')` → success: chiama `track*Submit()` da `lib/analytics.ts` + stato `success`
- Schermata di conferma inline quando `status === 'success'` (no redirect)
- Errori: `errorMsg` state + fallback generico `"Errore nell'invio. Riprova o contattaci al +39 06 96883381."`

### API routes
Riferimento: `app/api/contact/route.ts` e `app/api/collabora/route.ts`.

- Rate limiting con `rateLimit(req, { limit: 5, windowMs: 60 * 60_000 })` da `@/lib/rateLimit`
- Helper locali `validateEmail`, `sanitize` (slice 0–1000), `escapeHtml`
- Honeypot check: se `body.website` è compilato → return `{ success: true }` silenzioso
- Validazione: campi obbligatori, email valida, consenso privacy
- Email via Resend in parallelo con `Promise.all([teamEmail, userConfirmEmail])`
- Env var: `RESEND_API_KEY`, `FIM_EMAIL` (default `info@fimbroker.it`), `FIM_FROM_EMAIL`
- Dev fallback: se `RESEND_API_KEY` assente → `console.log` del payload
- Response: `{ success, message, id }` o `{ error }`

### Senza JavaScript
Controllato da `lib/senzaScript.test.ts`.

- Niente `loading.tsx` sopra le pagine pubbliche: il contenuto arriverebbe nascosto, in attesa di uno script. Sta solo nell'area cliente dietro login (dashboard, dettaglio polizza).
- La CSP ha `form-action 'none'`: un modulo invia solo con `fetch`. Non riportarla a `'self'`: un clic prima dell'idratazione metterebbe i dati personali nell'indirizzo.

### Pagine marketing
Riferimento: `app/(marketing)/chi-siamo/page.tsx` e `app/(marketing)/collabora-con-noi/page.tsx`.

- Server component con `export const metadata: Metadata`
- Hero: `<section className="gradient-primary py-16 md:py-24 text-white">`
- Sezioni alternate `bg-white` / `bg-gray-50` con `section-padding`
- OG image dinamica via `/api/og?title=...&tag=...&sub=...`
- Riusare `Card` da `@/components/ui/Card` invece di hardcodare markup
- Array di dati a module-level (vantaggi, profili, steps, ecc.) — leggibili e facili da maintenere

### Icone
Riferimento: `components/icons/TettoIcons.tsx` (`<Icona forma={AUTO} size={48} />`) e `lib/icone.ts` (le forme). Dal 22/11/2026 il sito non ha emoji: lo controlla `lib/emoji.test.ts` (`npm test`), non si toglie il controllo.
- Set «Sotto il tetto»: tetto del logo in geometria pulita + oggetto pieno. Da 24px in su c'è il tetto, sotto (bottoni, etichette, elenchi) resta l'oggetto.
- Colore: `text-primary` su chiaro, `text-white` su scuro. Niente fondini né tondini dietro, salvo sopra una foto.
- Il tetto è la costante `TETTO`: mai copiare `LOGO_PATH_ROOF` o altri pezzi del logo fuori dal logo, sono ricalchi e ingranditi ondeggiano. Mai uno scudo sotto il tetto: rifarebbe il logo.
- Nei dati (`icon:`) va la forma importata, non una stringa. Un'icona che manca si disegna in `lib/icone.ts` con le regole scritte lì e si guarda a 240 e a 20 pixel.
- Uniche eccezioni: ✅ ❌ ⚠️ a inizio riga negli elenchi degli articoli già pubblicati e nelle risposte dell'assistente sinistri. Sono segnali di senso e la pagina li disegna come icone (`leggiSegno`). Le mail (`app/api`) sono fuori dal controllo.

### Costanti condivise
Quando un valore è usato in più di un file (form + route + page), estrarre in `lib/<feature>.ts` come `as const` con helper tipizzati. Vedi `lib/collabora.ts` per il pattern: `PROFILI`, `PROFILO_LABELS`, `isValidProfilo()`.

### Norme e numeri
Ogni norma citata, nel blog e nelle pagine, deve stare in `data/norme-citabili.json` in stato `verificata`, con fonte e data. Lo controllano `node scripts/validate-blog.mjs` e `lib/norme.test.ts` (`npm test`): dal 02/11/2026 girano tutti e due nella CI e prima di ogni articolo del blog generato in automatico. Una norma nuova si legge prima sul testo vigente (normattiva, EUR-Lex, ivass.it) e poi si aggiunge al registro: non si toglie il controllo. Gli errori trovati a fine ottobre 2026 vengono da qui: articoli abrogati (art. 12 D.Lgs. 346/1990), commi sbagliati, regole date per sempre vere quando valgono a condizione (art. 118, c. 2, CAP: il premio pagato al broker libera il cliente solo se l'accordo con la compagnia lo prevede).
Un numero di mercato ("X% delle PMI", "X milioni di persone") esce solo con la fonte nella stessa frase. Lo controlla `lib/promesse.test.ts`.
Quando si corregge un articolo del blog nella sostanza (norme, numeri, promesse, frasi riscritte), il suo `updatedDate` in `data/blog-posts.json` prende la data del giorno: la pagina mostra «Aggiornato il», e `dateModified` e sitemap lo passano a Google. Un ritocco al solo titolo SEO non conta.

---

## Gestionale esterno (integrazione)

Esiste un **CRM/gestionale separato** deployato su `fim-gestionale-next.vercel.app` (repo diverso) con:

- **API pubblica REST v1** autenticata via header `X-API-Key: fim_key_...`
- Endpoint principali:
  - `GET /api/v1/clienti` — lista clienti paginata
  - `GET /api/v1/polizze` — lista polizze con relazioni
  - `GET /api/v1/scadenze` — polizze in scadenza
  - `POST /api/v1/webhooks` — registra webhook esterni
  - `POST /api/v1/ai/portfolio-analysis` — analisi AI del portafoglio
  - `POST /api/v1/solleciti/auto` — cron solleciti 7gg
  - `GET /api/v1/docs` — OpenAPI 3.0 spec
- **Webhook events**: `polizza.creata|rinnovata|scadenza`, `cliente.creato`, `sinistro.aperto|chiuso`, `pagamento.ricevuto|scaduto`
- Firma webhook: header `X-Signature: sha256=...`

**Area Cliente:** dal 25/10/2026 legge le polizze vere dal gestionale (`lib/areaCliente.ts` → `POST /api/website/area-cliente` e `/documento`, Bearer `WEBSITE_API_SECRET`, solo lato server). Cosa esce lo decide il gestionale (`src/lib/area-cliente/portafoglio.ts`): polizze attive e sospese, niente subagenti, niente importi. I promemoria di rinnovo li manda solo il gestionale: il sito non ha più un suo cron di rinnovi.

---

## Contesto business

- **Target**: famiglie, professionisti, artigiani, PMI, condomini, istituti scolastici (mercato italiano)
  - **Dipartimento Scuole** (`/soluzioni/scuole`, dal 27/08/2026): il form scrive a `dipartimentoscuole@fimbroker.it` (costanti in `lib/scuole.ts`). Sulla pagina scuole niente premi, niente massimali, niente elenco compagnie, mai "la scuola risparmierà": FIM è l'analista della scuola, l'affidamento è un atto dell'istituto.
- **Lingua**: italiano (tutto il sito, tutto il contenuto user-facing, anche i commenti del codice di business)
- **Tono**: professionale, relazionale, trasparente — NON corporate, NON freddo (regole complete in "Stile di scrittura")
- **Claim chiave**: "Broker indipendente: non rappresentiamo compagnie ma solo i tuoi interessi"
- **Storia e date** — usare queste, mai altre:
  - **1993** — a Cisterna di Latina inizia l'attività assicurativa di famiglia (il padre di Arturo)
  - **2004** — Arturo Manzo entra nell'attività
  - **2012** — nasce FIM Insurance Broker S.a.s. di Manzo Arturo & C.
  - Come si raccontano: l'anzianità dell'**azienda** è un mestiere di famiglia **dal 1993**; l'esperienza personale di **Arturo** parte dal **2004**; i **dati societari** (`foundingDate`, atti, iscrizione RUI, JSON-LD, timeline di chi-siamo) usano il **2012**. Il 2004 non è mai l'anno di fondazione.
- **Contatti pubblici**:
  - Sede: Via Roma 41, 04012 Cisterna di Latina (LT)
  - Tel: +39 06 96883381
  - Email: `info@fimbroker.it`
  - PEC: `fiminsurancebrokersas@pec.it`
- **Compliance**: IVASS (RUI Sez. B n. B000405449), GDPR (Reg. UE 2016/679), IDD (D.Lgs 68/2018)
- **Compagnie e partner**: il numero non si scrive a mano, si usa `COMPAGNIE_NUMERO` di `lib/compagnie.ts`, che conta l'elenco pubblicato (13 al 23/12/2026). Chi legge lo deve poter ritrovare in /trasparenza
  - Mai "20 compagnie" o "30+", e mai "confrontiamo 20 compagnie": il gestionale ha polizze con una ventina di imprese, ma l'elenco pubblicato non le riporta tutte e non si confrontano tutte a ogni preventivo. Lo blocca `lib/promesse.test.ts`. Quando cerchi un numero, cerca **per concetto e non per stringa**: numero ed etichetta possono stare su campi separati (`value: '30+'` + `label: 'Compagnie partner'`).
- **Numeri promozionali**: si pubblica solo ciò che regge se qualcuno lo contesta — è materiale IVASS.
  - **Tasso di rinnovo** ("98% di clienti che rinnovano") e **numero di polizze attive** ("1.200+"): tolti dal sito, non erano documentati da nessuna parte (il badge «+1.200» della home è rimasto fino al 22/11/2026: ora lo blocca `lib/promesse.test.ts`). Non rimetterli senza una cifra ricavata dal gestionale, con metodo e data scritti.
  - **Rating Google**: il badge visibile in home dice 4.9/5. Nel JSON-LD l'`aggregateRating` esce solo se sono valorizzate `NEXT_PUBLIC_REVIEW_RATING` e `NEXT_PUBLIC_REVIEW_COUNT` (`app/layout.tsx`): lasciarlo cosi', senza env non si pubblica nessun rating inventato.

- **Cookie e tracciamento**: Google (GTM, GA4, Ads), Meta e Clarity si caricano solo dopo il consenso. Google passa da `components/analytics/GoogleTagLoader.tsx`: non rimettere script GTM o `noscript` in `app/layout.tsx` (lo blocca `lib/consent.test.ts`). Mappe e video di terzi si aprono solo su richiesta, come `MappaSuRichiesta`.

### Accordi e collaborazioni con compagnie — SEMPRE aggiornati

Mai "mandato" per il rapporto con una compagnia: il mandato al broker lo dà il cliente. Si scrive "accordo diretto di collaborazione". Mai "autorizzato IVASS" (FIM è iscritta al RUI e vigilata dall'IVASS) e mai "nessun conflitto di interesse".

Usare queste informazioni ogni volta che si risponde a domande sulle compagnie con cui FIM collabora.

| Compagnia | Tipo rapporto | Dettagli operativi |
|---|---|---|
| **Allianz** | Collaborazione tramite agenzia | Agenzia di Velletri — https://www.allianz.it/ |
| **Bene Assicurazioni** | Collaborazione tramite agenzia | Agenzia di Velletri — https://www.bene.it/ |
| **HDI Assicurazioni** | Collaborazione tramite agenzia | Agenzia di Genzano di Roma — https://www.hdiassicurazioni.it/it/trova-agenzia |
| **Generali** | Collaborazione tramite agenzia | Ag. di Latina — P.zza della Libertà 9, Latina |
| **AXA Assicurazioni** | Collaborazione tramite agenzia | Agenzia di Nettuno |
| **Prima Assicurazioni** | Accordo diretto | Imprese: Great Lakes Insurance SE e Triglav |
| **Allianz Direct** | Accordo diretto | Era Genial+ |
| **DUAL Italia** | Accordo diretto | Impresa: Arch Insurance |
| **Roland Italia** | Accordo diretto | https://www.roland-italia.it/ |
| **AEC Underwriting** | Accordo diretto | https://www.aecunderwriting.it/ — imprese: Accelerant e Lloyd's |
| **MetLife** | Accordo diretto | https://www.metlife-per-te.it/ |
| **X Underwriting** | Accordo diretto | Impresa: Markel Insurance SE. Accordo del 04/11/2026 |
| **Unipol** | Partner per prodotto | Unipol Assicurazioni, l'ex UnipolSai |

Elenco rivisto il 24/10/2026 sulle polizze in corso nel gestionale e il 23/12/2026 con l'audit di conformità. Quando cambia, aggiornare anche `public/llms.txt`, `/privacy-leadads` e la brochure istituzionale (HTML e PDF). Zurich, Groupama, Cattolica, Reale Mutua, Aviva, Ergo e SACE sono usciti perché senza polizze: non citarli come partner. La fonte unica nel codice è `lib/compagnie.ts`, che alimenta anche la Sezione IV del MUP su /trasparenza.

> ⚠️ **Coface: fuori dall'elenco finché manca l'accordo scritto** con l'agenzia di Roma (Reg. IVASS 40/2018, art. 42, c. 4). Non citarla come partner. Rientra solo con l'ok di Arturo.
>
> ⚠️ **Dalbogg non è più operativa** — non citarla mai in contenuti, preventivi o comunicazioni.
>
> ⚠️ **WAKAM: riammessa il 29/10/2026, canale FIM da confermare.** La vigilanza francese ACPR l'aveva fermata il 25/09; dopo l'acquisizione di AmTrust può di nuovo sottoscrivere e rinnovare ([comunicato IVASS del 29/10/2026](https://www.ivass.it/media/comunicati/documenti/2026/ivcs848.pdf)). Non scrivere che è bloccata, e nemmeno che è autorizzata da IVASS. Resta fuori dall'elenco e nel blocco rinnovi del gestionale finché il canale non conferma per iscritto e Arturo non dà l'ok.

---

## Stile di scrittura (tutte le risposte e i documenti)

Regole permanenti richieste da Arturo. Valgono per OGNI testo prodotto da Claude — risposte in chat, documenti, paper, articoli, email, contenuti del sito — salvo formule normative obbligatorie (IVASS, IDD, GDPR, CAP, RUI) e dati tecnici, che restano intatti.

1. **Mai le parole da AI.** Vietate: "fondamentale", "inoltre", "panorama", "in conclusione" — e i loro cloni ("cruciale", "in sintesi", "in un mondo in cui..."). Se una frase ne ha bisogno, la frase va riscritta.
2. **Tono colloquiale, ironico e diretto.** Scrivi come se stessi parlando a un amico davanti a una birra, non come un ufficio stampa.
3. **Punti elenco nelle risposte ad Arturo (regola del 13/11/2026).** Quando rispondo ad Arturo uso i bullet point: si leggono subito e sono di facile comprensione. Nei testi per altri (mail, lettere, documenti, post) la forma la scelgo caso per caso, discorso o punti, secondo il destinatario e il contenuto. Niente riassunto finale di rito.
4. **Assumi un ruolo concreto** adatto al testo: il broker che spiega a un cliente, il giornalista di cronaca locale, il blogger esperto — mai la voce neutra da manuale.

Queste regole si sommano alla skill **`fim-humanizer`**, che resta il passaggio finale prima di consegnare qualsiasi testo. Vive in `~/.claude/skills/fim-humanizer/` per Claude Code ed è caricata anche su Claude.ai: le due copie vanno tenute allineate a mano.

---

## Regole operative per Claude

1. **NON** creare file `.md` di documentazione salvo richiesta esplicita (questo `CLAUDE.md` è l'unica eccezione).
2. **NON** committare su `main` direttamente — sempre su un branch dedicato.
3. **NON** aprire PR senza richiesta esplicita dell'utente.
4. **NON** usare `--no-verify`, `--force`, `git reset --hard` e simili senza permesso esplicito.
   - **Unica eccezione, concessa da Arturo:** `git push --force-with-lease` sul branch di lavoro designato quando il branch remoto contiene **solo storia gia' mergiata in `main`** — tipicamente il commit-doppione che una squash-merge si lascia dietro. Prima di spingere, verificarlo: `git log origin/main..origin/<branch>` elenca i commit sospetti e `git diff origin/<branch> origin/main -- <file toccati>` deve risultare vuoto. Se il branch porta commit con contenuto che `main` non ha, si torna a chiedere.
5. **SEMPRE** seguire i pattern esistenti (vedi sezione "Pattern da seguire") invece di inventare soluzioni nuove.
6. **SEMPRE** riutilizzare `Button`, `Card`, `Badge` da `components/ui/` invece di hardcodare markup.
7. **SEMPRE** estrarre in `lib/` le costanti condivise tra 2+ file.
8. **SEMPRE** aggiungere `track*Submit()` in `lib/analytics.ts` per ogni nuovo form.
9. **NON** installare nuove dipendenze senza giustificazione forte.
10. **NON** usare placeholder Unsplash per foto team in produzione — usare `public/images/team/*.jpg`.
11. **Italiano only** per contenuti user-facing. Inglese OK per identifier, tipi, log tecnici.

---

## Deploy & verifica (lezioni operative)

> Queste regole nascono da problemi realmente accaduti: deploy Vercel falliti in silenzio per un errore TypeScript, dando per "fatto" un fix mai andato in produzione.

- **Verifica che il build passi PRIMA di considerare deployata una fix.** Un `tsc --noEmit` o un `npm run build` rosso = deploy Vercel fallito in silenzio. Typecheck verde non è opzionale. L'hook globale `typecheck-after-edit` lo segnala già durante le modifiche; al rilascio riverifica sull'intero progetto.
- **Non dire "fatto" finché il deploy non è verificato.** Dopo il push, conferma su Vercel che l'ultimo deploy è `READY` (non `ERROR`); se la modifica è user-facing, controlla anche la URL pubblica.
- **Usa la skill `/ship`** per il ciclo completo (typecheck → lint → branch → commit → PR → verifica deploy → log nell'Hub) senza saltare passi.

## Database & asset

- **Prima di ogni insert/update**, conferma lo schema reale (nomi colonne, campi obbligatori, valori enum validi di status) interrogando lo schema — non assumere i nomi. Più volte cron/notifiche sono falliti per colonna sbagliata o status non valido.
- **Prima di generare grafiche o asset brandizzati**, conferma con l'utente logo ufficiale, palette esatta e pagina/sezione di destinazione. Non indovinare i colori (es. navy+gold a caso): ha già causato rigenerazioni complete.

---

## Mantenere questo file aggiornato

Quando il progetto evolve in modo non banale (nuovi pattern, nuovi pacchetti, nuove convenzioni, breaking change architetturali), aggiorna questo file nello stesso commit del cambiamento. Le sessioni future avranno sempre il contesto giusto senza dover rifare discovery da zero.
