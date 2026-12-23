import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { OG_BASE } from '@/lib/seo'
import { RICONTATTO } from '@/lib/tempi'
import { altreZone, zonaHref } from '@/lib/zone'
import RcaProvinciaLatina from '@/components/osservatorio/RcaProvinciaLatina'
import { Icona } from '@/components/icons/TettoIcons'
import {
  AUTO,
  BARRE,
  BILANCIA,
  CASA,
  CHIAVE,
  CONDOMINIO,
  CRONOMETRO,
  CUORE,
  FRANA,
  PALAZZO,
  PERSONE,
  POSTA,
  SEGNAPOSTO,
  SERRA,
  SPIAGGIA,
  TELEFONO,
} from '@/lib/icone'

const CITY = 'Latina'
const SLUG = 'broker-assicurativo-latina'
const BASE_URL = 'https://www.fimbroker.it'

// La landing geo NON ridichiara l'organizzazione (lo schema completo
// InsuranceAgency è già nel root layout). Qui dichiariamo solo una
// WebPage che fa riferimento all'org tramite @id e specifica le
// aree servite per questa pagina — evita lo schema duplicato segnalato
// nell'audit SEO 2026-05-26.
const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/${SLUG}`,
  url: `${BASE_URL}/${SLUG}`,
  name: `Broker Assicurativo a ${CITY} — FIM Insurance Broker`,
  inLanguage: 'it-IT',
  isPartOf: { '@id': `${BASE_URL}/#website` },
  about: { '@id': `${BASE_URL}/#organization` },
  primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE_URL}/opengraph-image` },
  // Service "Brokeraggio assicurativo" servito a Latina — segnale geo forte
  // senza ridichiarare l'organizzazione.
  mainEntity: {
    '@type': 'Service',
    serviceType: 'Brokeraggio assicurativo',
    provider: { '@id': `${BASE_URL}/#organization` },
    areaServed: [
      { '@type': 'City', name: 'Latina' },
      { '@type': 'AdministrativeArea', name: 'Provincia di Latina' },
    ],
  },
}

// Titolo e testi riscritti il 12/12/2026 sui dati di Search Console (4/4-10/12/2026):
// "assicurazioni latina" in posizione 36, "broker latina" in 8,7. La pagina era lo
// stesso stampino di Cisterna e Aprilia con il nome della città cambiato e nessun
// link dal resto del sito: ora ha contenuti suoi (rischi della provincia, domande
// frequenti) e il footer la linka (lib/zone.ts).
// 67 caratteri: dentro la soglia di Google, con "assicurazioni" e "Latina" in testa.
export const metadata: Metadata = {
  title: { absolute: `Broker Assicurativo e Assicurazioni a ${CITY} | FIM Insurance Broker` },
  description: `Assicurazioni a ${CITY} e provincia con un broker indipendente: auto, casa, impresa, scuole. Più compagnie a confronto, sede a Cisterna, analisi gratuita.`,
  openGraph: {
    ...OG_BASE,
    url: `/${SLUG}`,
    images: [{ url: `/api/og?title=Broker+Assicurativo+a+${CITY}&tag=FIM+Insurance+Broker&sub=Confrontiamo+più+compagnie.+Preventivo+gratuito.`, width: 1200, height: 630 }],
  },
  alternates: { canonical: `/${SLUG}` },
}

const servizi = [
  { icon: AUTO, title: 'RC Auto e Moto', href: '/servizi/assicurazione-auto', desc: `Le offerte di più compagnie a confronto per chi guida a ${CITY} e provincia, con le garanzie spiegate una per una.` },
  { icon: CASA, title: 'Assicurazione Casa', href: '/servizi/assicurazione-casa', desc: 'Incendio, furto, acqua condotta, eventi naturali: cosa copre la polizza e cosa lascia fuori.' },
  { icon: CUORE, title: 'Polizze Vita e Salute', href: '/servizi/assicurazione-vita', desc: 'Coperture vita, infortuni e spese mediche per te e la tua famiglia.' },
  { icon: PALAZZO, title: 'Polizze Aziendali', href: '/servizi/polizze-aziendali', desc: `RC professionale, cyber risk, D&O e welfare per le imprese della provincia di ${CITY}.` },
  { icon: CONDOMINIO, title: 'Condomini e Fabbricati', href: '/soluzioni/condomini', desc: 'Globale fabbricati, RC del condominio e copertura catastrofale.' },
  { icon: BILANCIA, title: 'Tutela Legale', href: '/servizi/tutela-legale-aziende', desc: 'Le spese legali quando una controversia arriva davvero, per privati e imprese.' },
]

