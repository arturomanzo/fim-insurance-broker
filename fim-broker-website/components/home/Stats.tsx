import { Icona } from '@/components/icons/TettoIcons'
import { STELLA } from '@/lib/icone'
import { COMPAGNIE_NUMERO } from '@/lib/compagnie'

const stats = [
  { value: '30+', label: 'Anni di mestiere', description: 'Di famiglia, dal 1993' },
  { value: '4.9/5', label: 'Rating Google Reviews', description: 'non verificate da FIM', stelle: true },
  { value: COMPAGNIE_NUMERO, label: 'Compagnie e partner', description: 'Elenco nella pagina Trasparenza' },
]

export default function Stats() {
  return (
    <section className="py-12 gradient-logo">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
              <div className="font-semibold text-white/90 text-sm md:text-base">{stat.label}</div>
              <div className="text-white/60 text-xs md:text-sm mt-1">
                {stat.stelle && (
                  <span className="mr-1.5 inline-flex gap-0.5 align-[-0.1em]" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Icona key={i} forma={STELLA} size={13} className="text-white" />
                    ))}
                  </span>
                )}
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
