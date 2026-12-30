import type { VideoScuola as Video } from '@/lib/scuole'

const BASE_URL = 'https://www.fimbroker.it'

/**
 * Video del Dipartimento Scuole con il suo schema VideoObject.
 * preload="none": il file si scarica solo quando si preme play.
 */
export default function VideoScuola({ video }: { video: Video }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.titolo,
    description: video.sottotitolo ?? video.titolo,
    thumbnailUrl: `${BASE_URL}${video.poster}`,
    contentUrl: `${BASE_URL}${video.src}`,
    // Google vuole ora e fuso orario: con la sola data segnala uploadDate non valido.
    uploadDate: `${video.pubblicato}T00:00:00+01:00`,
    duration: video.durata,
    inLanguage: 'it-IT',
    publisher: { '@id': `${BASE_URL}/#organization` },
  }

  return (
    <figure id={video.id} className="scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {video.parte && (
        <p className="text-xs font-bold text-accent-cta uppercase tracking-widest mb-2">{video.parte}</p>
      )}
      <h2 className="text-2xl md:text-3xl font-black text-primary leading-tight mb-3">{video.titolo}</h2>
      {video.sottotitolo && <p className="text-gray-600 leading-relaxed whitespace-pre-line mb-6">{video.sottotitolo}</p>}
      {!video.sottotitolo && <div className="mb-6" />}
      <div
        className={
          video.verticale
            ? 'rounded-2xl overflow-hidden shadow-lg bg-black aspect-[9/16] w-full max-w-sm mx-auto'
            : 'rounded-2xl overflow-hidden shadow-lg bg-black aspect-video'
        }
      >
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          className="w-full h-full"
          aria-label={video.titolo}
        >
          <source src={video.src} type="video/mp4" />
          Il tuo browser non riproduce il video.{' '}
          <a href={video.src} className="underline">
            Scaricalo qui
          </a>
          .
        </video>
      </div>
    </figure>
  )
}
