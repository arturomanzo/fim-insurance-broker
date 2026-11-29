import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { services, getServiceBySlug } from '@/lib/services'
import Card from '@/components/ui/Card'
import FaqAccordion from '@/components/ui/FaqAccordion'
import CoverageTable from '@/components/ui/CoverageTable'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import PreventivoAutoDocumenti from '@/components/forms/PreventivoAutoDocumenti'
import { OG_BASE } from '@/lib/seo'
import { RICONTATTO } from '@/lib/tempi'
import { Icona } from '@/components/icons/TettoIcons'
import { BARRE, CHIAVE_INGLESE, DOMANDA, LIBRO, OMBRELLO, TELEFONO } from '@/lib/icone'
import { MAX_SOTTOTITOLO_OG, tagliaTesto } from '@/lib/ogTesto'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

// Solo gli slug di generateStaticParams esistono: uno sconosciuto prende 404
// dal router. Il notFound() nella pagina da solo dava 200, perché il
// loading.tsx che allora stava in (marketing) avviava lo streaming prima
// (corretto il 07/11/2026).
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()
  const ogUrl = `/api/og?title=${encodeURIComponent(service.title)}&tag=Servizi&sub=${encodeURIComponent(tagliaTesto(service.shortDescription, MAX_SOTTOTITOLO_OG))}`
  return {
    title: service.seoTitle ? { absolute: `${service.seoTitle} | FIM Broker` } : service.title,
    description: service.seoDescription ?? service.shortDescription,
    alternates: {
      canonical: `/servizi/${service.slug}`,
    },
    openGraph: {
      ...OG_BASE,
      url: `/servizi/${service.slug}`,
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      images: [ogUrl],
    },
  }
}

