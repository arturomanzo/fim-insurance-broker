'use client'

import { useEffect } from 'react'
import { CONSENT_UPDATED_EVENT, hasAnalyticsConsent, hasMarketingConsent } from '@/lib/consent'

// Google (Analytics 4 e Ads) parte SOLO dopo il consenso, come Clarity e il
// Pixel Meta. Fino al 23/12/2026 Google Tag Manager partiva da app/layout.tsx al
// primo gesto dell'utente con il Consent Mode su «negato»: nessun cookie, ma
// l'indirizzo delle pagine viste arrivava a Google prima della scelta e anche
// dopo il rifiuto, mentre la Cookie Policy diceva il contrario.
//
// Le due finalità restano separate anche qui, perché il contenitore GTM ha
// dentro sia GA4 sia Ads e non le distingue da solo:
// - solo analitici  → si carica GA4 da solo, senza GTM e senza tag di Ads;
// - solo marketing  → si carica GTM con GA4 spento (`ga-disable-…`);
// - tutti e due     → si carica GTM.
// Se la scelta cambia, il CookieBanner ricarica la pagina: uno script già
// caricato non si può togliere.

const GTM_ID = 'GTM-T4LC5GFD'
const GA4_ID = 'G-F6DB47VZ4Z'
const GESTI = ['scroll', 'mousemove', 'touchstart', 'keydown', 'click'] as const
const CLIC_PUBBLICITARI = ['gclid', 'gbraid', 'wbraid', 'dclid', 'gad_source', 'gad_campaignid', 'fbclid']

let caricato = false

function aggiungiScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

/** GA4 manda a Google l'indirizzo della pagina: senza consenso marketing il codice del clic non deve esserci. */
function togliClicDallIndirizzo() {
  const url = new URL(window.location.href)
  const presenti = CLIC_PUBBLICITARI.filter((p) => url.searchParams.has(p))
  if (presenti.length === 0) return
  presenti.forEach((p) => url.searchParams.delete(p))
  window.history.replaceState(window.history.state, '', url)
}

/** L'interruttore ufficiale di GA4: da qui in poi la pagina non gli manda più niente. */
export function spegniAnalytics() {
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA4_ID}`] = true
}

function caricaGoogle() {
  const analitici = hasAnalyticsConsent()
  const marketing = hasMarketingConsent()
  if (caricato || (!analitici && !marketing)) return
  caricato = true

  window.dataLayer = window.dataLayer || []

  if (!marketing) {
    togliClicDallIndirizzo()
    window.gtag?.('js', new Date())
    window.gtag?.('config', GA4_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
    aggiungiScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`)
    return
  }

  if (!analitici) spegniAnalytics()
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  aggiungiScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)
}

export default function GoogleTagLoader() {
  useEffect(() => {
    // Consenso già dato in una visita precedente: si aspetta il primo gesto (o
    // 3,5 secondi) per non rallentare l'apertura della pagina.
    if (hasAnalyticsConsent() || hasMarketingConsent()) {
      const avvia = () => {
        pulisci()
        caricaGoogle()
      }
      const timer = window.setTimeout(avvia, 3500)
      const pulisci = () => {
        window.clearTimeout(timer)
        GESTI.forEach((g) => window.removeEventListener(g, avvia))
      }
      GESTI.forEach((g) => window.addEventListener(g, avvia, { passive: true }))
      return pulisci
    }

    window.addEventListener(CONSENT_UPDATED_EVENT, caricaGoogle)
    return () => window.removeEventListener(CONSENT_UPDATED_EVENT, caricaGoogle)
  }, [])

  return null
}
