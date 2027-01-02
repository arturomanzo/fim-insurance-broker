import type { FaqCategory } from '.'

export const scuoleFaq: FaqCategory = {
  slug: 'scuole',
  title: 'Assicurazioni per Istituti Scolastici',
  cta: {
    text: 'Volete sapere che cosa copre davvero la polizza della vostra scuola?',
    description:
      'Mandateci le polizze in corso. Le leggiamo per intero, condizioni generali comprese, e vi consegniamo un documento scritto. Nessun impegno.',
    primary: { label: 'Richiedi il check-up', href: '/soluzioni/scuole#check-up' },
    secondary: { label: '06 96883381', href: 'tel:+390696883381' },
  },
  items: [
    {
      question: "La copertura INAIL non basta per gli alunni?",
      answer:
        "No. L'INAIL copre gli alunni e il personale durante le attività didattiche, nei luoghi dove si svolgono e nelle loro pertinenze, e nelle attività del Piano triennale dell'offerta formativa (D.L. 48/2023, art. 18; tutela strutturale dall'anno scolastico 2025/2026 con il D.L. 90/2025). Restano però dei buchi: non indennizza le invalidità permanenti sotto il 6%, di regola non rimborsa le cure private, per gli alunni non copre il tragitto casa-scuola salvo i percorsi di formazione scuola-lavoro, e non copre la responsabilità civile verso terzi, cioè la culpa in vigilando dell'art. 2048 c.c. È il motivo per cui quasi tutte le scuole sottoscrivono una polizza integrativa.",
    },
    {
      question: 'Chi paga la polizza integrativa della scuola?',
      answer:
        "Nella scuola statale quasi sempre le famiglie, con un contributo volontario deliberato dal Consiglio d'Istituto e comunicato con circolare; in alcuni istituti la quota del personale passa dal bilancio della scuola. Va verificato istituto per istituto, perché da lì dipendono il capitolato e il modo in cui si comunica il premio alle famiglie, distinguendolo dalle quote obbligatorie.",
    },
    {
      question: 'Quanto costa alla scuola il servizio di brokeraggio?',
      answer:
        "Il broker è remunerato dalla provvigione riconosciuta dall'impresa di assicurazione, già compresa nel premio e dichiarata al contraente. L'istituto non sostiene oneri aggiuntivi per l'analisi delle polizze, per il capitolato, per il confronto delle offerte o per l'assistenza sui sinistri. Se dall'analisi emerge che le coperture in essere vanno bene così, ve lo diciamo e finisce lì.",
    },
    {
      question: 'Serve una gara per nominare un broker?',
      answer:
        "Nella scuola statale l'incarico segue il Codice dei contratti pubblici (D.Lgs. 36/2023): per un servizio senza esborso diretto si procede di norma con affidamento diretto ai sensi dell'art. 50, comma 1, lettera b), con decisione a contrarre motivata del Dirigente Scolastico e nel rispetto del D.I. 129/2018: determina, CIG, principio di rotazione. Nelle scuole paritarie il Codice non si applica e basta un atto interno. In entrambi i casi gli atti sono dell'istituto: il broker porta i propri documenti (iscrizione al RUI, polizza di responsabilità professionale, dichiarazioni), non scrive la determina con cui viene scelto.",
    },
    {
      question: 'Chi sceglie la compagnia?',
      answer:
        "Sempre e solo l'istituto. FIM trasmette la richiesta di quotazione agli operatori che dispongono di prodotti scolastici, tutti sullo stesso capitolato e sugli stessi dati di rischio, e consegna al Dirigente una relazione comparativa con una raccomandazione motivata. L'affidamento resta un atto della scuola. Chi redige gli atti per conto della stazione appaltante non partecipa alla procedura e non ne trae beneficio diretto (art. 16 D.Lgs. 36/2023): teniamo separate le due cose e lo mettiamo per iscritto.",
    },
    {
      question: 'La responsabilità patrimoniale del Dirigente e del D.S.G.A. è compresa nella polizza della scuola?',
      answer:
        "Di norma no. Dirigente Scolastico e Direttore S.G.A. rispondono in proprio, davanti alla Corte dei conti, del danno erariale causato nell'esercizio delle funzioni: la copertura di responsabilità civile patrimoniale è una polizza della persona, non dell'istituto, e dal 1° gennaio 2028 sarà obbligatoria per chi assume incarichi con gestione di risorse pubbliche (art. 1, comma 4-bis, L. 20/1994; D.L. 244/2026, art. 1, comma 7). Nella nostra esperienza è la garanzia più spesso assente o sottodimensionata. Nel check-up la verifichiamo per prima.",
    },
    {
      question: 'Come funzionano i sinistri con un broker?',
      answer:
        "Il capitolato che scriviamo chiede come requisito minimo la denuncia online accessibile direttamente dalle famiglie, un help desk della compagnia e tempi di liquidazione scritti nel contratto. La segreteria non deve fare da sportello. FIM interviene sui casi che si complicano, sui rapporti con la compagnia e sul controllo che le liquidazioni rispettino quanto pattuito.",
    },
    {
      question: 'Quando conviene muoversi?',
      answer:
        "Le determine di affidamento si concentrano fra giugno e settembre, con decorrenza tipica delle polizze al 1° settembre o al 31 ottobre. Il momento giusto per leggere le polizze è la primavera: da marzo a maggio la segreteria ha il tempo di istruire la pratica senza proroghe tecniche. Con affidamenti triennali la finestra torna una volta ogni tre anni.",
    },
    {
      question: 'Siamo una scuola paritaria: cambia qualcosa?',
      answer:
        "Si semplifica. Non si applica il Codice dei contratti pubblici, quindi incarico e polizza si decidono con un atto interno in tempi brevi. Il pacchetto di solito è più ampio: infortuni, responsabilità civile, incendio e furto sui beni propri, tutela legale, perché edificio e dotazioni sono spesso della scuola e non dell'ente locale.",
    },
  ],
}
