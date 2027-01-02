import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import FaqSection from '@/components/ui/FaqSection'
import { professionistiFaq } from '@/lib/faq/professionisti'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { OG_BASE } from '@/lib/seo'
import { notaPremio } from '@/lib/prezzi'
import { linkWhatsApp } from '@/lib/whatsappSito'
import { RICONTATTO } from '@/lib/tempi'
import { Icona } from '@/components/icons/TettoIcons'
import {
  BARRE,
  BILANCIA,
  BORSA,
  CANTIERE,
  CEROTTO,
  COMPUTER,
  CRAVATTA,
  CRONOMETRO,
  ELENCO,
  LENTE,
  LUCCHETTO,
  MENTE,
  OMBRELLO,
  OSPEDALE,
  PERSONE,
  SQUADRA,
  TELEFONO,
} from '@/lib/icone'

export const metadata: Metadata = {
  title: 'Assicurazione per Professionisti — RC Professionale Obbligatoria',
  description:
    'RC Professionale per avvocati, commercialisti, ingegneri, consulenti e medici. Obbligatoria per legge, personalizzata per la tua categoria. Preventivo gratuito.',
  alternates: { canonical: '/soluzioni/professionisti' },
  openGraph: {
    ...OG_BASE,
    url: '/soluzioni/professionisti',
    images: [{ url: '/api/og?title=Professionisti&tag=Soluzioni&sub=RC+Professionale+obbligatoria%2C+tutela+legale%2C+cyber+risk.+Personalizzata+per+la+tua+categoria.', width: 1200, height: 630 }],
  },
  twitter: {
    images: ['/api/og?title=Professionisti&tag=Soluzioni&sub=RC+Professionale+obbligatoria%2C+tutela+legale%2C+cyber+risk.+Personalizzata+per+la+tua+categoria.'],
  },
}

const BROCHURE = {
  href: '/docs/rc-professionale-brochure.pdf',
  label: 'Brochure RC Professionale (PDF, 10 pagine)',
  desc: 'Le cinque parole da capire prima di firmare, cosa copre e cosa resta fuori, le obiezioni più comuni con la risposta, cosa serve per il preventivo. Senza premi in euro: quelli dipendono dalla tua categoria.',
}

const coverages = [
  {
    icon: BILANCIA,
    title: 'RC Professionale',
    desc: 'Copre i danni patrimoniali causati ai tuoi clienti per errori, omissioni o negligenze commesse nell\'esercizio della professione. Obbligatoria per la maggior parte delle categorie.',
    price: 'su preventivo',
  },
  {
    icon: OMBRELLO,
    title: 'Tutela Legale',
    desc: 'Copre le spese legali per difenderti da contestazioni ingiuste dei clienti. Serve soprattutto a chi è esposto a contenziosi.',
    price: 'su preventivo',
  },
  {
    icon: LUCCHETTO,
    title: 'Cyber Risk e Data Breach',
    desc: 'Se gestisci dati sensibili (commercialisti, medici, avvocati), un data breach comporta sanzioni GDPR e danni reputazionali. La cyber risk copre sia i costi legali che quelli di ripristino.',
    price: 'su preventivo',
  },
  {
    icon: CRAVATTA,
    title: 'D&O per STP e Studi Associati',
    desc: 'Directors & Officers per studi strutturati come STP o associazioni professionali. Copre gli amministratori da richieste di risarcimento per decisioni gestionali.',
    price: 'su preventivo',
  },
  {
    icon: CEROTTO,
    title: 'Infortuni Professionali',
    desc: 'Copre infortuni avvenuti nell\'esercizio della professione: da una caduta in studio a un incidente in sopralluogo. Complementare all\'INAIL per autonomi.',
    price: 'su preventivo',
  },
  {
    icon: BORSA,
    title: 'Perdita di Documenti',
    desc: 'Copre i costi di ricerca, ricostituzione o ripristino di documenti e archivi perduti o danneggiati. Particolarmente utile per studi legali e notarili.',
    price: 'inclusa in RC Prof.',
  },
]

