import type { Metadata } from 'next'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import Link from 'next/link'
import { AUTHORS, buildPersonSchema } from '@/lib/authors'
import { COMPAGNIE_NOMI, COMPAGNIE_NUMERO } from '@/lib/compagnie'
import { OG_BASE } from '@/lib/seo'
import { linkWhatsApp } from '@/lib/whatsappSito'
import { RICONTATTO } from '@/lib/tempi'
import { RUI_NUMERO } from '@/lib/compliance'
import { CappelloTetto, Icona } from '@/components/icons/TettoIcons'
import { ANALISI, BANDIERA, BILANCIA, BORSA, BUSSOLA, LUCCHETTO, REGOLE, SCARICA } from '@/lib/icone'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.fimbroker.it'

// AboutPage schema con `mainEntity` = elenco Person del team.
// I 4 membri sono dichiarati con worksFor → org @id, expertise, ruolo.
// Segnala a Google e ai motori generativi (ChatGPT/Claude/Perplexity)
// chi è dietro al broker — fondamentale per E-E-A-T su YMYL.
const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${BASE_URL}/chi-siamo`,
  url: `${BASE_URL}/chi-siamo`,
  name: 'Chi Siamo — FIM Insurance Broker',
  about: { '@id': `${BASE_URL}/#organization` },
  mainEntity: Object.values(AUTHORS).map((a) => buildPersonSchema(a)),
}

export const metadata: Metadata = {
  title: 'Chi Siamo',
  description: 'FIM Insurance Broker: un mestiere di famiglia dal 1993, al servizio di privati e aziende. Broker indipendente iscritto RUI IVASS, partner delle principali compagnie assicurative.',
  alternates: { canonical: '/chi-siamo' },
  openGraph: {
    ...OG_BASE,
    url: '/chi-siamo',
    images: [{ url: '/api/og?title=Chi+Siamo&tag=FIM+Insurance+Broker&sub=Un+mestiere+di+famiglia+dal+1993.+Broker+indipendente+iscritto+RUI+IVASS.', width: 1200, height: 630 }],
  },
  twitter: {
    images: ['/api/og?title=Chi+Siamo&tag=FIM+Insurance+Broker&sub=Un+mestiere+di+famiglia+dal+1993.+Broker+indipendente+iscritto+RUI+IVASS.'],
  },
}

// Slug allineati a `lib/authors.ts` per consentire ancoraggi profondi
// (es. /chi-siamo#arturo-manzo) usati come `url` nel Person schema.
const team = [
  {
    slug: 'arturo-manzo',
    name: 'Arturo Manzo',
    role: 'CEO & Fondatore',
    bio: 'Nel mestiere dal 2004 e fondatore della S.a.s. nel 2012, Arturo guida l\'azienda con oltre vent\'anni di esperienza nel brokeraggio assicurativo. Specializzato in polizze aziendali complesse e risk management per PMI.',
    specializations: ['Polizze Aziendali', 'Risk Management', 'D&O'],
    photo: '/images/team/arturomanzo.jpg',
  },
  {
    slug: 'sabrina-pazzaglini',
    name: 'Sabrina Pazzaglini',
    role: 'Consulente Senior — Privati',
    bio: 'Sabrina è specializzata nella protezione di famiglie e privati. Dalla casa all\'auto, alla salute: costruisce coperture su misura con attenzione ai dettagli e un approccio orientato alla relazione di lungo periodo.',
    specializations: ['Auto & Casa', 'Vita & Salute', 'Polizze Viaggio'],
    photo: '/images/team/sabrinapazzaglini.jpg',
  },
  {
    slug: 'luciano-manzo',
    name: 'Luciano Manzo',
    role: 'Responsabile Sinistri',
    bio: 'Luciano segue i clienti in ogni fase del sinistro: dalla denuncia alla liquidazione. La sua esperienza pluriennale garantisce gestione rapida e risultati concreti nel momento del bisogno.',
    specializations: ['Gestione Sinistri', 'RC Professionale', 'Tutela Legale'],
    photo: '/images/team/lucianomanzo.jpg',
  },
  {
    slug: 'nazario-manzo',
    name: 'Nazario Manzo',
    role: 'Consulente Senior — Aziende & PMI',
    bio: 'Specializzato in soluzioni assicurative per piccole e medie imprese, Nazario aiuta gli imprenditori a proteggere il patrimonio aziendale con polizze cyber, RC e welfare per i dipendenti.',
    specializations: ['Polizze Cyber', 'Flotte Aziendali', 'Welfare'],
    photo: '/images/team/nazariomanzo.jpg',
  },
]

