import type { Metadata } from 'next'
import Link from 'next/link'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { buildFaqSchema } from '@/lib/faq'
import { FAQ_BREVI } from '@/lib/faq/brevi'
import { OG_BASE } from '@/lib/seo'
import { Icona } from '@/components/icons/TettoIcons'
import { TELEFONO } from '@/lib/icone'

export const metadata: Metadata = {
  // Title corto + template-suffix "| FIM Insurance Broker" applicato dal root layout
  title: 'FAQ assicurazioni: risposte brevi',
  description:
    'Domande frequenti su polizza casa, vita, RC professionale, imprese, condomini, scuole e sinistri. Risposte brevi, con il link alla pagina completa.',
  alternates: { canonical: '/faq' },
  openGraph: {
    ...OG_BASE,
    url: '/faq',
    title: 'Domande frequenti — FIM Insurance Broker',
    description:
      'Risposte brevi su famiglie, professionisti, imprese, condomini, scuole e sinistri, con il link alla pagina completa.',
    images: [
      {
        url: '/api/og?title=Domande+frequenti&tag=FAQ&sub=Risposte+chiare+sulle+polizze+assicurative+italiane.',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    images: [
      '/api/og?title=Domande+frequenti&tag=FAQ&sub=Risposte+chiare+sulle+polizze+assicurative+italiane.',
    ],
  },
}

const allItems = FAQ_BREVI.flatMap((c) => c.items)

export default function FaqIndexPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(allItems)) }}
      />
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'FAQ', href: '/faq' }]} />

      <section className="gradient-primary py-16 md:py-24 text-white">
        <div className="container-custom max-w-4xl">
          <span className="inline-block bg-white/10 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            Domande frequenti sulle assicurazioni
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8">
            Risposte brevi. Per i dettagli, ogni argomento ha il link alla sua pagina. Se non
            trovi quello che cerchi,{' '}
            <Link href="/contatti" className="underline hover:no-underline">
              scrivici
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-2xl font-bold text-primary mb-6">Indice categorie</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FAQ_BREVI.map((cat) => (
              <li key={cat.slug}>
                <a
                  href={`#${cat.slug}`}
                  className="flex items-center justify-between bg-gray-50 hover:bg-accent/10 border border-gray-200 hover:border-accent rounded-xl px-5 py-3 transition-colors"
                >
                  <span className="font-semibold text-primary">{cat.title}</span>
                  <span className="text-sm text-gray-500">{cat.items.length} risposte</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {FAQ_BREVI.map((cat, idx) => (
        <section
          key={cat.slug}
          id={cat.slug}
          className={`scroll-mt-24 py-12 md:py-16 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
        >
          <div className="container-custom max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-primary mb-8">{cat.title}</h2>
            <div className="space-y-6">
              {cat.items.map((item) => (
                <div key={item.question}>
                  <h3 className="font-bold text-primary mb-1">{item.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
            <p className="mt-8">
              <Link href={cat.href} className="font-semibold text-accent hover:underline">
                Leggi la pagina completa: {cat.pagina}
              </Link>
            </p>
          </div>
        </section>
      ))}

      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Non hai trovato la tua risposta?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Scrivici o chiamaci: parli direttamente con un consulente, senza moduli automatici.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/prenota-consulenza" className="btn-primary text-lg px-8 py-4">
              Prenota una consulenza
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
