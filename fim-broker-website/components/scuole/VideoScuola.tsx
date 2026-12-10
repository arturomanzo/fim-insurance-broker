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
    description: video.sottotitolo,
    thumbnailUrl: `${BASE_URL}${video.poster}`,
    contentUrl: `${BASE_URL}${video.src}`,
    uploadDate: video.pubblicato,
    duration: video.durata,
    inLanguage: 'it-IT',
    publisher: { '@id': `${BASE_URL}/#organization` },
  }

  return (
    <figure id={video.id} className="scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="text-2xl md:text-3xl font-black text-primary leading-tight mb-3">{video.titolo}</h2>
      <p className="text-gray-600 leading-relaxed mb-6">{video.sottotitolo}</p>
      <div className="rounded-2xl overflow-hidden shadow-lg bg-black aspect-video">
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
