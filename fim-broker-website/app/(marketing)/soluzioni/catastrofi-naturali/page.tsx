import type { Metadata } from 'next'
import { NORMA_CATASTROFALE, SCADENZE_CATASTROFALE, CHI_E_ESCLUSO, CONSEGUENZA_CATASTROFALE, CHI_E_OBBLIGATO, BENI_DA_ASSICURARE } from '@/lib/catastrofale'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import FaqSection from '@/components/ui/FaqSection'
import { catastrofiNaturaliFaq } from '@/lib/faq/catastrofi-naturali'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { OG_BASE } from '@/lib/seo'
import { notaPremio } from '@/lib/prezzi'
import { RICONTATTO } from '@/lib/tempi'
import { Icona } from '@/components/icons/TettoIcons'
import {
  ALLERTA,
  AUTO,
  CASA,
  CRESCITA,
  FABBRICA,
  FRANA,
  GRANDINE,
  ISTITUZIONE,
  MONETE,
  NEVE,
  ONDA,
  SPIGA,
  TERREMOTO,
  VENTO,
} from '@/lib/icone'

export const metadata: Metadata = {
  title: 'Assicurazione Catastrofi Naturali — Alluvioni, Terremoti, Grandinate',
  description:
    "Polizze per catastrofi naturali: alluvioni, terremoti, grandinate, frane. Dal 2025 obbligatoria per le imprese italiane. Preventivo gratuito da FIM Insurance Broker.",
  alternates: { canonical: '/soluzioni/catastrofi-naturali' },
  openGraph: {
    ...OG_BASE,
    url: '/soluzioni/catastrofi-naturali',
    images: [{ url: '/api/og?title=Catastrofi+Naturali&tag=Soluzioni&sub=Alluvioni%2C+terremoti%2C+grandinate%2C+frane.+Obbligatoria+per+le+imprese+dal+2025.', width: 1200, height: 630 }],
  },
  twitter: {
    images: ['/api/og?title=Catastrofi+Naturali&tag=Soluzioni&sub=Alluvioni%2C+terremoti%2C+grandinate%2C+frane.+Obbligatoria+per+le+imprese+dal+2025.'],
  },
}

const risks = [
  { icon: ONDA, name: 'Alluvione ed esondazione', desc: 'Il rischio più diffuso in Italia' },
  { icon: TERREMOTO, name: 'Terremoto e sisma', desc: 'Gran parte del territorio italiano è a rischio sismico' },
  { icon: GRANDINE, name: 'Grandine', desc: 'Danni a tetti, veicoli, pannelli solari e colture' },
  { icon: FRANA, name: 'Frana e smottamento', desc: 'Sempre più frequente con i cambiamenti climatici' },
  { icon: VENTO, name: 'Vento forte e tromba d\'aria', desc: 'Danni strutturali a tetti e facciate' },
  { icon: NEVE, name: 'Nevicate eccezionali', desc: 'Danni per peso neve su strutture e coperture' },
]

const products = [
  {
    icon: CASA,
    title: 'Estensione Catastrofi su Polizza Casa',
    desc: 'Aggiungi la copertura catastrofi naturali alla tua polizza casa esistente o stipula una nuova polizza multirischio che includa alluvione, terremoto e grandine.',
    price: 'su preventivo',
    audience: 'Privati e famiglie',
  },
  {
    icon: FABBRICA,
    title: 'Polizza Catastrofi per Imprese',
    desc: `La ${NORMA_CATASTROFALE} obbliga ${CHI_E_OBBLIGATO} ad assicurare ${BENI_DA_ASSICURARE} contro i rischi catastrofali, con scadenze a scaglioni tra il 2025 e il 2026. FIM ti aiuta a essere in regola.`,
    price: 'su preventivo',
    audience: 'PMI e aziende — OBBLIGO 2025',
    urgent: true,
  },
  {
    icon: SPIGA,
    title: 'Polizze Agricole per Grandine e Gelo',
    desc: 'Coperture specifiche per il settore agricolo: grandine su colture, gelo su frutteti, alluvione su terreni agricoli. Per le imprese agricole la polizza catastrofale non è obbligatoria, ma i beni restano esposti.',
    price: 'su preventivo',
    audience: 'Agricoltori e agriturismo',
  },
  {
    icon: AUTO,
    title: 'Grandine sul Veicolo',
    desc: 'Molte polizze RC auto non coprono la grandine. Verifica la tua copertura attuale e aggiungi la protezione eventi atmosferici al tuo veicolo.',
    price: 'su preventivo',
    audience: 'Privati e flotte',
  },
]