const categories = [
  { name: 'Avvocati', icon: BILANCIA, obligation: 'Obbligatoria ex art. 12 L. 247/2012' },
  { name: 'Commercialisti', icon: BARRE, obligation: 'Obbligatoria D.P.R. 137/2012' },
  { name: 'Ingegneri e Architetti', icon: CANTIERE, obligation: 'Obbligatoria D.P.R. 137/2012' },
  { name: 'Medici e Professionisti Sanitari', icon: OSPEDALE, obligation: 'Obbligatoria L. 24/2017' },
  { name: 'Consulenti del Lavoro', icon: PERSONE, obligation: 'Obbligatoria D.P.R. 137/2012' },
  { name: 'Psicologi', icon: MENTE, obligation: 'Obbligatoria D.P.R. 137/2012' },
  { name: 'Geometri e Periti', icon: SQUADRA, obligation: 'Obbligatoria D.P.R. 137/2012' },
  { name: 'Consulenti IT e Digital', icon: COMPUTER, obligation: 'Raccomandata — alta esposizione cyber' },
]

export default function ProfessionistiPage() {
  return (
    <div>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Soluzioni', href: '/soluzioni' },
          { name: 'Professionisti', href: '/soluzioni/professionisti' },
        ]}
      />
      {/* Hero */}
      <section className="gradient-primary py-16 md:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full" />
        </div>
        <div className="container-custom relative">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/soluzioni" className="hover:text-white transition-colors">Soluzioni</Link>
            <span>/</span>
            <span className="text-white/80">Professionisti</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                <span className="w-2 h-2 bg-accent rounded-full" />
                Obbligatoria per legge per molte categorie
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                RC Professionale<br />
                <span className="text-accent">su misura</span> per la tua categoria
              </h1>
              <p className="text-xl text-white/80 leading-relaxed mb-8">
                Avvocato, commercialista, ingegnere, medico, consulente: un errore professionale può costarti anni di lavoro.
                FIM trova la polizza più adatta alla tua categoria e al tuo volume d&apos;affari — confrontando le compagnie del mercato.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
                  Preventivo RC Professionale
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <a
                  href={linkWhatsApp('Ciao, cerco una RC professionale', '/soluzioni/professionisti')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20c05c] text-primary font-semibold text-lg px-8 py-4 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Scrivici su WhatsApp
                </a>
                <a href={BROCHURE.href} className="btn-outline-white text-lg px-8 py-4">
                  Scarica la brochure (PDF)
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <Image
                  src="/images/brand/professionisti-hero.jpg"
                  alt="Protezione professionale FIM Insurance Broker"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 0vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container-custom">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
            Categorie che proteggiamo
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <div key={cat.name} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2">
                <Icona forma={cat.icon} size={20} className="text-primary" />
                <div>
                  <div className="text-sm font-semibold text-gray-700">{cat.name}</div>
                  <div className="text-xs text-gray-500">{cat.obligation}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverages */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Cosa copriamo
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Coperture per professionisti
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ogni categoria professionale ha esposizioni specifiche. Costruiamo il pacchetto giusto per la tua attività.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coverages.map((cov) => (
              <Card key={cov.title} className="flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <Icona forma={cov.icon} size={48} className="text-primary" />
                  <span className="text-xs font-bold text-accent-cta bg-accent/10 px-3 py-1 rounded-full">
                    {cov.price}
                  </span>
                </div>
                <h3 className="font-bold text-primary text-lg mb-2">{cov.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">{cov.desc}</p>
              </Card>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6">
            {notaPremio('categoria professionale, fatturato, massimale scelto e storico sinistri')}
          </p>
          <p className="text-center text-gray-600 mt-6">
            Lavori da solo, con la partita IVA?{' '}
            <Link href="/blog/rc-professionale-freelance-partite-iva" className="text-primary font-semibold underline">
              La RC professionale per freelance: cosa copre e quando è obbligatoria
            </Link>
          </p>
        </div>
      </section>

      {/* Brochure */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3">
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
                Da leggere prima del rinnovo
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-primary mb-3">
                Dieci pagine per capire cosa stai firmando
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Claims made, retroattività, postuma, massimale, franchigia: sono le cinque parole che decidono se una
                RC professionale vale qualcosa il giorno in cui serve. La brochure le spiega una per una, dice cosa
                copre e cosa resta fuori, e risponde alle frasi che sentiamo più spesso, a partire da
                &laquo;ce l&apos;ho già, me l&apos;ha fatta la convenzione dell&apos;Ordine&raquo;.
              </p>
            </div>
            <div className="lg:col-span-2">
              <a
                href={BROCHURE.href}
                className="flex items-start gap-4 bg-gray-50 border border-gray-200 hover:border-primary/40 rounded-xl p-5 transition-colors group"
              >
                <span className="w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center flex-shrink-0 text-xs font-black">PDF</span>
                <span>
                  <span className="block font-bold text-primary group-hover:underline">{BROCHURE.label}</span>
                  <span className="block text-sm text-gray-600 mt-1">{BROCHURE.desc}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why FIM for professionals */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-accent/10 text-accent-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
                Il vantaggio FIM
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-primary mb-6">
                Perché affidarsi a FIM per la tua RC professionale
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: ELENCO,
                    title: 'Conosciamo la tua categoria',
                    desc: 'Ogni professione ha norme diverse. Ti guidiamo tra obblighi di legge, massimali minimi e clausole critiche senza che tu debba studiare il codice civile.',
                  },
                  {
                    icon: LENTE,
                    title: 'Confrontiamo il mercato per te',
                    desc: 'Non rappresentiamo una sola compagnia: confrontiamo AXA, Allianz, Generali, HDI e le altre con cui lavoriamo e mettiamo a confronto coperture e premi.',
                  },
                  {
                    icon: CRONOMETRO,
                    title: 'Confronto delle offerte',
                    desc: `Compila il form con i tuoi dati: fatturato, categoria e massimale. Ti ricontattiamo ${RICONTATTO} e ti presentiamo il confronto appena le compagnie hanno quotato.`,
                  },
                  {
                    icon: PERSONE,
                    title: 'Ti seguiamo in caso di sinistro',
                    desc: "Un cliente ti contesta? Non affronti la situazione da solo. Il nostro ufficio sinistri ti supporta dalla denuncia alla liquidazione.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <Icona forma={item.icon} size={40} className="text-primary" />
                    <div>
                      <h3 className="font-bold text-primary mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-black mb-6">Preventivo rapido in 3 minuti</h3>
              <div className="space-y-4 mb-8">
                {[
                  'Seleziona la tua categoria professionale',
                  'Indica il tuo fatturato annuo',
                  'Scegli il massimale desiderato',
                  `Ti ricontattiamo ${RICONTATTO}`,
                ].map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-accent-cta text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-white/90 text-sm">{step}</span>
                  </div>
                ))}
              </div>
              <Link href="/preventivo" className="btn-primary w-full text-center block text-lg py-4">
                Inizia il preventivo
              </Link>
              <p className="text-center text-white/60 text-xs mt-3">Gratuito, senza impegno: ti ricontattiamo {RICONTATTO}</p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={professionistiFaq.items} cta={professionistiFaq.cta} />

      {/* Second Opinion */}
      <section className="section-padding bg-primary/5 border-t border-primary/10">
        <div className="container-custom max-w-3xl text-center">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Per professionisti con polizze esistenti</p>
          <h2 className="text-2xl font-bold text-primary mb-3">Hai già una RC professionale? Scopri se ti copre davvero</h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Inviaci il PDF del tuo contratto attuale. Un consulente FIM analizza massimali, esclusioni e lacune
            e ti risponde con la <strong>Gap Analysis gratuita</strong>, senza impegno.
          </p>
          <Link href="/seconda-opinione" className="btn-primary inline-block">
            Richiedi la Second Opinion gratuita →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Sei in regola con la tua RC professionale?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Verifica subito la tua copertura attuale o richiedi un preventivo. Ti ricontattiamo {RICONTATTO}.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
              Richiedi Preventivo
            </Link>
            <a href="tel:+390696883381" className="btn-outline-white text-lg px-8 py-4">
              <Icona forma={TELEFONO} size={20} />
              06 96883381
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