// Contenuto solo di questa pagina: i rischi tipici della provincia, ognuno con la
// pagina che lo spiega per esteso.
const rischiLocali = [
  {
    icon: FRANA,
    title: 'Alluvioni e frane, comune per comune',
    href: '/soluzioni/catastrofi-naturali/latina',
    desc: 'In provincia il rischio cambia da un comune all\'altro. Abbiamo letto i dati ISPRA dei 33 comuni: guarda il tuo prima di assicurare casa, negozio o capannone.',
  },
  {
    icon: SERRA,
    title: 'Serre e aziende agricole',
    href: '/soluzioni/aziende-agricole',
    desc: 'Grandine sulle serre, trattori sulla provinciale, personale stagionale. Le polizze per chi lavora la terra nell\'Agro Pontino.',
  },
  {
    icon: SPIAGGIA,
    title: 'Stabilimenti sul litorale',
    href: '/soluzioni/stabilimenti-balneari',
    desc: 'RC verso i bagnanti, mareggiate d\'inverno, strutture in spiaggia, bar e ristorazione. Per chi gestisce un lido da Sabaudia a Sperlonga.',
  },
  {
    icon: CHIAVE,
    title: 'Case in affitto breve',
    href: '/soluzioni/affitti-brevi-litorale-pontino',
    desc: 'La polizza casa è scritta per chi ci abita: se la affitti agli ospiti e non lo dichiari, al sinistro può non rispondere. Ospiti, vicini e CIN spiegati.',
  },
]

const vantaggi = [
  { icon: BILANCIA, title: 'Indipendenza totale', desc: `Non rappresentiamo nessuna compagnia: a ${CITY} lavoriamo solo per il tuo interesse.` },
  { icon: BARRE, title: 'Più compagnie a confronto', desc: 'Allianz, Generali, AXA, HDI, Unipol, Prima e le altre con cui collaboriamo.' },
  { icon: PERSONE, title: 'Consulente dedicato', desc: 'Un professionista che conosce il tuo nome, non un call center.' },
  { icon: CRONOMETRO, title: 'Gestione sinistri', desc: 'Ti seguiamo dalla denuncia alla liquidazione e teniamo noi i contatti con la compagnia.' },
]

