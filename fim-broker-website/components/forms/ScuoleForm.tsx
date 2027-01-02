'use client'

import { useState, useEffect } from 'react'
import Button from '@/components/ui/Button'
import { trackScuoleSubmit } from '@/lib/analytics'
import { metaLeadFields } from '@/lib/metaLead'
import { RUOLI, SCUOLE_EMAIL, TIPI_ISTITUTO, type ModuloScuole } from '@/lib/scuole'
import { campagnaPerInvio } from '@/lib/campagnaBrowser'

const UTM_SESSION_KEY = 'fim_utm'

function getStoredUtmSource(): string | undefined {
  if (typeof window === 'undefined') return undefined
  try {
    const raw = sessionStorage.getItem(UTM_SESSION_KEY)
    if (raw) return JSON.parse(raw)?.utm_source
  } catch { /* ignora */ }
  return undefined
}

interface FormData {
  istituto: string
  tipoIstituto: string
  comune: string
  nome: string
  ruolo: string
  email: string
  telefono: string
  scadenza: string
  compagnia: string
  messaggio: string
  privacy: boolean
  website: string // honeypot — deve restare vuoto
}

/**
 * Richiesta di check-up da un istituto scolastico.
 * Arriva a dipartimentoscuole@, non a info@: vedi app/api/scuole/route.ts.
 *
 * Con modulo="rc-patrimoniale" (pagina della RC patrimoniale) è il check-up
 * della polizza personale di Dirigente o D.S.G.A.: email personale, si dà del
 * tu come nella pagina, niente tipo di istituto. L'iscrizione a un sindacato
 * non si chiede mai: è un dato particolare (art. 9 GDPR) e per leggere la
 * polizza non serve.
 */
