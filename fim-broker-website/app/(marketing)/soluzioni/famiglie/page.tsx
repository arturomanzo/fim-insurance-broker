import type { Metadata } from 'next'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import FaqSection from '@/components/ui/FaqSection'
import { famiglieFaq } from '@/lib/faq/famiglie'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import LeadMagnet from '@/components/home/LeadMagnet'
import { OG_BASE } from '@/lib/seo'
import { notaPremio } from '@/lib/prezzi'
import { Icona } from '@/components/icons/TettoIcons'
import {
  AEREO,
  ANZIANO,
  BILANCIA,
  CANE,
  CASA,
  CEROTTO,
  CHIAVE,
  COPPIA,
  CUORE,
  FAMIGLIA,
  OSPEDALE,
  PERSONA,
  SPORT,
  SPUNTA,
  TELEFONO,
  ZAMPA,
} from '@/lib/icone'

export const metadata: Metadata = {
  title: 'Assicurazioni per Famiglie e Privati — Casa, Vita, Salute',
  description:
    'Polizze assicurative per famiglie e privati: casa, vita, infortuni, salute integrativa, tutela legale e viaggi. FIM Insurance Broker: consulenza in tutta Italia.',
  alternates: { canonical: '/soluzioni/famiglie' },
  openGraph: {
    ...OG_BASE,
    url: '/soluzioni/famiglie',
    images: [{ url: '/api/og?title=Famiglie+e+Privati&tag=Soluzioni&sub=Casa%2C+vita%2C+salute%2C+infortuni%3A+le+polizze+giuste+per+ogni+fase+della+vita.', width: 1200, height: 630 }],
  },
  twitter: { images: ['/api/og?title=Famiglie+e+Privati&tag=Soluzioni&sub=Casa%2C+vita%2C+salute%2C+infortuni%3A+le+polizze+giuste+per+ogni+fase+della+vita.'] },
}

const coverages = [
  {
    icon: CASA,
    title: 'Casa e Abitazione',
    desc: 'Copre l\'abitazione da incendio, furto, allagamento, danni da eventi atmosferici e guasti agli impianti. Include la RC capofamiglia: i danni causati a terzi da te, dai tuoi familiari o dai tuoi animali domestici.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: CUORE,
    title: 'Assicurazione Vita (TCM)',
    desc: 'La polizza temporanea caso morte garantisce un capitale ai tuoi familiari se dovesse succederti qualcosa. Essenziale se hai un mutuo, figli a carico o un coniuge non autonomo economicamente.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: OSPEDALE,
    title: 'Salute Integrativa',
    desc: 'Copre le spese mediche non rimborsate dal SSN: visite specialistiche, esami diagnostici, interventi chirurgici in cliniche private e degenza ospedaliera. Riduce i tempi di attesa e sceglie il medico.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: CEROTTO,
    title: 'Infortuni Privati',
    desc: 'Ti protegge 24 ore su 24, anche fuori dal lavoro e nello sport amatoriale: invalidità permanente, diaria da ricovero e rimborso spese mediche per infortuni avvenuti nel tempo libero.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: BILANCIA,
    title: 'Tutela Legale',
    desc: 'Copre le spese legali per controversie in ambito stradale, condominiale, lavorativo e dei consumatori. Avere un avvocato dalla propria parte senza costi aggiuntivi cambia la prospettiva in molte dispute.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: ANZIANO,
    title: 'Long Term Care (LTC)',
    desc: 'Eroga una rendita mensile se dovessi diventare non autosufficiente per malattia, infortunio o demenza senile. Tutela il patrimonio familiare dai costi elevatissimi dell\'assistenza continuativa.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: AEREO,
    title: 'Viaggi e Vacanze',
    desc: 'Copre spese mediche all\'estero, rimpatrio, bagaglio smarrito, cancellazione del viaggio e assistenza H24. Indispensabile per chi viaggia fuori dall\'UE o pratica sport in montagna.',
    price: 'su preventivo',
    mandatory: false,
  },
  {
    icon: ZAMPA,
    title: 'Animali Domestici',
    desc: 'RC per danni causati dal tuo cane o gatto a terzi, più copertura per spese veterinarie in caso di malattia o infortunio. Per molte razze la RC è raccomandata anche contrattualmente da condomini e affittacamere.',
    price: 'su preventivo',
    mandatory: false,
  },
]

const profiles = [
  { name: 'Giovani coppie', icon: COPPIA },
  { name: 'Famiglie con figli', icon: FAMIGLIA },
  { name: 'Proprietari di casa', icon: CASA },
  { name: 'Affittuari', icon: CHIAVE },
  { name: 'Over 60', icon: ANZIANO },
  { name: 'Single', icon: PERSONA },
  { name: 'Sportivi amatoriali', icon: SPORT },
  { name: 'Viaggiatori frequenti', icon: AEREO },
  { name: 'Proprietari di animali', icon: CANE },
]