const domande = [
  {
    domanda: 'Devo venire a Cisterna per fare una polizza?',
    risposta: 'No. Gran parte del lavoro si fa per telefono, per email o in videocall. Se preferisci parlarne di persona, la sede è in via Roma 41 a Cisterna di Latina, a pochi chilometri dal capoluogo.',
    link: { href: '/prenota-consulenza', label: 'Prenota una consulenza' },
  },
  {
    domanda: `Ho già le polizze con un'agenzia di ${CITY}: ha senso sentirvi?`,
    risposta: 'Sì. Ci porti le polizze in corso, le leggiamo e ti diciamo cosa coprono e cosa lasciano fuori. Solo dopo si decide se cambiare qualcosa, e la lettura non la paghi.',
    link: { href: '/contatti', label: 'Scrivici o chiamaci' },
  },
  {
    domanda: 'Che differenza c\'è tra un broker e un agente?',
    risposta: 'L\'agente ha il mandato di una o più compagnie e ne vende i prodotti. Il broker lavora su incarico del cliente: noi mettiamo a confronto le offerte delle compagnie con cui lavoriamo e ti diciamo quale copertura regge per il tuo caso.',
    link: { href: '/blog/differenza-broker-agente-assicurativo', label: 'Le differenze, spiegate per bene' },
  },
  {
    domanda: 'Se ho un sinistro, chi mi segue?',
    risposta: 'Noi, dalla denuncia alla liquidazione. Teniamo i contatti con la compagnia e ti diciamo a che punto è la pratica, così non devi rincorrere nessuno.',
    link: { href: '/sinistri', label: 'Come gestiamo i sinistri' },
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: domande.map((d) => ({
    '@type': 'Question',
    name: d.domanda,
    acceptedAnswer: { '@type': 'Answer', text: d.risposta },
  })),
}

export default function BrokerLatina() {
  const altre = altreZone(SLUG)

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: `Broker a ${CITY}`, href: `/${SLUG}` }]} />
      {/* Hero */}
      <section className="gradient-primary py-16 md:py-24 text-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 border border-white/20 text-sm px-4 py-1.5 rounded-full mb-4">
              <Icona forma={SEGNAPOSTO} size={16} className="inline-block align-[-0.15em] mr-2" />{CITY} e provincia
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-6">
              Broker assicurativo a <span className="text-accent">{CITY}</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              Siamo un broker indipendente con sede a Cisterna, a pochi chilometri da {CITY}.
              Mettiamo a confronto le offerte delle compagnie con cui lavoriamo, ti diciamo cosa copre davvero
              ogni polizza e da cosa dipende il premio, prima che tu firmi.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/preventivo" className="btn-primary px-6 py-3">
                Preventivo Gratuito
              </Link>
              <a href="tel:+390696883381" className="btn-outline-white px-6 py-3">
                <Icona forma={TELEFONO} size={18} />
                06 96883381
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Servizi nella zona */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="inline-block bg-accent/10 text-accent-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              I nostri servizi
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Assicurazioni a {CITY}: cosa possiamo fare per te
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Dalla RC auto alle coperture aziendali, per privati, famiglie, professionisti
              e PMI della provincia di {CITY}.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servizi.map((s) => (
              <Link key={s.title} href={s.href} className="block h-full group">
                <Card hover className="h-full">
                  <Icona forma={s.icon} size={56} className="mb-4 text-primary" />
                  <h3 className="font-black text-primary text-lg mb-2 group-hover:underline">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rischi della provincia */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Provincia di {CITY}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              I rischi che vediamo qui, non in un catalogo
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Canali di bonifica, serre, il mare e le case affittate d&apos;estate.
              La provincia ha rischi suoi, e una polizza presa a scatola chiusa spesso non li guarda.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rischiLocali.map((r) => (
              <Link key={r.title} href={r.href} className="block h-full group">
                <Card hover className="h-full flex gap-5 items-start">
                  <Icona forma={r.icon} size={56} className="shrink-0 text-primary" />
                  <div>
                    <h3 className="font-black text-primary text-lg mb-2 group-hover:underline">{r.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RC auto in provincia: dato IVASS dell'Osservatorio */}
      <RcaProvinciaLatina citta={CITY} />

      {/* Dipartimento Scuole */}
      <section className="py-10 bg-primary/5 border-y border-primary/10">
        <div className="container-custom flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-accent-cta uppercase tracking-widest mb-1">Dipartimento Scuole</p>
            <h2 className="text-xl md:text-2xl font-black text-primary mb-1">Istituti scolastici di {CITY} e provincia</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Check-up gratuito delle polizze in essere, capitolato tecnico e confronto delle offerte.
              Il broker della scuola, senza oneri per l&apos;istituto.
            </p>
          </div>
          <Link href="/soluzioni/scuole" className="btn-secondary whitespace-nowrap">
            Scopri il servizio per le scuole
          </Link>
        </div>
      </section>

      {/* Perché scegliere FIM */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
                Perché FIM
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-primary mb-6">
                Perché scegliere un broker indipendente a {CITY}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                L&apos;agente lavora per la compagnia, il broker lavora per te. Detta così sembra
                uno slogan, ma cambia la domanda di partenza: non &laquo;quale prodotto ti vendo&raquo;
                ma &laquo;cosa ti serve davvero coprire&raquo;.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                È un mestiere di famiglia dal 1993, e lo facciamo qui: la sede è a Cisterna,
                i clienti stanno a {CITY}, ad Aprilia, sul litorale e nel resto della provincia.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/chi-siamo" className="text-primary font-semibold hover:underline">
                  Scopri chi siamo →
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vantaggi.map((v) => (
                <Card key={v.title} className="h-full">
                  <Icona forma={v.icon} size={48} className="mb-3 text-primary" />
                  <h3 className="font-bold text-primary mb-1">{v.title}</h3>
                  <p className="text-gray-600 text-sm">{v.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domande frequenti */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl font-black text-primary mb-8 text-center">
            Le domande che ci fanno da {CITY}
          </h2>
          <div className="space-y-4">
            {domande.map((d) => (
              <Card key={d.domanda}>
                <h3 className="font-bold text-primary text-lg mb-2">{d.domanda}</h3>
                <p className="text-gray-700 leading-relaxed mb-3">{d.risposta}</p>
                <Link href={d.link.href} className="text-primary text-sm font-semibold hover:underline">
                  {d.link.label} →
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Come raggiungerci */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-primary mb-4">
              Dove trovarci
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              La sede è a Cisterna di Latina, a pochi chilometri dal capoluogo. Se non hai tempo
              di passare, la consulenza si fa anche per telefono o in videocall.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <Icona forma={SEGNAPOSTO} size={48} className="mb-3 mx-auto text-primary" />
              <h3 className="font-bold text-primary mb-1">Sede</h3>
              <p className="text-gray-600 text-sm">Via Roma 41<br />04012 Cisterna di Latina (LT)</p>
            </Card>
            <Card className="text-center">
              <Icona forma={TELEFONO} size={48} className="mb-3 mx-auto text-primary" />
              <h3 className="font-bold text-primary mb-1">Telefono</h3>
              <p className="text-gray-600 text-sm">+39 06 96883381<br />Lun-Ven 9:30-13:00 / 15:30-18:30</p>
            </Card>
            <Card className="text-center">
              <Icona forma={POSTA} size={48} className="mb-3 mx-auto text-primary" />
              <h3 className="font-bold text-primary mb-1">Email</h3>
              <p className="text-gray-600 text-sm">info@fimbroker.it<br />Ti ricontattiamo {RICONTATTO}</p>
            </Card>
          </div>
          <p className="text-center text-gray-600 text-sm mt-8">
            Lavoriamo anche{' '}
            {altre.map((z, i) => (
              <span key={z.slug}>
                {i > 0 && ' e '}
                {z.prep}{' '}
                <Link href={zonaHref(z)} className="text-primary font-semibold hover:underline">
                  {z.citta}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            Richiedi un preventivo gratuito a {CITY}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Compila il modulo online o chiamaci. Ti ricontattiamo {RICONTATTO} per il tuo preventivo personalizzato
            con le offerte di più compagnie a confronto.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
              Richiedi Preventivo
            </Link>
            <Link href="/prenota-consulenza" className="btn-outline-white text-lg px-8 py-4">
              Prenota Consulenza
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
