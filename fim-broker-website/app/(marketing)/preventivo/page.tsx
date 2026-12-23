import type { Metadata } from 'next'
import { Suspense } from 'react'
import Image from 'next/image'
import PreventivoForm, { PreventivoFormDaUrl } from '@/components/forms/PreventivoForm'
import Card from '@/components/ui/Card'
import { EMAIL_RCA } from '@/lib/contatti'
import { OG_BASE } from '@/lib/seo'
import { RICONTATTO } from '@/lib/tempi'
import { Icona } from '@/components/icons/TettoIcons'
import { SPUNTA, TELEFONO } from '@/lib/icone'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.fimbroker.it'

export const metadata: Metadata = {
  title: 'Richiedi Preventivo Gratuito',
  description: `Richiedi il tuo preventivo assicurativo gratuito e personalizzato. Ti ricontattiamo ${RICONTATTO}.`,
  alternates: { canonical: '/preventivo' },
  openGraph: {
    ...OG_BASE,
    url: '/preventivo',
    images: [{ url: '/api/og?title=Preventivo+Gratuito&tag=FIM+Insurance+Broker&sub=Preventivo+personalizzato+senza+impegno.', width: 1200, height: 630 }],
  },
  twitter: {
    images: ['/api/og?title=Preventivo+Gratuito&tag=FIM+Insurance+Broker&sub=Preventivo+personalizzato+senza+impegno.'],
  },
}

const steps = [
  { n: '1', title: 'Compila il modulo', desc: 'Inserisci le tue informazioni e le tue esigenze assicurative.' },
  { n: '2', title: 'Riceviamo la richiesta', desc: 'Il nostro team analizza la tua richiesta e confronta le offerte.' },
  { n: '3', title: 'Ti contattiamo', desc: `Ti ricontattiamo ${RICONTATTO}. Quando le compagnie hanno quotato ti presentiamo le offerte a confronto, con la nostra raccomandazione.` },
]

// HowTo schema — espone il processo "come richiedere un preventivo
// assicurativo" in 3 step. Sfrutta lo stesso array `steps` mostrato
// in pagina così la documentazione visuale e quella strutturata
// restano sempre coerenti.
const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${BASE_URL}/preventivo#howto`,
  name: 'Come richiedere un preventivo assicurativo gratuito',
  description:
    `Procedura in 3 step per ottenere un preventivo personalizzato da un broker indipendente. Ricontatto ${RICONTATTO}, nessun costo, nessun impegno.`,
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'EUR', value: '0' },
  step: steps.map((s, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: s.title,
    text: s.desc,
    url: `${BASE_URL}/preventivo#step-${s.n}`,
  })),
}

// Pagina statica: i parametri dell'URL (?profilo=, ?tipo=, ?settore=) li legge
// il form nel browser. Finché la pagina leggeva searchParams sul server era
// dinamica, e Next mandava title e meta description in streaming in fondo al
// body invece che nell'<head> (Lighthouse SEO: «Document does not have a meta
// description»). Il fallback è lo stesso form senza preselezione: chi arriva
// senza parametri vede da subito la pagina definitiva.
export default function PreventivoPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      {/* Hero */}
      <section className="gradient-primary py-16 text-white">
        <div className="container-custom">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/10 border border-white/20 text-sm px-4 py-1.5 rounded-full mb-4">
              Preventivo Gratuito
            </span>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Il tuo preventivo <span className="text-accent">personalizzato</span>
            </h1>
            <p className="text-xl text-white/80">
              Nessun costo, nessun impegno. Confrontiamo le offerte delle compagnie con cui lavoriamo e ti diamo la nostra raccomandazione.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-gray-50 py-10 border-b border-gray-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.n} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-accent font-black flex-shrink-0">
                  {step.n}
                </div>
                <div>
                  <h2 className="font-bold text-primary mb-1">{step.title}</h2>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-black text-primary mb-6">Inserisci i tuoi dati</h2>
              <Card padding="lg">
                <Suspense fallback={<PreventivoForm />}>
                  <PreventivoFormDaUrl />
                </Suspense>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Trust image */}
              <div className="relative rounded-2xl overflow-hidden aspect-video">
                <Image
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&fit=crop&auto=format"
                  alt="Consulente assicurativo FIM al lavoro"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              {/* Why FIM */}
              <Card>
                <h3 className="font-bold text-primary mb-4">Perché FIM?</h3>
                <div className="space-y-3">
                  {[
                    'Confronto tra le compagnie con cui lavoriamo',
                    'Consulenza gratuita e senza impegno',
                    `Ricontatto ${RICONTATTO}`,
                    'Assistenza post-vendita inclusa',
                    'Gestione sinistri dedicata',
                    'Il nostro compenso è la provvigione compresa nel premio',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                      <Icona forma={SPUNTA} size={14} className="mt-1 text-accent-cta" />
                      {item}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Contact */}
              <Card className="gradient-primary text-white">
                <h3 className="font-bold mb-3">Preferisci chiamare?</h3>
                <p className="text-white/80 text-sm mb-4">Siamo disponibili dal lunedì al venerdì 9:30-13:00 e 15:30-18:30.</p>
                <a href="tel:+390696883381" className="btn-primary w-full text-center block">
                  <Icona forma={TELEFONO} size={18} className="mr-2 inline-block align-[-0.15em]" />
                  06 96883381
                </a>
                <p className="text-white/80 text-sm mt-4">
                  Per un preventivo auto (RCA) scrivici a{' '}
                  <a href={`mailto:${EMAIL_RCA}`} className="text-accent font-semibold hover:underline break-all">
                    {EMAIL_RCA}
                  </a>
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
