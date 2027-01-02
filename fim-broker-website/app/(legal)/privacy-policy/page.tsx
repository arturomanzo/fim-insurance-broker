import type { Metadata } from 'next'
import Card from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Informativa sul trattamento dei dati personali di FIM Insurance Broker S.a.s. di Manzo Arturo & C. ai sensi del GDPR.',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="gradient-primary py-12">
      <div className="container-custom">
        <Card padding="lg" className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-black text-primary mb-2">Privacy Policy</h1>
          <p className="text-gray-500 text-sm mb-8">Ultimo aggiornamento: Gennaio 2027</p>

          <div className="prose-fim space-y-8">
            <section>
              <h2>1. Titolare del trattamento</h2>
              <p>
                FIM Insurance Broker S.a.s. di Manzo Arturo & C., con sede legale in Via Roma 41, 04012 Cisterna di Latina (LT),
                P.IVA 02637640596, è il Titolare del trattamento dei dati personali degli utenti
                che visitano il presente sito web e che richiedono i nostri servizi.
              </p>
              <p>
                Contatto privacy: privacy@fimbroker.it — PEC: fiminsurancebrokersas@pec.it
              </p>
            </section>

            <section>
              <h2>2. Dati raccolti e finalità</h2>
              <p>Raccogliamo e trattiamo le seguenti categorie di dati personali:</p>
              <ul>
                <li><strong>Dati di navigazione</strong>: indirizzo IP, tipo di browser, pagine visitate. Servono a far funzionare il sito, a proteggerlo da abusi e a correggere gli errori (base giuridica: legittimo interesse). Le statistiche individuali e la misurazione delle campagne partono solo con il tuo consenso, come spiega la <a href="/cookie-policy" className="text-primary underline">Cookie Policy</a></li>
                <li><strong>Dati forniti dall&apos;utente</strong>: nome, cognome, email, telefono, richiesti per l&apos;erogazione dei servizi di preventivazione e consulenza</li>
                <li><strong>Dati di comunicazione</strong>: messaggi inviati tramite form di contatto o tramite l&apos;assistente virtuale FIMA (elaborati da Anthropic AI per generare le risposte), nonché messaggi scritti e vocali, email e videochiamate scambiati con FIM nell&apos;ambito del rapporto</li>
                <li><strong>Dati di iscrizione alla newsletter</strong>: indirizzo email fornito volontariamente per ricevere comunicazioni commerciali e aggiornamenti assicurativi (solo previo consenso esplicito)</li>
                <li><strong>Documenti caricati per la preventivazione</strong>: documenti che l&apos;utente sceglie volontariamente di caricare (es. carta d&apos;identità, patente, libretto di circolazione, visura), trattati al solo fine di elaborare il preventivo richiesto. I file sono conservati in archivio cifrato ad accesso riservato e cancellati al termine della preventivazione (base giuridica: esecuzione di misure precontrattuali su richiesta dell&apos;interessato)</li>
                <li><strong>Polizze inviate per una seconda opinione</strong>: i PDF che alleghi ci arrivano per email e servono solo a preparare il confronto che ci hai chiesto</li>
                <li><strong>Area Cliente</strong>: l&apos;indirizzo email con cui entri, che usiamo per mandarti il link di accesso e mostrarti le tue polizze e i relativi documenti (base giuridica: esecuzione del contratto)</li>
                <li><strong>Questionario richieste ed esigenze</strong>: le risposte, la data, l&apos;indirizzo IP e il browser con cui lo compili, a prova della compilazione (base giuridica: obbligo legale)</li>
                <li><strong>Richieste degli istituti scolastici</strong>: nome, ruolo e recapiti di chi ci scrive per conto della scuola</li>
                <li>
                  <strong>Check-up della polizza patrimoniale di Dirigenti scolastici e Direttori S.G.A.</strong>: nome,
                  email personale, cellulare se lo lasci, ruolo, istituto e Comune, scadenza e compagnia, eventuali note e
                  la polizza che scegli di inviarci. Servono solo a leggere la polizza e a risponderti (base giuridica:
                  esecuzione di misure precontrattuali). Non comunichiamo nulla alla scuola. Non chiediamo
                  l&apos;iscrizione a un sindacato: se il nome compare sulla polizza, coprilo prima di inviarla. Se resta
                  visibile, trattiamo quel dato solo con il tuo consenso esplicito (art. 9, par. 2, lett. a, GDPR), che ti
                  chiediamo per email
                </li>
                <li><strong>Candidature</strong>: i dati che invii dalla pagina &ldquo;Collabora con noi&rdquo;, usati solo per valutare la collaborazione (base giuridica: esecuzione di misure precontrattuali)</li>
              </ul>
              <p>Le finalità del trattamento sono:</p>
              <ul>
                <li>Rispondere alle richieste di preventivo e informazioni (base giuridica: esecuzione di misure precontrattuali)</li>
                <li>Gestione del rapporto contrattuale (base giuridica: esecuzione del contratto)</li>
                <li>Adempimento di obblighi di legge (base giuridica: obbligo legale)</li>
                <li>Invio di newsletter e comunicazioni commerciali (base giuridica: consenso)</li>
              </ul>
            </section>

            <section>
              <h2>3. Trattamenti con sistemi di intelligenza artificiale (IA)</h2>
              <p>
                Alcuni strumenti del sito si avvalgono di sistemi di intelligenza artificiale forniti
                da <strong>Anthropic</strong> (modello &ldquo;Claude&rdquo;). In conformità al
                Regolamento (UE) 2024/1689 (&ldquo;AI Act&rdquo;) ti informiamo che interagisci con un
                sistema di IA nei seguenti casi:
              </p>
              <ul>
                <li>
                  <strong>Assistente virtuale FIMA</strong>: i messaggi che scrivi in chat sono inviati
                  ad Anthropic per generare la risposta. Le risposte sono indicative e non sostituiscono
                  la consulenza di un broker. Se chiedi di essere ricontattato e dai il consenso in chat,
                  nome, recapiti e un riepilogo della richiesta sono salvati nel nostro archivio contatti
                  e trattati come quelli dei moduli di contatto del sito.
                </li>
                <li>
                  <strong>Agente Sinistri AI</strong>: i dati che inserisci per l&apos;apertura della
                  pratica (tipo di sinistro, data, descrizione, recapiti) sono elaborati dall&apos;IA per
                  guidarti e pre-compilare il modulo. La pratica è sempre verificata da un operatore FIM.
                </li>
                <li>
                  <strong>Analizza Polizza</strong>: il documento PDF che carichi viene trasmesso ad
                  Anthropic per l&apos;analisi e la generazione del report. Il file è elaborato in modo
                  transitorio e non viene conservato sui nostri server al termine dell&apos;analisi.
                  Nome, email e una sintesi del report (compagnia, tipo di polizza, scadenza, premio,
                  punteggio, lacune e raccomandazioni) sono salvati nel nostro archivio contatti per
                  ricontattarti sui risultati, e trattati come quelli dei moduli di contatto del sito. Il
                  report ha valore informativo e non costituisce una valutazione di adeguatezza ai sensi
                  della normativa IVASS.
                </li>
                <li>
                  <strong>Verifica requisiti</strong>: il bando o il contratto che carichi, e la polizza
                  se la alleghi, sono trasmessi ad Anthropic per ricavare le coperture richieste. I file
                  non vengono conservati sui nostri server. Nome, recapiti e un riepilogo del risultato
                  sono salvati nel nostro archivio contatti per ricontattarti.
                </li>
              </ul>
              <p>
                Usiamo sistemi di IA anche nella gestione interna delle pratiche, sempre sotto il
                controllo di un operatore FIM. <strong>Claude</strong> di Anthropic legge i documenti
                di polizza e prepara le bozze delle comunicazioni, che un operatore verifica prima
                dell&apos;invio. I servizi di <strong>OpenAI</strong> trascrivono i messaggi vocali
                con cui il personale FIM consulta il proprio assistente interno e ne leggono a voce
                le risposte: questi messaggi possono contenere i dati della tua pratica, come nome,
                numero di polizza e scadenze. Nessuno di questi strumenti decide al posto
                dell&apos;operatore.
              </p>
              <p>
                Nelle videochiamate di lavoro svolte con <strong>Google Meet</strong> possiamo attivare
                la trascrizione automatica della conversazione, una funzione del servizio Google
                Workspace. Dalla trascrizione, con gli strumenti di IA indicati sopra, prepariamo un
                verbale (partecipanti, decisioni, importi e scadenze) che un operatore FIM verifica e
                conserva nella pratica a cui si riferisce. La trascrizione è cancellata entro 30 giorni
                dalla redazione del verbale. Ti avvisiamo all&apos;inizio della chiamata e puoi chiedere
                che la trascrizione non venga attivata; non la attiviamo mai quando si parla di dati
                relativi alla salute.
              </p>
              <p>
                Se ci invii <strong>messaggi vocali tramite WhatsApp</strong>, il loro contenuto è
                trascritto in testo con i servizi di OpenAI, così da poterlo leggere e archiviare nella
                pratica. Le risposte possono essere preparate con gli strumenti di IA indicati sopra e
                sono inviate solo dopo la verifica di un operatore FIM.
              </p>
              <p>
                Questi strumenti hanno carattere informativo e di supporto: <strong>non adottano
                decisioni automatizzate che producono effetti giuridici</strong> o incidono in modo
                analogo sulla tua persona ai sensi dell&apos;art. 22 GDPR. Una parte dei contenuti del
                blog è redatta anche con il supporto dell&apos;IA e sottoposta a revisione editoriale
                umana; tali articoli riportano un avviso dedicato. Per i trasferimenti di dati verso
                Anthropic e OpenAI (USA) vedi la sezione 7.
              </p>
              <p>
                Nel trattare tali dati, <strong>Anthropic e OpenAI operano in qualità di Responsabili del
                trattamento</strong> ai sensi dell&apos;art. 28 del GDPR, sulla base di apposito
                accordo di nomina, trattando i dati esclusivamente su istruzione documentata di FIM
                Insurance Broker e nel rispetto di adeguate misure di sicurezza e riservatezza.
              </p>
              <p>
                Per le notifiche interne e per approvare le comunicazioni ai clienti, il personale FIM
                usa l&apos;applicazione di messaggistica <strong>Telegram</strong>, i cui dati per gli
                utenti europei sono conservati in data center nei Paesi Bassi. Su Telegram passano solo
                i riferimenti necessari alla gestione della pratica (ad esempio nome, numero di polizza
                e data di scadenza): codici fiscali, coordinate bancarie, targhe, indirizzi email
                personali e dati relativi alla salute non vi transitano e sono oscurati automaticamente
                prima dell&apos;invio.
              </p>
            </section>

            <section>
              <h2>4. Categorie particolari di dati (dati sanitari) e gestione dei sinistri</h2>
              <p>
                Nell&apos;ambito della gestione delle pratiche di sinistro, FIM Insurance Broker può
                trattare dati relativi allo stato di salute dell&apos;assicurato o di terzi (ad es.
                referti medici, certificati di invalidità, prognosi) qualora necessari alla
                valutazione e liquidazione del danno, anche laddove tali dati siano forniti tramite
                i moduli online o l&apos;Agente Sinistri AI.
              </p>
              <p>
                Il trattamento di tali <strong>categorie particolari di dati</strong>, ai sensi
                dell&apos;art. 9 del GDPR, avviene sulla base del <strong>consenso esplicito</strong>
                dell&apos;interessato e/o per l&apos;accertamento, l&apos;esercizio o la difesa di un
                diritto in sede giudiziaria (art. 9, par. 2, lett. a e f, GDPR), nel rispetto del
                principio di minimizzazione: sono trattati esclusivamente i dati strettamente
                necessari alla gestione della pratica.
              </p>
              <p>
                Qualora tali dati siano elaborati anche mediante gli strumenti di intelligenza
                artificiale di cui alla sezione 3, FIM Insurance Broker adotta misure di
                minimizzazione rafforzate, limitando l&apos;elaborazione automatizzata ai soli
                estratti e dati essenziali, ove tecnicamente possibile.
              </p>
            </section>

            <section>
              <h2>5. Conservazione dei dati</h2>
              <p>
                I dati personali sono conservati per il tempo strettamente necessario alle finalità
                per cui sono stati raccolti:
              </p>
              <ul>
                <li>Dati contrattuali: 10 anni dall&apos;ultima operazione</li>
                <li>Dati per preventivi non conclusi: 24 mesi</li>
                <li>Richieste di check-up non concluse, compresa la polizza inviata: 24 mesi dall&apos;ultimo contatto utile</li>
                <li>Documenti caricati per la preventivazione: cancellati al termine della preventivazione (al massimo 30 giorni dal caricamento)</li>
                <li>Trascrizioni delle videochiamate di lavoro: cancellate entro 30 giorni dalla redazione del verbale; il verbale segue i tempi della pratica</li>
                <li>Candidature da &ldquo;Collabora con noi&rdquo;: 12 mesi dalla ricezione, se non nasce una collaborazione</li>
                <li>Dati di navigazione: 13 mesi</li>
                <li>Dati per newsletter: fino alla revoca del consenso</li>
              </ul>
            </section>

            <section>
              <h2>6. Diritti degli interessati</h2>
              <p>Hai diritto di:</p>
              <ul>
                <li>Accedere ai tuoi dati personali (art. 15 GDPR)</li>
                <li>Rettificare i dati inesatti (art. 16 GDPR)</li>
                <li>Cancellare i dati (art. 17 GDPR — &ldquo;diritto all&apos;oblio&rdquo;)</li>
                <li>Limitare il trattamento (art. 18 GDPR)</li>
                <li>Portabilità dei dati (art. 20 GDPR)</li>
                <li>Opporti al trattamento (art. 21 GDPR)</li>
                <li>Revocare il consenso in qualsiasi momento</li>
              </ul>
              <p>
                Per esercitare i tuoi diritti, scrivi a: privacy@fimbroker.it
              </p>
            </section>

            <section>
              <h2>7. Trasferimento dati extra-UE</h2>
              <p>
                Alcuni fornitori di servizi tecnologici utilizzati operano al di fuori dell&apos;Unione Europea:
              </p>
              <ul>
                <li>
                  <strong>Anthropic Ireland, Limited</strong> (Dublino, Irlanda) — elabora, tramite i
                  sistemi di IA descritti alla sezione 3, i messaggi dell&apos;assistente virtuale FIMA
                  e dell&apos;Agente Sinistri AI, i documenti caricati su &ldquo;Analizza
                  Polizza&rdquo; e su &ldquo;Verifica requisiti&rdquo; e, nella gestione interna, i documenti di polizza e le bozze delle
                  comunicazioni. I dati possono essere elaborati negli Stati Uniti da Anthropic, PBC;
                  il trasferimento avviene sulla base delle Clausole Contrattuali Standard (SCC)
                  approvate dalla Commissione Europea.
                </li>
                <li>
                  <strong>OpenAI Ireland Ltd</strong> (Dublino, Irlanda) — trascrive i messaggi vocali
                  che il personale FIM invia al proprio assistente interno e ne converte le risposte
                  in audio, e trascrive i messaggi vocali che i clienti inviano a FIM tramite WhatsApp,
                  come descritto alla sezione 3. I dati possono essere elaborati negli Stati
                  Uniti da società del gruppo OpenAI; il trasferimento avviene sulla base delle
                  Clausole Contrattuali Standard (SCC) approvate dalla Commissione Europea.
                </li>
                <li>
                  <strong>Google Analytics e Google Ads</strong> (Google Ireland Ltd, con trasferimento a
                  Google LLC, USA) — statistiche del sito e misurazione delle campagne, solo con il tuo
                  consenso. Il trasferimento avviene sulla base del Data Privacy Framework UE-USA e delle
                  Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Microsoft Clarity</strong> (Microsoft Ireland Operations Ltd, con trasferimento
                  a Microsoft Corporation, USA) — mappe dei clic e registrazione delle sessioni, solo con
                  il tuo consenso. Il trasferimento avviene sulla base del Data Privacy Framework UE-USA e
                  delle Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Functional Software, Inc.</strong> (Sentry, USA) — segnala gli errori tecnici
                  del sito. I dati sono raccolti in Germania; per l&apos;eventuale accesso dagli USA
                  valgono il Data Privacy Framework UE-USA e le Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Upstash, Inc.</strong> (USA) — conta le richieste per indirizzo IP e blocca gli
                  abusi dei moduli. Il trasferimento avviene sulla base delle Clausole Contrattuali
                  Standard (SCC).
                </li>
                <li>
                  <strong>Resend, Inc.</strong> (USA) — gestisce l&apos;invio delle email di conferma
                  per richieste di preventivo e messaggi di contatto, delle email interne con i documenti
                  allegati e della newsletter. Il trasferimento avviene sulla base delle
                  Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Google LLC</strong> (USA), tramite Google Ireland Ltd — archiviazione in cloud
                  dei documenti e delle copie di sicurezza del gestionale (Google Drive) e trascrizione
                  delle videochiamate di lavoro (Google Meet), come descritto alla sezione 3. Il
                  trasferimento avviene sulla base del Data Privacy Framework UE-USA e delle Clausole
                  Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Adobe Inc.</strong> (USA), tramite Adobe Systems Software Ireland Ltd —
                  digitalizzazione, conservazione e firma elettronica dei documenti (Adobe Acrobat,
                  Adobe Scan, Acrobat Sign). Il trasferimento avviene sulla base del Data Privacy
                  Framework UE-USA e delle Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Apple Inc.</strong> (USA), tramite Apple Distribution International Ltd
                  (Irlanda) — archiviazione in cloud dei documenti di lavoro e delle copie di sicurezza
                  cifrate (iCloud). Il trasferimento avviene sulla base del Data Privacy Framework UE-USA
                  e delle Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Vercel Inc.</strong> (USA) — infrastruttura su cui funzionano questo sito e il
                  gestionale interno di FIM. Il trasferimento avviene sulla base del Data Privacy
                  Framework UE-USA e delle Clausole Contrattuali Standard (SCC).
                </li>
                <li>
                  <strong>Meta Platforms Ireland Ltd</strong> (Irlanda), con trasferimento a Meta
                  Platforms, Inc. (USA) — servizio WhatsApp Business, usato per le comunicazioni con i
                  clienti, e, solo con il tuo consenso, Meta Pixel e Conversions API per misurare le
                  campagne su Facebook e Instagram. Il trasferimento avviene sulla base del Data Privacy Framework UE-USA e delle
                  Clausole Contrattuali Standard (SCC).
                </li>
              </ul>
              <p>
                Il database con i contatti, gli iscritti alla newsletter e le pratiche è gestito da{' '}
                <strong>Supabase</strong> e si trova in Irlanda.
              </p>
              <p>
                I predetti fornitori garantiscono un livello di protezione adeguato ai sensi degli artt. 45 e 46 GDPR.
                Per maggiori informazioni sui trasferimenti puoi scrivere a: privacy@fimbroker.it
              </p>
            </section>

            <section>
              <h2>8. Destinatari dei dati</h2>
              <p>Per dare seguito alla tua richiesta possiamo comunicare i dati a:</p>
              <ul>
                <li>imprese di assicurazione e loro agenzie, per preventivi, polizze e sinistri</li>
                <li>altri intermediari iscritti al RUI con cui collaboriamo e nostri collaboratori</li>
                <li>periti, medici e legali, nella gestione dei sinistri</li>
                <li>IVASS e altre autorità, quando la legge lo richiede</li>
                <li>
                  fornitori tecnici (hosting, database, posta, sicurezza, consulenza), che trattano i
                  dati per nostro conto come Responsabili del trattamento ai sensi dell&apos;art. 28 GDPR
                </li>
              </ul>
              <p>
                L&apos;elenco delle imprese è nella pagina{' '}
                <a href="/trasparenza#imprese" className="text-primary underline">Trasparenza</a>. I dati
                non vengono diffusi né venduti.
              </p>
            </section>

            <section>
              <h2>9. Conferimento dei dati</h2>
              <p>
                I dati contrassegnati come obbligatori nei moduli servono a rispondere: senza, non
                possiamo dare seguito alla richiesta. Quelli facoltativi e il consenso alle
                comunicazioni commerciali non incidono sul servizio.
              </p>
            </section>

            <section>
              <h2>10. Cookie</h2>
              <p>
                Per informazioni sull&apos;uso dei cookie, consulta la nostra{' '}
                <a href="/cookie-policy" className="text-primary underline">Cookie Policy</a>.
              </p>
            </section>

            <section>
              <h2>11. Reclami</h2>
              <p>
                Hai diritto di proporre reclamo all&apos;Autorità Garante per la Protezione
                dei Dati Personali (www.garanteprivacy.it).
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