const certifications = [
  {
    icon: BORSA,
    title: 'Garanzia RC Professionale',
    desc: 'Copertura assicurativa per responsabilità civile professionale come previsto dalla normativa vigente.',
    badge: 'D.Lgs 209/2005',
  },
  {
    icon: LUCCHETTO,
    title: 'Conformità GDPR',
    desc: 'Trattamento dei dati personali nel pieno rispetto del Regolamento UE 2016/679 e del Codice Privacy.',
    badge: 'Reg. UE 2016/679',
  },
  {
    icon: REGOLE,
    title: 'Regole di comportamento IDD',
    desc: 'Distribuzione assicurativa conforme alla Direttiva IDD recepita in Italia con il D.Lgs. 68/2018.',
    badge: 'D.Lgs 68/2018',
  },
]

const milestones = [
  { year: '1993', event: 'Inizia a Cisterna di Latina l\'attivit\u00e0 assicurativa di famiglia' },
  { year: '2004', event: 'Arturo Manzo entra nell\'attivit\u00e0' },
  { year: '2008', event: 'Ampliamento del team e apertura a nuovi segmenti di mercato' },
  { year: '2012', event: 'Nasce FIM Insurance Broker S.a.s. di Manzo Arturo & C.' },
  { year: '2016', event: 'Lancio del portale online per preventivi digitali' },
  { year: '2019', event: 'Espansione delle partnership con le principali compagnie assicurative' },
  { year: '2023', event: 'Integrazione assistente AI FIMA per supporto clienti' },
  { year: '2024', event: 'Crescita continua del portafoglio clienti soddisfatti' },
]