export default function ScuoleForm({ modulo = 'istituto' }: { modulo?: ModuloScuole } = {}) {
  const rc = modulo === 'rc-patrimoniale'
  const idp = rc ? 'scuole-rc' : 'scuole'
  const [formData, setFormData] = useState<FormData>({
    istituto: '',
    tipoIstituto: '',
    comune: '',
    nome: '',
    ruolo: '',
    email: '',
    telefono: '',
    scadenza: '',
    compagnia: '',
    messaggio: '',
    privacy: false,
    website: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [utmSource, setUtmSource] = useState<string | undefined>()

  useEffect(() => {
    setUtmSource(getStoredUtmSource())
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.istituto || !formData.comune || !formData.nome || !formData.ruolo || !formData.email || !formData.privacy) return

    setStatus('loading')
    setErrorMsg('')
    // Stesso event_id per Pixel browser e Conversions API server → Meta deduplica.
    const meta = metaLeadFields()
    try {
      const res = await fetch('/api/scuole', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, ...meta, modulo, campagna: campagnaPerInvio() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrorMsg(data?.error || '')
        throw new Error()
      }
      trackScuoleSubmit(formData.ruolo, utmSource, meta.eventId)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  if (status === 'success') {
    return (
      <div className="py-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-primary mb-2 text-center">Richiesta ricevuta</h3>
        <p className="text-gray-600 text-center mb-6">
          {rc ? 'Ti rispondiamo' : 'Vi rispondiamo'} entro due giorni lavorativi da <strong>{SCUOLE_EMAIL}</strong>.
        </p>
        {rc ? (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-sm text-gray-700 leading-relaxed">
            <p className="font-semibold text-primary mb-2">Per il check-up ci serve la tua polizza.</p>
            <p>
              Rispondi alla mail di conferma allegando la scheda di polizza e le condizioni di assicurazione. Guardiamo
              retroattività, garanzia postuma ed esclusioni. Resta una conversazione fra te e noi.
            </p>
            <p className="mt-3">
              Se sulla polizza c&apos;è il nome di un sindacato, coprilo prima di mandarcela: l&apos;iscrizione è un dato
              tuo e a noi non serve.
            </p>
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-sm text-gray-700 leading-relaxed">
            <p className="font-semibold text-primary mb-2">Per il check-up ci servono le polizze in corso.</p>
            <p>
              Potete rispondere alla mail di conferma allegando polizza e condizioni generali, la determina di affidamento,
              il capitolato o la scheda tecnica se c&apos;è, e la circolare alle famiglie. Se avete a portata di mano i sinistri
              degli ultimi tre anni, aggiungete anche quelli: fanno la differenza sulle franchigie.
            </p>
          </div>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot anti-bot: nascosto visivamente, mai compilato da utenti reali */}
      <div style={{ position: 'absolute', left: '-9999px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor={`${idp}-website`}>Non compilare questo campo</label>
        <input
          id={`${idp}-website`}
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className={rc ? '' : 'sm:col-span-2'}>
          <label htmlFor={`${idp}-istituto`} className="label-field">{rc ? 'Istituto in cui lavori *' : 'Istituto *'}</label>
          <input
            id={`${idp}-istituto`}
            autoComplete="organization"
            type="text"
            name="istituto"
            value={formData.istituto}
            onChange={handleChange}
            required
            placeholder="I.C. Giovanni Pascoli"
            className="input-field"
          />
        </div>
        {!rc && (
        <div>
          <label htmlFor={`${idp}-tipo`} className="label-field">Tipo di istituto</label>
          <select
            id={`${idp}-tipo`}
            name="tipoIstituto"
            value={formData.tipoIstituto}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Seleziona</option>
            {TIPI_ISTITUTO.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        )}
        <div>
          <label htmlFor={`${idp}-comune`} className="label-field">Comune *</label>
          <input
            id={`${idp}-comune`}
            type="text"
            name="comune"
            value={formData.comune}
            onChange={handleChange}
            required
            placeholder="Latina"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idp}-nome`} className="label-field">Nome e Cognome *</label>
          <input
            id={`${idp}-nome`}
            autoComplete="name"
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            placeholder="Maria Rossi"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor={`${idp}-ruolo`} className="label-field">Ruolo *</label>
          <select
            id={`${idp}-ruolo`}
            name="ruolo"
            value={formData.ruolo}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Seleziona</option>
            {RUOLI.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idp}-email`} className="label-field">{rc ? 'La tua email personale *' : 'Email istituzionale *'}</label>
          <input
            id={`${idp}-email`}
            autoComplete="email"
            type="email" spellCheck={false}
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder={rc ? 'nome.cognome@esempio.it' : 'ltic000000@istruzione.it'}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor={`${idp}-telefono`} className="label-field">{rc ? 'Cellulare' : 'Telefono della segreteria'}</label>
          <input
            id={`${idp}-telefono`}
            autoComplete="tel"
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            placeholder={rc ? '333 0000000' : '0773 000000'}
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idp}-scadenza`} className="label-field">{rc ? 'Scadenza della tua polizza RC patrimoniale' : 'Scadenza della polizza attuale'}</label>
          <input
            id={`${idp}-scadenza`}
            type="text"
            name="scadenza"
            value={formData.scadenza}
            onChange={handleChange}
            placeholder="es. 31/08/2027"
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor={`${idp}-compagnia`} className="label-field">{rc ? 'Compagnia' : 'Compagnia attuale'}</label>
          <input
            id={`${idp}-compagnia`}
            type="text"
            name="compagnia"
            value={formData.compagnia}
            onChange={handleChange}
            placeholder={rc ? 'Se la conosci' : 'Se la conoscete'}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idp}-messaggio`} className="label-field">Note</label>
        <textarea
          id={`${idp}-messaggio`}
          name="messaggio"
          value={formData.messaggio}
          onChange={handleChange}
          rows={4}
          placeholder={
            rc
              ? 'Da quanti anni sei nel ruolo, se hai più polizze per lo stesso rischio, cosa ti preoccupa: tutto quello che ci aiuta a leggere la tua polizza.'
              : 'Numero di alunni, plessi, laboratori, viaggi previsti: tutto quello che ci aiuta a leggere la polizza nel contesto giusto.'
          }
          className="input-field resize-none"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="privacy"
          checked={formData.privacy}
          onChange={handleChange}
          required
          className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
        />
        <span className="text-sm text-gray-600">
          Ho letto l&apos;<a href="/privacy-policy" className="text-primary underline" target="_blank">
            informativa privacy
          </a>.{' '}
          I dati servono a FIM per rispondere a questa richiesta. *
        </span>
      </label>

      {status === 'error' && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {errorMsg || 'Errore nell\'invio. Riprova o contattaci al +39 06 96883381.'}
        </div>
      )}

      <Button type="submit" loading={status === 'loading'} size="lg" className="w-full">
        {rc ? 'Richiedi il check-up della tua polizza' : 'Richiedi il check-up'}
      </Button>
      <p className="text-xs text-gray-500 text-center">
        Analisi senza impegno. Non costituisce proposta contrattuale.
      </p>
    </form>
  )
}