export default async function ServizioPage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    provider: {
      '@type': 'InsuranceAgency',
      name: 'FIM Insurance Broker',
      url: 'https://www.fimbroker.it',
    },
    areaServed: { '@type': 'Country', name: 'Italy' },
    offers: {
      '@type': 'Offer',
      description: `${service.priceFrom} — ${service.priceNote}`,
      priceCurrency: 'EUR',
    },
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Servizi', href: '/servizi' },
          { name: service.title, href: `/servizi/${service.slug}` },
        ]}
      />
      {/* Hero */}
      <section className="gradient-primary py-16 md:py-20 text-white">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-3">
            <Link href="/servizi" className="text-white/60 hover:text-white text-sm transition-colors">
              Servizi
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white/80 text-sm">{service.title}</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="flex items-start gap-6">
              <Icona forma={service.icon} size={96} className="hidden sm:block text-white" />
              <div>
                <h1 className="text-4xl md:text-5xl font-black mb-4">
                  {service.h1 ?? service.title}
                </h1>
                <p className="text-xl text-white/80 leading-relaxed">{service.description}</p>
              </div>
            </div>
            {service.image && (
              <div className="relative hidden lg:block rounded-2xl overflow-hidden aspect-[16/9] shadow-2xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="50vw"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Features */}
              <Card>
                <h2 className="text-2xl font-black text-primary mb-6">Cosa è incluso</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Sezioni per caso d'uso: testo che risponde alle ricerche specifiche
                  (es. "cauzioni doganali"), mostrato solo se il servizio le definisce. */}
              {service.sezioni?.map((s) => (
                <Card key={s.titolo}>
                  <h2 className="text-2xl font-black text-primary mb-4">{s.titolo}</h2>
                  <p className="text-gray-700 leading-relaxed">{s.testo}</p>
                </Card>
              ))}

              {/* Coverage table — candidato a Featured Snippet tabellare AEO.
                  Mostrata solo se il servizio definisce `coverage` (vedi lib/services.ts) */}
              {service.coverage && (
                <Card>
                  <h2 className="text-2xl font-black text-primary mb-2">
                    Cosa copre e cosa non copre
                  </h2>
                  <p className="text-gray-600 text-sm mb-6">
                    Le coperture tipiche di una polizza {service.title.toLowerCase()}.
                    Le condizioni esatte dipendono dalla compagnia e dal pacchetto scelto.
                  </p>
                  <CoverageTable coverage={service.coverage} serviceName={service.title} />
                </Card>
              )}

              {/* Benefits */}
              <Card>
                <h2 className="text-2xl font-black text-primary mb-6">Perché scegliere FIM</h2>
                <div className="space-y-4">
                  {service.benefits.map((b, i) => (
                    <div key={b} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-primary text-sm">
                        {i + 1}
                      </div>
                      <p className="text-gray-700 pt-1">{b}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Caricamento documenti — solo assicurazione auto */}
              {service.slug === 'assicurazione-auto' && (
                <div id="carica-documenti" className="scroll-mt-24">
                  <Card>
                    <h2 className="text-2xl font-black text-primary mb-2">Carica i documenti per il preventivo</h2>
                    <p className="text-gray-500 text-sm mb-6">
                      Hai già deciso? Caricando subito i documenti acceleri la preventivazione: niente email avanti e indietro.
                    </p>
                    <PreventivoAutoDocumenti />
                  </Card>
                </div>
              )}

              {/* FAQ */}
              <Card>
                <h2 className="text-2xl font-black text-primary mb-6">Domande frequenti</h2>
                <FaqAccordion items={service.faq} />
              </Card>

              {/* Approfondimenti */}
              {service.approfondimenti && service.approfondimenti.length > 0 && (
                <Card>
                  <h2 className="text-2xl font-black text-primary mb-6">Approfondimenti</h2>
                  <div className="space-y-4">
                    {service.approfondimenti.map((a) => (
                      <Link key={a.href} href={a.href} className="block group">
                        <span className="block font-bold text-primary group-hover:underline">{a.titolo}</span>
                        <span className="block text-sm text-gray-600 mt-1">{a.descrizione}</span>
                      </Link>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <Card className="gradient-primary text-white sticky top-24" padding="lg">
                <h3 className="text-xl font-black mb-3">Preventivo gratuito</h3>
                {/* Price indicator */}
                <div className="bg-white/10 border border-white/20 rounded-xl p-4 mb-5">
                  <p className="text-white/60 text-xs uppercase tracking-wider font-semibold mb-1">Premio</p>
                  <p className="text-accent text-2xl font-black">{service.priceFrom}</p>
                  <p className="text-white/60 text-xs mt-1 leading-snug">{service.priceNote}</p>
                  <p className="text-white/40 text-xs mt-2 leading-snug">
                    FIM Insurance Broker è un intermediario assicurativo indipendente iscritto al RUI Sez. B n. B000405449, soggetto alla vigilanza IVASS.
                  </p>
                </div>
                <p className="text-white/80 text-sm mb-5">
                  Ti ricontattiamo {RICONTATTO}. Consulenza gratuita, nessun impegno.
                </p>
                <Link href="/preventivo" className="btn-primary w-full text-center block mb-3">
                  Richiedi Preventivo
                </Link>
                <a href="tel:+390696883381" className="btn-outline-white w-full text-center block text-sm">
                  <Icona forma={TELEFONO} size={16} className="inline-block align-[-0.15em] mr-2" />
                  06 96883381
                </a>
              </Card>

              {/* Strumenti utili */}
              <div className="bg-accent/5 border border-accent/20 rounded-2xl p-4">
                <h3 className="font-bold text-primary mb-3 text-sm"><Icona forma={CHIAVE_INGLESE} size={16} className="inline-block align-[-0.15em] mr-2" />Strumenti gratuiti</h3>
                <div className="space-y-2">
                  <Link href="/quiz-polizza" className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors">
                    <Icona forma={DOMANDA} size={20} className="text-primary" /> Quiz: che polizza ti serve?
                  </Link>
                  <Link href="/calcolatore-rischi" className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors">
                    <Icona forma={BARRE} size={20} className="text-primary" /> Calcolatore del rischio
                  </Link>
                  <Link href="/glossario" className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors">
                    <Icona forma={LIBRO} size={20} className="text-primary" /> Glossario assicurativo
                  </Link>
                  <Link href="/sinistri" className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition-colors">
                    <Icona forma={OMBRELLO} size={20} className="text-primary" /> Gestione sinistri
                  </Link>
                </div>
              </div>

              {/* Other services */}
              <div>
                <h3 className="font-bold text-primary mb-4">Altri servizi</h3>
                <div className="space-y-3">
                  {otherServices.map((s) => (
                    <Link key={s.slug} href={`/servizi/${s.slug}`}
                      className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-sm transition-all">
                      <Icona forma={s.icon} size={40} className="text-primary" />
                      <span className="font-medium text-gray-700 text-sm">{s.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