export default function FamigliePage() {
  return (
    <div>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Soluzioni', href: '/soluzioni' },
          { name: 'Famiglie', href: '/soluzioni/famiglie' },
        ]}
      />
      {/* Hero */}
      <section className="gradient-primary py-16 md:py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full" />
        </div>
        <div className="container-custom relative">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/soluzioni" className="hover:text-white transition-colors">Soluzioni</Link>
            <span>/</span>
            <span className="text-white/80">Famiglie e Privati</span>
          </div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
              <Icona forma={CASA} size={16} />
              Soluzioni per privati e famiglie
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              Proteggi ciò che{' '}
              <span className="text-accent">conta davvero</span>
              <br />
              per la tua famiglia
            </h1>
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              Casa, salute, vita: le polizze giuste per ogni fase della vita.
              FIM analizza la tua situazione familiare e seleziona le coperture davvero necessarie,
              senza sovrassicrurarti e senza lasciare gap pericolosi.
            </p>
            <div className="bg-white/10 border border-white/20 rounded-xl p-5 mb-8 max-w-2xl">
              <p className="text-white/90 text-sm">
                <strong className="text-accent">Sapevi che</strong> — molte case sono assicurate per un valore più basso di quello reale.
                Quando arriva il danno, la compagnia paga in proporzione e la differenza resta a te.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/preventivo" className="btn-primary text-lg px-8 py-4">
                Preventivo per la mia famiglia
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a href="tel:+390696883381" className="btn-outline-white text-lg px-8 py-4">
                <Icona forma={TELEFONO} size={20} />
                06 96883381
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Profiles */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container-custom">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">
            Profili che assistiamo
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {profiles.map((p) => (
              <div key={p.name} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700">
                <Icona forma={p.icon} size={20} className="text-primary" />
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverages */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
              Coperture disponibili
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
              Tutto ciò che puoi proteggere
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Non devi sottoscrivere tutto: costruiamo insieme la copertura più adatta alla tua situazione e al tuo budget.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coverages.map((cov) => (
              <Card key={cov.title} className="flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <Icona forma={cov.icon} size={48} className="text-primary" />
                  <span className="text-xs font-bold text-accent-cta bg-accent/10 px-2.5 py-1 rounded-full">
                    {cov.price}
                  </span>
                </div>
                <h3 className="font-bold text-primary mb-2">{cov.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">{cov.desc}</p>
              </Card>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-6">
            {notaPremio('età, valori assicurati e profilo di rischio')}
          </p>
          <p className="text-center text-gray-600 mt-6">
            In casa c&apos;è chi va a caccia o a pesca?{' '}
            <Link
              href="/blog/assicurazione-responsabilita-civile-caccia-pesca-sportiva-2026"
              className="text-primary font-semibold underline"
            >
              L&apos;assicurazione per caccia e pesca sportiva: cosa chiede la legge e cosa copre
            </Link>
          </p>
        </div>
      </section>

      {/* Process + Package */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-accent/10 text-accent-cta text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
                Il nostro approccio
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-primary mb-6">
                La polizza giusta è quella<br />che ti serve, non quella<br />che costa meno.
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Molte famiglie pagano polizze che si sovrappongono o che hanno massimali insufficienti.
                FIM fa una mappatura delle coperture già in essere e identifica i gap reali prima di proporre qualsiasi soluzione.
              </p>
              <div className="space-y-4">
                {[
                  { step: '01', title: 'Mappatura della situazione', desc: 'Analizziamo casa, reddito, composizione del nucleo familiare, esposizioni reali e coperture già attive.' },
                  { step: '02', title: 'Identificazione dei gap', desc: 'Individuiamo cosa non è coperto e cosa lo è doppiamente — liberando budget per ciò che conta.' },
                  { step: '03', title: 'Selezione mirata', desc: 'Confrontiamo le offerte delle compagnie partner e proponiamo solo le coperture che fanno la differenza.' },
                  { step: '04', title: 'Revisione annuale', desc: 'La vita cambia: figlio nato, casa acquistata, pensione in arrivo. Le polizze devono evolvere con te.' },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-primary mb-0.5">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-black text-primary mb-2">Il pacchetto da cui partiamo</h3>
              <p className="text-gray-500 text-sm mb-6">Per una famiglia di 3-4 persone, proprietaria di casa con mutuo</p>
              <div className="space-y-3 mb-6">
                {[
                  { name: 'Polizza casa (incendio + furto + RC)', fattore: 'valore della casa e zona' },
                  { name: 'Vita TCM (capitale mutuo residuo)', fattore: 'età, capitale e durata' },
                  { name: 'Infortuni privati (entrambi i coniugi)', fattore: 'professione e somme assicurate' },
                  { name: 'Tutela legale familiare', fattore: 'massimale e ambiti coperti' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-5 h-5 bg-accent/10 text-accent-cta rounded-full flex items-center justify-center text-xs font-bold"><Icona forma={SPUNTA} size={12} /></span>
                      <span className="text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-xs text-gray-500 text-right">{item.fattore}</span>
                  </div>
                ))}
              </div>
              <div className="bg-primary/5 rounded-xl p-4 mb-6">
                <p className="text-sm text-primary leading-relaxed">
                  Quanto costa lo calcoliamo sui vostri dati, con le offerte di più compagnie a confronto.
                  Partiamo dalle polizze che avete già: spesso una parte di queste coperture c&apos;è, magari doppia.
                </p>
              </div>
              <Link href="/preventivo" className="btn-primary w-full text-center block">
                Richiedi il tuo preventivo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LeadMagnet />

      <FaqSection items={famiglieFaq.items} cta={famiglieFaq.cta} />

      {/* CTA */}
      <section className="gradient-primary py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            La tua famiglia è davvero protetta?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Analisi gratuita delle coperture attive. Identifichiamo gap e duplicati senza impegno.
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