export default function CatastrofiNaturaliPage() {
  return (
    <div>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Soluzioni', href: '/soluzioni' },
          { name: 'Catastrofi Naturali', href: '/soluzioni/catastrofi-naturali' },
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
            <span className="text-white/80">Catastrofi Naturali</span>
          </div>
          <div className="max-w-3xl">
            {/* Urgent alert */}
            <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/40 rounded-full px-4 py-1.5 text-sm font-semibold mb-5 text-red-200">
              <Icona forma={ALLERTA} size={16} />
              Obbligo di legge per le imprese dal 2025
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              Alluvioni, terremoti,<br />
              grandinate:{' '}
              <span className="text-accent">proteggi</span>{' '}
              casa e azienda
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-6">
              Alluvioni, frane e terremoti in Italia non sono notizie lontane: capitano dove si vive e si lavora.
              Le polizze standard spesso non coprono le catastrofi naturali.
              Verifica la tua copertura attuale e colma il gap.
            </p>
            {/* Stat box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { value: 'Casa', label: 'la polizza incendio standard di solito esclude terremoto e alluvione' },
                { value: '2025', label: 'anno dell\'obbligo per le imprese italiane' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 border border-white/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-black text-accent mb-1">{stat.value}</div>
                  <div className="text-xs text-white/70 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
                Richiedi Preventivo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/prenota-consulenza" className="btn-outline-white text-lg px-8 py-4">
                Verifica la mia copertura
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency banner for companies */}
      <section className="bg-red-50 border-b border-red-200 py-6">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <Icona forma={ALLERTA} size={40} className="text-primary" />
              <div>
                <p className="font-bold text-red-800">Imprenditori: l&apos;obbligo di legge è in vigore per tutte le imprese</p>
                <p className="text-red-700 text-sm">La {NORMA_CATASTROFALE} è scattata {SCADENZE_CATASTROFALE}. Restano fuori {CHI_E_ESCLUSO}. Per chi non è in regola {CONSEGUENZA_CATASTROFALE}.</p>
              </div>
            </div>
            <Link href="/preventivo" className="flex-shrink-0 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm whitespace-nowrap">
              Metti in regola la tua azienda
            </Link>
          </div>
        </div>
      </section>

      {/* Risks */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              I rischi in Italia
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Rischi catastrofali che possiamo coprire
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {risks.map((r) => (
              <div key={r.name} className="text-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <Icona forma={r.icon} size={56} className="mb-3 mx-auto text-primary" />
                <p className="font-semibold text-primary text-sm mb-1">{r.name}</p>
                <p className="text-gray-500 text-xs">{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8">
            Sei in provincia di Latina?{' '}
            <Link href="/soluzioni/catastrofi-naturali/latina" className="text-primary font-semibold underline">
              Il rischio di alluvioni e frane comune per comune, sui dati ISPRA
            </Link>
          </p>
          <p className="text-center text-gray-600 mt-3">
            Hai un&apos;impresa?{' '}
            <Link href="/blog/polizza-catastrofale-obbligatoria-imprese-2025" className="text-primary font-semibold underline">
              La polizza catastrofale obbligatoria: chi deve averla, per quali beni e chi è escluso
            </Link>
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block bg-accent/10 text-accent-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Le nostre soluzioni
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Coperture per ogni esigenza
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {products.map((p) => (
              <Card key={p.title} className={`flex flex-col relative ${p.urgent ? 'border-2 border-red-200' : ''}`}>
                {p.urgent && (
                  <div className="absolute -top-3 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    OBBLIGO 2025
                  </div>
                )}
                <div className="flex items-start justify-between mb-4 mt-2">
                  <Icona forma={p.icon} size={48} className="text-primary" />
                  <div className="text-right">
                    <span className="text-xs font-bold text-accent-cta bg-accent/10 px-2.5 py-1 rounded-full block">
                      {p.price}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-primary text-lg mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                <div className="pt-4 border-t border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Per: </span>
                  <span className={`text-xs font-bold ${p.urgent ? 'text-red-600' : 'text-primary'}`}>{p.audience}</span>
                </div>
              </Card>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6">
            {notaPremio('zona, tipo di immobile, valori assicurati e rischio specifico')}
          </p>
        </div>
      </section>

      {/* Why act now */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-primary mb-3">Perché agire adesso</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: CRESCITA,
                title: 'I sinistri climatici sono in aumento',
                desc: "In Italia alluvioni, grandinate e trombe d'aria non sono più eventi rari. Non è più una questione di 'se' ma di 'quando'.",
              },
              {
                icon: MONETE,
                title: 'Il danno medio è elevato',
                desc: "Un'alluvione può rendere inagibile una casa per mesi, un terremoto può distruggerla del tutto. Rifarla costa molto più di qualunque premio.",
              },
              {
                icon: ISTITUZIONE,
                title: 'Gli aiuti pubblici non bastano',
                desc: "I risarcimenti dello Stato dopo le catastrofi sono spesso parziali, tardivi e subordinati a dichiarazioni di stato di emergenza. Non fare affidamento solo su di essi.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <Icona forma={item.icon} size={56} className="mb-4 mx-auto text-primary" />
                <h3 className="font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={catastrofiNaturaliFaq.items} cta={catastrofiNaturaliFaq.cta} />

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Sei coperto per le catastrofi naturali?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Analisi gratuita della tua copertura attuale. Ti ricontattiamo {RICONTATTO}.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
              Richiedi Preventivo
            </Link>
            <Link href="/prenota-consulenza" className="btn-outline-white text-lg px-8 py-4">
              Prenota una consulenza
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
