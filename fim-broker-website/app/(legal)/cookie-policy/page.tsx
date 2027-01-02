import type { Metadata } from 'next'
import Card from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Informativa sull\'uso dei cookie sul sito FIM Insurance Broker.',
  alternates: { canonical: '/cookie-policy' },
}

export default function CookiePolicyPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="container-custom">
        <Card padding="lg" className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-black text-primary mb-2">Cookie Policy</h1>
          <p className="text-gray-500 text-sm mb-8">Ultimo aggiornamento: Dicembre 2026</p>

          <div className="prose-fim space-y-8">
            <section>
              <h2>Cosa sono i cookie?</h2>
              <p>
                I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo
                (computer, tablet, smartphone) quando visiti un sito web. Insieme a tecnologie
                analoghe (es. pixel, local storage), servono a far funzionare il sito, ricordare
                le tue preferenze e, previo consenso, misurarne l&apos;utilizzo e supportare le
                attività di marketing.
              </p>
              <p>
                Questa informativa è resa ai sensi degli artt. 13 e 14 del Reg. UE 2016/679 (GDPR),
                dell&apos;art. 122 del D.Lgs. 196/2003 (Codice Privacy) e delle Linee guida del
                Garante per la protezione dei dati personali del 10 giugno 2021 sui cookie.
              </p>
            </section>

            <section>
              <h2>Consenso preventivo</h2>
              <p>
                I <strong>cookie tecnici</strong> non richiedono consenso e sono sempre attivi. Tutti
                i cookie <strong>analitici di terze parti</strong> e di <strong>marketing/profilazione</strong>
                vengono installati <strong>solo dopo che hai prestato il consenso</strong> tramite il
                banner che compare alla prima visita. Fino a quel momento, e se rifiuti, i programmi di
                Google, Microsoft e Meta non vengono caricati e non ricevono dati sulla tua visita.
                Se chiudi il banner con la X, restano attivi solo i cookie tecnici.
              </p>
              <p>
                Le due finalità sono <strong>indipendenti</strong>: dal pulsante
                &ldquo;Personalizza&rdquo; del banner puoi accettare i cookie analitici e rifiutare
                quelli di marketing, o viceversa. Accettare le statistiche non comporta in alcun caso
                il consenso alla profilazione pubblicitaria.
              </p>
            </section>

            <section>
              <h2>Tipologie di cookie utilizzati</h2>

              <h3>Cookie tecnici e funzionali (necessari)</h3>
              <p>
                Essenziali per il funzionamento del sito e per memorizzare le tue scelte. Non
                possono essere disabilitati e non richiedono consenso.
              </p>
              <ul>
                <li><strong>fim-cookie-consent</strong> (local storage): memorizza le tue preferenze sui cookie (durata: persistente fino a revoca/cancellazione)</li>
                <li><strong>fim_campagna</strong> (session storage): ricorda da dove sei arrivato sul sito (parametri utm della campagna, sito di provenienza, prima pagina vista e ora di arrivo), così sappiamo quale annuncio ha portato la richiesta che invii con un modulo. Non contiene dati personali e si cancella quando chiudi la scheda.</li>
                <li><strong>fim_utm</strong> e dati del modulo di preventivo (session storage): tengono i parametri della campagna e quello che hai già scritto quando passi da un modulo all&apos;altro. Si cancellano quando chiudi la scheda.</li>
                <li><strong>fim_session</strong> (cookie): tiene aperto l&apos;accesso all&apos;Area Cliente dopo che hai usato il link ricevuto via email (durata: 30 giorni, o fino all&apos;uscita)</li>
              </ul>

              <h3>Statistiche di visita senza cookie</h3>
              <p>
                Per sapere quante persone visitano il sito e quali pagine leggono usiamo{' '}
                <strong>Vercel Web Analytics</strong>, fornito da Vercel Inc., la piattaforma che
                ospita il sito. Non usa cookie, quindi non ti chiediamo il consenso. Le visite
                vengono contate in forma aggregata: per distinguere una visita dall&apos;altra Vercel
                usa un codice calcolato dalla richiesta del browser, che viene scartato dopo 24 ore e non permette
                di riconoscerti nei giorni successivi né su altri siti. Vediamo solo totali per
                pagina, provenienza, Paese e tipo di dispositivo, mai dati riferiti a una singola
                persona.
              </p>

              <h3>Cookie analitici (previo consenso)</h3>
              <p>
                Ci aiutano a capire come viene usato il sito per migliorarlo. Vengono attivati solo
                con il tuo consenso.
              </p>
              <ul>
                <li><strong>Google Analytics 4</strong> (_ga, _ga_*) — statistiche di navigazione con IP anonimizzato (durata: fino a 2 anni). Fornitore: Google Ireland Ltd.</li>
                <li><strong>Microsoft Clarity</strong> (_clck, _clsk e analoghi) — heatmap e registrazione aggregata delle sessioni per analisi di usabilità (durata: fino a 1 anno). Fornitore: Microsoft Ireland Operations Ltd.</li>
              </ul>

              <h3>Cookie di marketing / profilazione (previo consenso)</h3>
              <p>
                Utilizzati per misurare le campagne pubblicitarie e mostrare annunci pertinenti.
                Vengono attivati solo con il tuo consenso.
              </p>
              <ul>
                <li><strong>Google Ads</strong> (_gcl_au, _gcl_aw e la voce _gcl_ls della memoria del browser) — misurazione delle campagne e remarketing (durata: fino a 3 mesi). Gestito tramite Google Tag Manager. Fornitore: Google Ireland Ltd.</li>
                <li>
                  <strong>Identificativi di clic (gclid, fbclid)</strong> — se arrivi da un annuncio
                  Google o Meta, l&apos;identificativo del clic viene conservato nella voce
                  <em> fim_campagna</em> (session storage, fino alla chiusura della scheda) e allegato
                  alla richiesta che invii con un modulo, per sapere quale annuncio l&apos;ha generata.
                  Solo con il consenso di marketing: senza, non viene salvato né inviato.
                </li>
                <li><strong>Meta Pixel</strong> (Facebook/Instagram — _fbp e analoghi) — misurazione campagne e remarketing (durata: fino a 3 mesi). Fornitore: Meta Platforms Ireland Ltd.</li>
                <li>
                  <strong>Meta Conversions API</strong> — invio dal nostro server dei medesimi eventi
                  di conversione già rilevati dal Pixel, per attribuirli correttamente anche quando il
                  browser li blocca. I dati di contatto eventualmente indicati in un modulo (email,
                  telefono, nome) vengono trasmessi a Meta solo in forma cifrata con hash SHA-256, mai
                  in chiaro. Attivo solo con il consenso di marketing, esattamente come il Pixel.
                </li>
              </ul>

              <h3>Mappa di Google nella pagina Contatti</h3>
              <p>
                La mappa non si carica da sola. Se scegli &ldquo;Mostra la mappa&rdquo;, Google riceve
                il tuo indirizzo IP e può usare i propri cookie.
              </p>

              <h3>Gestione tag</h3>
              <p>
                Per centralizzare e governare i tag utilizziamo <strong>Google Tag Manager</strong>
                (GTM). Anche GTM si carica solo dopo il consenso. Se accetti i soli cookie analitici,
                Google Ads non viene caricato; se accetti i soli cookie di marketing, Google Analytics
                resta spento.
              </p>
            </section>

            <section>
              <h2>Come gestire o revocare il consenso</h2>
              <p>Puoi modificare o revocare le tue scelte in qualsiasi momento, con la stessa facilità con cui le hai prestate:</p>
              <ul>
                <li>
                  <strong>Link &ldquo;Preferenze cookie&rdquo;</strong>: presente nel footer di ogni pagina,
                  riapre il banner e ti consente di aggiornare o revocare il consenso. Alla revoca
                  cancelliamo i cookie analitici e di marketing già salvati e ricarichiamo la pagina.
                </li>
                <li>
                  <strong>Browser</strong>: ogni browser permette di bloccare o eliminare i cookie
                  nelle impostazioni privacy.
                </li>
                <li>
                  <strong>Opt-out di terze parti</strong>: Google Ads/Analytics su{' '}
                  <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">adssettings.google.com</a>;
                  preferenze pubblicitarie Meta dalle impostazioni del tuo account Facebook/Instagram.
                </li>
              </ul>
            </section>

            <section>
              <h2>Trasferimenti extra-UE e ulteriori informazioni</h2>
              <p>
                Alcuni fornitori (Google, Microsoft, Meta, Vercel) possono trattare dati anche al di fuori
                dell&apos;Unione Europea sulla base delle garanzie previste dagli artt. 44 ss. GDPR
                (Clausole Contrattuali Standard ed eventuali certificazioni Data Privacy Framework).
                Per il dettaglio sui trattamenti, le basi giuridiche e i tuoi diritti consulta la
                nostra <a href="/privacy-policy" className="text-primary underline">Privacy Policy</a>.
              </p>
            </section>

            <section>
              <h2>Aggiornamenti</h2>
              <p>
                Questa Cookie Policy può essere aggiornata per adeguarla a modifiche normative o agli
                strumenti utilizzati. Ti consigliamo di consultarla periodicamente. Per informazioni:{' '}
                <a href="mailto:privacy@fimbroker.it" className="text-primary underline">privacy@fimbroker.it</a>.
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