export default function ChiSiamoPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      {/* Hero */}
      <section className="relative py-16 md:py-24 text-white overflow-hidden">
        <Image
          src="/images/brand/cityscape.jpg"
          alt="FIM Insurance Broker — Al tuo fianco, ovunque tu vada"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 border border-white/20 text-sm px-4 py-1.5 rounded-full mb-4">
              Chi Siamo
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-6">
              I traduttori della <span className="text-accent">complessità</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Nel labirinto dell&apos;incertezza, la chiarezza è il lusso più grande.
              FIM non si limita a proteggere ciò che hai costruito: crea le fondamenta sicure su cui puoi costruire il tuo domani.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-last lg:order-first">
              <Image
                src="/images/brand/consultant.jpg"
                alt="Consulente FIM Insurance Broker — esperienza e competenza al tuo servizio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
                La nostra missione
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-primary mb-6">
                Il Saggio e il Navigatore
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Decodifichiamo il rischio per trasformarlo in opportunità. Con FIM, l&apos;assicurazione smette
                di essere un obbligo difensivo e diventa la tua mossa più strategica.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Il <strong className="text-primary">Saggio</strong> in noi ricerca la verità: analisi oggettive, competenza tecnica, trasparenza assoluta.
                Il <strong className="text-primary">Navigatore</strong> prende il timone quando le cose si fanno complesse: sinistri, contenziosi, scadenze critiche.
                Insieme, siamo il partner che ogni imprenditore e ogni famiglia merita.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '30+', label: 'Anni di mestiere' },
                  { value: COMPAGNIE_NUMERO, label: 'Compagnie e partner' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className="text-2xl font-black text-primary">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 mt-6">
                {[
                  { icon: ANALISI, title: 'Analisi oggettiva', desc: 'Dati concreti, non opinioni. Cerchiamo la verità nei numeri e prima della firma ti diciamo come siamo remunerati.' },
                  { icon: BUSSOLA, title: 'Guida nella complessità', desc: 'Prendiamo il timone nei momenti critici: sinistri, contenziosi, rinnovi strategici.' },
                  { icon: BANDIERA, title: 'Visione strategica', desc: 'L\'assicurazione non è un costo: è un investimento. Ti aiutiamo a pianificare per crescere.' },
                  { icon: BILANCIA, title: 'Indipendenza assoluta', desc: 'Non rappresentiamo compagnie. Le offerte dei nostri partner confrontate con un solo obiettivo: il tuo.' },
                ].map((val) => (
                  <Card key={val.title} className="flex items-start gap-4">
                    <Icona forma={val.icon} size={44} className="text-primary" />
                    <div>
                      <h3 className="font-bold text-primary mb-0.5">{val.title}</h3>
                      <p className="text-gray-600 text-sm">{val.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="inline-block bg-accent/10 text-accent-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Il nostro team
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Persone reali, competenze reali
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Quando chiami FIM, parli con una persona che conosce il tuo nome e la tua situazione.
              Non un call center, non un algoritmo.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              // id={member.slug} consente l'ancoraggio profondo dai link
              // generati nello schema Person (Author URL).
              <div key={member.slug} id={member.slug} className="group scroll-mt-24">
                {/* Photo */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5 shadow-md">
                  <Image
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="font-black text-lg leading-tight">{member.name}</div>
                    <div className="text-accent-cta text-sm font-semibold">{member.role}</div>
                  </div>
                </div>
                {/* Bio */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                {/* Specializations */}
                <div className="flex flex-wrap gap-2">
                  {member.specializations.map((spec) => (
                    <span
                      key={spec}
                      className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* CTA sotto il team */}
          <div className="mt-14 bg-white rounded-2xl border border-gray-100 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div>
              <h3 className="text-xl font-black text-primary mb-2">Vuoi parlare direttamente con noi?</h3>
              <p className="text-gray-600">Prenota una consulenza gratuita: ti ricontattiamo {RICONTATTO}.</p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link href="/prenota-consulenza" className="btn-primary px-6 py-3">
                Prenota consulenza
              </Link>
              <a
                href={linkWhatsApp('Ciao, vorrei parlare con un consulente', '/chi-siamo')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20c05c] text-primary font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              {/* Brochure istituzionale: PDF statico in public/docs, nessuna route dedicata */}
              <a
                href="/docs/brochure-istituzionale-fim.pdf"
                download
                className="btn-secondary px-6 py-3"
              >
                <Icona forma={SCARICA} size={24} />
                Scarica la brochure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">La nostra storia</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20" />
              <div className="space-y-6">
                {milestones.map((m) => (
                  <div key={m.year} className="flex gap-6 relative">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-accent font-black text-xs z-10">
                      {m.year}
                    </div>
                    <div className="flex-1 pt-3">
                      <p className="text-gray-700">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Autorizzazioni & Conformità
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Non crederci sulla parola. Controlla.
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Operiamo nel pieno rispetto della normativa italiana ed europea in materia di intermediazione assicurativa.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
            {/* La prova: il numero RUI sotto il tetto del logo */}
            <div className="mx-auto w-full max-w-[22rem]">
              <CappelloTetto />
              <div className="-mt-px rounded-b-2xl bg-primary px-5 pb-8 pt-1 text-center text-white sm:px-8">
                <h3 className="font-bold">Iscrizione RUI IVASS</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-white/80">Sezione B</p>
                <p className="my-5 text-3xl font-black tabular-nums tracking-wide text-gold sm:text-4xl">{RUI_NUMERO}</p>
                <p className="text-sm leading-relaxed text-white/80">
                  Regolarmente iscritti nel Registro Unico degli Intermediari Assicurativi (RUI) tenuto dall&apos;IVASS.
                </p>
                <a
                  href="https://ruipubblico.ivass.it/rui-pubblica/ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent-cta px-5 py-3 font-semibold text-white transition-colors hover:bg-accent-cta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Cercaci nel RUI
                </a>
                <p className="mt-4 text-xs leading-relaxed text-white/80">
                  FIM Insurance Broker S.a.s.
                  <br />
                  P.IVA 02637640596
                </p>
              </div>
            </div>
            <ul className="divide-y divide-gray-200">
              {certifications.map((cert) => (
                <li key={cert.title} className="flex items-start gap-5 py-7 sm:gap-7">
                  <Icona forma={cert.icon} size={64} className="text-primary" />
                  <div>
                    <h3 className="text-lg font-bold text-primary">{cert.title}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-accent-cta">{cert.badge}</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{cert.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Partner Companies */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Le Nostre Compagnie Partner
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Le compagnie con cui lavoriamo
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Come broker indipendente, lavoriamo con compagnie italiane e internazionali, direttamente o tramite altri intermediari. Confrontiamo le offerte per trovare la soluzione più adatta a te.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COMPAGNIE_NOMI.map((name) => (
              <div
                key={name}
                className="bg-white rounded-2xl px-6 py-8 flex items-center justify-center border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all duration-200"
              >
                <span className="text-lg font-black text-primary/70 tracking-tight">{name}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            L&apos;elenco completo, con il tipo di rapporto, è nella pagina{' '}
            <Link href="/trasparenza#imprese" className="text-primary underline">Trasparenza</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-black text-white mb-4">Inizia con una consulenza gratuita</h2>
          <p className="text-white/80 mb-8">Parla con il nostro team e scopri come possiamo proteggerti.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
              Richiedi Preventivo
            </Link>
            <Link href="/contatti" className="btn-outline-white text-lg px-8 py-4">
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
