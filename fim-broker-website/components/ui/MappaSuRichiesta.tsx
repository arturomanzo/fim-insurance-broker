'use client'

import { useState } from 'react'
import { Icona } from '@/components/icons/TettoIcons'
import { MAPPA } from '@/lib/icone'

// La mappa incorporata manda a Google l'indirizzo IP di chi apre la pagina e può
// scrivere cookie: si carica solo quando il visitatore la chiede, non da sola.
export default function MappaSuRichiesta({ src, title }: { src: string; title: string }) {
  const [aperta, setAperta] = useState(false)

  if (aperta) {
    return (
      <iframe
        src={src}
        width="100%"
        height="220"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer"
        title={title}
      />
    )
  }

  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 bg-gray-100 px-6 py-6 text-center">
      <Icona forma={MAPPA} size={40} className="text-primary" />
      <button type="button" onClick={() => setAperta(true)} className="btn-secondary text-sm px-5 py-2.5">
        Mostra la mappa
      </button>
      <p className="text-xs text-gray-600">
        La mappa è di Google: aprendola, Google riceve il tuo indirizzo IP e può usare cookie.
      </p>
    </div>
  )
}
