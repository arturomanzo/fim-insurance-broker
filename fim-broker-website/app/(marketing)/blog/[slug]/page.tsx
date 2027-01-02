import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import AuthorBox from '@/components/ui/AuthorBox'
import AiNotice from '@/components/ui/AiNotice'
import { AI_DISCLOSURE } from '@/lib/ai-disclosure'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { getAllPosts, getPostBySlug, parseItalianDate } from '@/lib/blog'
import { leggiSegno } from '@/lib/senzaEmoji'
import { getAuthor, buildPersonSchema } from '@/lib/authors'
import { OG_BASE } from '@/lib/seo'
import { RICONTATTO } from '@/lib/tempi'
import { Icona } from '@/components/icons/TettoIcons'
import { ALLERTA, CROCE, TELEFONO } from '@/lib/icone'
import { MAX_SOTTOTITOLO_OG, tagliaTesto } from '@/lib/ogTesto'
import { articoliVicini } from '@/lib/articoliVicini'

const BASE_URL = 'https://www.fimbroker.it'

interface Props {
  params: Promise<{ slug: string }>
}

const categoryColors: Record<string, 'primary' | 'accent' | 'success' | 'warning'> = {
  Auto: 'primary',
  Vita: 'success',
  Aziendale: 'warning',
  Casa: 'accent',
  Salute: 'accent',
  Viaggio: 'primary',
  Guide: 'accent',
  Professionisti: 'success',
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

// Solo gli slug di generateStaticParams esistono: un indirizzo sconosciuto
// prende 404 dal router, prima del rendering. Fino al 07/11/2026 qualunque
// /blog/qualcosa rispondeva 200 con un finto articolo indicizzabile, e il
// notFound() nella pagina da solo non bastava: il loading.tsx che allora stava
// in (marketing) avviava lo streaming e lo status restava 200.
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const author = getAuthor(post.author)
  const ogImageUrl = `/api/og?title=${encodeURIComponent(post.title)}&tag=${encodeURIComponent(post.category)}&sub=${encodeURIComponent(tagliaTesto(post.excerpt, MAX_SOTTOTITOLO_OG))}`
  const publishedTime = parseItalianDate(post.date)
  const modifiedTime = parseItalianDate(post.updatedDate ?? post.date)
  return {
    // Con seoTitle il suffisso è quello corto ("| FIM Broker") per restare
    // entro i ~60 caratteri che Google mostra; senza, vale il template del layout.
    title: post.seoTitle ? { absolute: `${post.seoTitle} | FIM Broker` } : post.title,
    description: post.seoDescription ?? post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      ...OG_BASE,
      url: `/blog/${slug}`,
      type: 'article',
      publishedTime,
      modifiedTime,
      // Persona reale, non più placeholder "FIM Insurance Broker" — meglio per E-E-A-T
      authors: [author.name],
      tags: [post.category, 'assicurazioni', 'broker assicurativo'],
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      images: [ogImageUrl],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const vicini = articoliVicini(getAllPosts(), slug, 4)

  const { title, category, date, readTime } = post
  const author = getAuthor(post.author)
  const datePublishedIso = parseItalianDate(date)
  const dateModifiedIso = parseItalianDate(post.updatedDate ?? date)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: post?.excerpt ?? '',
    image: post?.image ? [post.image] : [`${BASE_URL}/opengraph-image`],
    datePublished: datePublishedIso,
    dateModified: dateModifiedIso,
    // E-E-A-T: autore = Person reale del team (non più Organization). Per
    // contenuti YMYL come le assicurazioni, Google premia esplicitamente
    // gli articoli firmati da persone con credenziali verificabili.
    author: buildPersonSchema(author),
    publisher: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'FIM Insurance Broker',
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE_URL}/blog/${slug}` },
    inLanguage: 'it-IT',
    articleSection: category,
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog' },
          { name: category, href: `/blog` },
          { name: title, href: `/blog/${slug}` },
        ]}
      />
      {/* Hero */}
      <section className="gradient-primary py-16 text-white">
        <div className="container-custom">
          <div className="flex items-center gap-2 mb-4 text-sm">
            <Link href="/blog" className="text-white/60 hover:text-white transition-colors">Blog</Link>
            <span className="text-white/40">/</span>
            <span className="text-white/80">{category}</span>
          </div>
          <div className="max-w-3xl">
            <Badge variant={categoryColors[category] ?? 'primary'} className="mb-4">{category}</Badge>
            <h1 className="text-3xl md:text-4xl font-black mb-4">{title}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/70 text-sm">
              <Link
                href="/chi-siamo"
                className="font-semibold text-white hover:text-accent transition-colors"
                rel="author"
              >
                {author.name}
              </Link>
              <span aria-hidden="true">•</span>
              <time dateTime={datePublishedIso}>{date}</time>
              <span aria-hidden="true">•</span>
              <span>{readTime} di lettura</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      {post?.image && (
        <div className="container-custom pt-8">
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src={post.image}
              alt={title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </div>
      )}

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article */}
            <div className="lg:col-span-2">
              <Card padding="lg">
                {post?.excerpt && (
                  <p className="text-lg text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-100 font-medium">
                    {post.excerpt}
                  </p>
                )}

                <div className="space-y-6">
                  {post?.sections ? (
                    post.sections.map((section, i) => (
                      <div key={i}>
                        {section.heading && (
                          <h2 className="text-xl font-black text-primary mb-3">{section.heading}</h2>
                        )}
                        <p className="whitespace-pre-line text-gray-700 leading-relaxed">{section.body}</p>
                        {section.list && (
                          <ul className="mt-3 space-y-2">
                            {section.list.map((item, j) => {
                              // ✅ e ❌ nel testo valgono «coperto» ed «escluso»: mai spunta verde su un'esclusione
                              const { segno, testo } = leggiSegno(item)
                              return (
                                <li key={j} className="flex items-start gap-2 text-gray-700">
                                  {segno === 'no' ? (
                                    <Icona forma={CROCE} size={16} className="mx-0.5 mt-1 text-red-600" />
                                  ) : segno === 'attenzione' ? (
                                    <Icona forma={ALLERTA} size={16} className="mx-0.5 mt-1 text-amber-700" />
                                  ) : (
                                    <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                  <span className="text-sm leading-relaxed">
                                    {segno === 'si' && <span className="sr-only">Coperto: </span>}
                                    {segno === 'no' && <span className="sr-only">Escluso: </span>}
                                    {testo}
                                  </span>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                        {section.link && (
                          <p className="mt-3 text-gray-700 leading-relaxed">
                            {section.link.frase}{' '}
                            <Link href={section.link.href} className="text-primary font-semibold underline">
                              {section.link.testo}
                            </Link>.
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-700 leading-relaxed">
                      Contenuto in arrivo. Contatta il nostro team per informazioni su questo argomento.
                    </p>
                  )}
                </div>

                {/* Disclosure IA — AI Act art. 50.4 (solo articoli redatti con supporto IA) */}
                {post?.aiAssisted && (
                  <div className="mt-8">
                    <AiNotice text={AI_DISCLOSURE.blog} variant="box" />
                  </div>
                )}

                {/* CTA inline */}
                <div className="mt-10 p-6 bg-primary/5 border border-primary/10 rounded-xl">
                  <h3 className="font-bold text-primary mb-2">Hai bisogno di una consulenza?</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Il nostro team di esperti è a tua disposizione per una consulenza senza impegno.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/preventivo" className="btn-primary text-sm px-5 py-2.5">
                      Richiedi Preventivo Gratuito
                    </Link>
                    <a href="tel:+390696883381" className="btn-secondary text-sm px-5 py-2.5">
                      <Icona forma={TELEFONO} size={16} />
                      06 96883381
                    </a>
                  </div>
                </div>
              </Card>

              {/* Box autore — segnale E-E-A-T per contenuti YMYL */}
              <div className="mt-8">
                <AuthorBox
                  author={author}
                  publishedDate={datePublishedIso}
                  modifiedDate={dateModifiedIso}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="gradient-primary text-white" padding="lg">
                <h3 className="font-bold mb-3">Hai domande?</h3>
                <p className="text-white/80 text-sm mb-4">
                  Il nostro team ti ricontatta {RICONTATTO}, senza impegno.
                </p>
                <Link href="/preventivo" className="btn-primary w-full text-center block mb-3 text-sm">
                  Richiedi Preventivo
                </Link>
                <a href="tel:+390696883381" className="btn-outline-white w-full text-center block text-sm">
                  <Icona forma={TELEFONO} size={16} className="inline-block align-[-0.15em] mr-2" />
                  06 96883381
                </a>
              </Card>

              <Card>
                <h3 className="font-bold text-primary mb-4">Altri articoli</h3>
                <div className="space-y-3">
                  {vicini.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="block group">
                      <span className="text-sm text-gray-700 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                        → {p.title}
                      </span>
                    </Link>
                  ))}
                  <Link href="/blog" className="block text-sm text-primary underline mt-2">
                    Tutti gli articoli →
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
