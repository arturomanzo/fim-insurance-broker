// Risposte brevi della pagina /faq: due righe e il link alla pagina completa.
// Prima /faq ripeteva parola per parola le risposte di ogni pagina dei servizi
// (circa 9.000 parole) e Google l'ha letta e scartata.
//
// Le risposte lunghe restano in lib/faq/<slug>.ts e si leggono nella pagina
// `href`. `question` è identica a quella lunga: lib/faq/brevi.test.ts controlla
// che esista ancora, che la risposta stia in due righe e che la pagina ci sia.
// Una domanda già presente in un'altra categoria qui non si ripete.

export interface FaqBreve {
  question: string
  answer: string
}

export interface CategoriaBreve {
  slug: string
  title: string
  /** La pagina con le risposte complete. */
  href: string
  /** Testo del link, per esempio "Polizze per le famiglie". */
  pagina: string
  items: readonly FaqBreve[]
}

export const FAQ_BREVI: readonly CategoriaBreve[] = [
  {
    slug: 'famiglie',
    title: 'Famiglie',
    href: '/soluzioni/famiglie',
    pagina: 'le polizze per la famiglia',
    items: [
      {
        question: 'La polizza casa è obbligatoria?',
        answer: "No. Se hai un mutuo, però, la banca chiede di norma una copertura incendio e scoppio sull'immobile. Furto, RC capofamiglia e le altre garanzie le scegli tu.",
      },
      {
        question: 'Ho già il Servizio Sanitario Nazionale: perché fare anche la salute integrativa?',
        answer: 'Per le visite, gli esami e gli interventi fatti in privato, dove scegli tu medico e struttura. La polizza li rimborsa nei limiti del contratto.',
      },
      {
        question: "Quanto costa un'assicurazione vita e quando serve davvero?",
        answer: 'Serve se qualcuno vive del tuo reddito o se hai un mutuo. Il premio lo calcola la compagnia su età, salute, fumo, capitale e durata.',
      },
      {
        question: 'Cosa copre esattamente la polizza casa e cosa non copre?',
        answer: 'Di solito incendio, furto, acqua dagli impianti, vento e grandine, più la RC capofamiglia. Alluvione e terremoto di norma vanno aggiunti a parte.',
      },
      {
        question: 'Come funziona la Long Term Care (LTC) e a chi serve?',
        answer: "Paga una rendita mensile se non riesci più a svolgere da solo le attività di ogni giorno, come lavarti o vestirti. Il premio cresce con l'età.",
      },
    ],
  },
  {
    slug: 'professionisti',
    title: 'Professionisti',
    href: '/soluzioni/professionisti',
    pagina: 'la RC professionale',
    items: [
      {
        question: 'La RC professionale è obbligatoria per tutti i professionisti?',
        answer: 'Per gli iscritti agli Ordini che hanno clienti propri sì (D.P.R. 137/2012, art. 5). Per gli altri di regola è una scelta, ma un errore lo paghi comunque tu.',
      },
      {
        question: 'Cosa succede concretamente se faccio un errore professionale?',
        answer: 'Il cliente può chiederti i danni. Avvisa subito la compagnia: la polizza paga la difesa e il risarcimento, entro massimale e franchigia.',
      },
      {
        question: 'Come si calcola il premio della RC professionale?',
        answer: "Su professione, fatturato, massimale, sinistri passati e attività a rischio più alto. Ogni compagnia pesa queste voci a modo suo, quindi conviene confrontare.",
      },
      {
        question: 'Posso stipulare una sola polizza per tutto lo studio?',
        answer: 'Sì, può coprire soci, collaboratori e dipendenti. Controlla se il massimale è uno per tutti o uno a testa.',
      },
      {
        question: 'La polizza copre anche errori commessi in passato?',
        answer: 'Se è «claims made» sì, ma solo fin dove arriva la retroattività scritta nel contratto. Se stai per chiudere l\'attività, guarda anche la postuma.',
      },
    ],
  },
  {
    slug: 'artigiani-pmi',
    title: 'Artigiani e piccole imprese',
    href: '/soluzioni/artigiani-pmi',
    pagina: 'le polizze per artigiani e PMI',
    items: [
      {
        question: 'Quali assicurazioni sono obbligatorie per un datore di lavoro?',
        answer: "L'INAIL per i lavoratori, la RC auto per i veicoli e la catastrofale, da cui sono escluse le imprese agricole. RC impresa e incendio non lo sono, ma spesso le chiede il committente.",
      },
      {
        question: "Ho già l'INAIL: perché dovrei fare anche la polizza infortuni integrativa?",
        answer: "L'INAIL paga dopo i primi giorni e secondo le sue tabelle. La polizza può aggiungere una diaria dal primo giorno, il rimborso delle cure e un capitale se l'invalidità è grave.",
      },
      {
        question: 'Cosa copre esattamente la RC impresa e quanto costa?',
        answer: "I danni a clienti, fornitori e passanti causati dall'attività, da un prodotto o da un dipendente. Il premio dipende da settore, fatturato e massimale.",
      },
      {
        question: 'Come funziona la polizza all-risk capannone?',
        answer: 'Copre fabbricato, macchinari e merci da tutti i danni, tranne quelli esclusi nel contratto. Le esclusioni sono la parte da leggere per prima.',
      },
      {
        question: 'Sono un piccolo artigiano con un solo dipendente: ho bisogno di tutto questo?',
        answer: 'Non tutto insieme. Si parte da RC impresa, infortuni per il dipendente e incendio su locale e attrezzature, più la catastrofale se la legge ti obbliga.',
      },
    ],
  },
  {
    slug: 'guida-pmi',
    title: 'Assicurazioni per le PMI',
    href: '/risorse/guida-pmi',
    pagina: 'la guida alle assicurazioni per PMI',
    items: [
      {
        question: 'Quanto costa in media un pacchetto assicurativo per una PMI?',
        answer: 'Una media valida per tutte non esiste: cambia con settore, dimensione e coperture. Il numero lo dà il preventivo sui tuoi dati.',
      },
      {
        question: 'Il Cyber Risk Insurance è necessario per le PMI?',
        answer: 'Di regola nessuna legge la impone. Può chiedertela un cliente che rientra nella NIS2, e un attacco ferma il lavoro anche a chi non ha obblighi.',
      },
    ],
  },
  {
    slug: 'catastrofi-naturali',
    title: 'Catastrofi naturali',
    href: '/soluzioni/catastrofi-naturali',
    pagina: 'la polizza catastrofale',
    items: [
      {
        question: 'Dal 2025 le aziende devono obbligatoriamente assicurarsi per le catastrofi naturali?',
        answer: "Sì, tranne le imprese agricole (L. 213/2023). Non c'è una multa, ma se ne tiene conto quando si assegnano contributi e agevolazioni pubbliche.",
      },
      {
        question: 'La polizza casa standard copre già le alluvioni?',
        answer: 'Generalmente no. Alluvione e frana sono spesso escluse o vanno aggiunte con una garanzia a parte: si controlla nelle condizioni di polizza.',
      },
      {
        question: "Cosa si intende esattamente per 'catastrofe naturale' assicurabile?",
        answer: "Per l'obbligo delle imprese: sismi, alluvioni, frane, inondazioni ed esondazioni. Il resto, come la grandine, dipende dalla polizza.",
      },
      {
        question: "Come viene calcolato il risarcimento dopo un'alluvione?",
        answer: 'Contano il valore assicurato, la franchigia o lo scoperto e il massimale. Se assicuri meno del valore reale, anche il rimborso si riduce.',
      },
      {
        question: 'Abito in una zona a rischio alluvione: posso comunque assicurarmi?',
        answer: "Un'impresa obbligata non può essere rifiutata dalla compagnia, salvo immobili senza titolo edilizio valido. Per la casa la compagnia può dire di no o chiedere di più.",
      },
    ],
  },
  {
    slug: 'catastrofale-latina',
    title: 'Catastrofale in provincia di Latina',
    href: '/soluzioni/catastrofi-naturali/latina',
    pagina: 'il rischio comune per comune',
    items: [
      {
        question: 'Per la casa la polizza catastrofale è obbligatoria?',
        answer: "No, l'obbligo riguarda le imprese. Per la casa è una scelta, e molte polizze coprono l'incendio ma non alluvione, frana e terremoto.",
      },
      {
        question: 'Cosa vuol dire scenario P1, P2 e P3?',
        answer: 'P3 sono le alluvioni frequenti (tempo di ritorno fra 20 e 50 anni), P2 quelle poco frequenti (fra 100 e 200 anni), P1 gli eventi rari o estremi.',
      },
      {
        question: 'Dove vedo se il mio indirizzo è in un\'area a rischio?',
        answer: 'Sulla piattaforma IdroGEO di ISPRA, idrogeo.isprambiente.it: cerchi il comune e guardi le mappe di alluvioni e frane.',
      },
      {
        question: 'E il terremoto? La provincia di Latina è a rischio?',
        answer: "La zona sismica di ogni comune la stabilisce la Regione Lazio. Per le imprese il terremoto è dentro l'obbligo, per la casa si chiede a parte.",
      },
    ],
  },
  {
    slug: 'cyber-risk',
    title: 'Cyber risk',
    href: '/soluzioni/cyber-risk',
    pagina: 'la polizza cyber',
    items: [
      {
        question: "Cos'è una polizza cyber risk e cosa copre esattamente?",
        answer: 'Di solito ripristino di dati e sistemi, mancato guadagno durante il fermo, danni a terzi per dati violati e gestione della crisi. Le garanzie cambiano da polizza a polizza.',
      },
      {
        question: 'La NIS2 mi obbliga ad avere una polizza cyber?',
        answer: 'No. Alle imprese che rientrano nella norma chiede misure di sicurezza, anche sui fornitori (D.Lgs. 138/2024). La polizza le affianca, non le sostituisce.',
      },
      {
        question: 'GDPR e polizza cyber: cosa succede in caso di data breach?',
        answer: "Se c'è un rischio per le persone avvisi il Garante entro 72 ore; se è elevato, anche loro. La polizza può pagare consulenti, notifiche e danni; le sanzioni in genere restano a te.",
      },
      {
        question: 'Quanto costa una polizza cyber per una PMI?',
        answer: 'Dipende da fatturato, settore, dipendenti, dati trattati e misure di sicurezza che hai già. Il numero lo dà la quotazione.',
      },
      {
        question: 'Cosa significa "claims made" e "retroattività illimitata"?',
        answer: 'Claims made: conta quando arriva la denuncia, non quando è partito l\'attacco. Retroattività illimitata: valgono anche le violazioni avvenute prima della polizza.',
      },
      {
        question: 'La polizza copre anche il fermo operativo (business interruption)?',
        answer: 'Sì, se la garanzia è prevista. Guarda due numeri: le ore iniziali che restano a tuo carico e i giorni massimi pagati.',
      },
      {
        question: 'Sono un libero professionista o studio con pochi dipendenti: mi serve una polizza cyber?',
        answer: 'Se tratti dati di clienti o senza computer lo studio si ferma, va messa tra le prime da valutare. Ci sono polizze anche per chi lavora da solo.',
      },
      {
        question: "La polizza cyber copre anche l'errore umano (dipendente che clicca su phishing)?",
        answer: "Di solito sì, se l'errore non è voluto. Controlla se il contratto chiede misure minime, come backup e doppia autenticazione.",
      },
    ],
  },
  {
    slug: 'condomini',
    title: 'Condomini',
    href: '/soluzioni/condomini',
    pagina: 'le polizze per il condominio',
    items: [
      {
        question: 'La polizza globale fabbricato è obbligatoria per legge?',
        answer: 'No, un obbligo di legge generale non c\'è. Può imporla il regolamento, e senza polizza un danno grave lo pagano i condomini in base ai millesimi.',
      },
      {
        question: "La polizza RC dell'amministratore è un obbligo di legge?",
        answer: "Non in automatico. L'assemblea può chiederla come condizione per la nomina (art. 1129 c.c.), e conviene farlo sempre.",
      },
      {
        question: 'Chi paga la polizza condominiale? Come si ripartisce il costo?',
        answer: "I condomini, in base ai millesimi. Quella dell'amministratore la paga l'amministratore oppure il condominio, come spesa di gestione.",
      },
      {
        question: 'La polizza copre anche i danni ai singoli appartamenti?',
        answer: "Spesso sì quando il danno parte dalle parti comuni, come un'infiltrazione dal tetto. Mobili e oggetti di casa restano fuori: serve una polizza tua.",
      },
      {
        question: 'Come si gestisce un sinistro in un condominio assicurato da FIM?',
        answer: "L'amministratore ci segnala il danno. Noi avvisiamo la compagnia, coordiniamo il sopralluogo del perito e seguiamo la pratica fino alla liquidazione.",
      },
    ],
  },
  {
    slug: 'sinistri',
    title: 'Sinistri',
    href: '/sinistri',
    pagina: 'come seguiamo un sinistro',
    items: [
      {
        question: 'Quanto tempo ho per denunciare un sinistro?',
        answer: 'Tre giorni, se la polizza non dice altro (art. 1913 c.c.). Chiamaci subito: ti diciamo quali documenti raccogliere.',
      },
      {
        question: 'Cosa succede se la compagnia non mi vuole risarcire?',
        answer: "Puoi far fare una perizia di parte, presentare reclamo alla compagnia e, se non basta, ricorrere all'Arbitro Assicurativo. Poi restano mediazione e causa.",
      },
      {
        question: 'Il servizio di gestione sinistri ha un costo aggiuntivo?',
        answer: 'No, per i clienti FIM è compreso nel servizio.',
      },
      {
        question: 'Posso gestire il sinistro anche se la polizza non è stata stipulata con FIM?',
        answer: 'Sì, possiamo affiancarti anche in quel caso. Prima guardiamo insieme la situazione e ti diciamo quali strade ci sono.',
      },
    ],
  },
  {
    slug: 'medico',
    title: 'Medici e sanitari',
    href: '/soluzioni/settori/medico',
    pagina: 'le polizze per medici e sanitari',
    items: [
      {
        question: 'La RC professionale medica è davvero obbligatoria?',
        answer: 'Sì. Chi esercita in proprio deve avere la sua RC professionale, chi lavora in una struttura una polizza per colpa grave (L. 24/2017, art. 10).',
      },
      {
        question: 'Cosa cambia tra RC libero-professionale e polizza per colpa grave?',
        answer: 'La prima copre i pazienti che segui in proprio. La seconda serve quando la struttura, pagato il paziente, si rivale su di te. Chi fa attività mista ha bisogno di tutte e due.',
      },
      {
        question: 'Quale massimale scegliere per la RC sanitaria?',
        answer: "Per il libero professionista il minimo è 1.000.000 € per sinistro, 2.000.000 € con chirurgia, ortopedia, anestesia o parto (D.M. 232/2023).",
      },
      {
        question: 'Sono uno studio dentistico con 3 dipendenti: cosa mi serve davvero?',
        answer: 'RC professionale, RC verso i dipendenti, incendio e furto su locali e attrezzature, cyber e infortuni. Si parte da quello che hai già.',
      },
    ],
  },
  {
    slug: 'edilizia',
    title: 'Edilizia',
    href: '/soluzioni/settori/edilizia',
    pagina: "le polizze per l'edilizia",
    items: [
      {
        question: 'La polizza CAR è obbligatoria per legge?',
        answer: 'Nei lavori pubblici sì (D.Lgs. 36/2023, art. 117, comma 10). Nei lavori privati no, ma spesso la chiedono il committente o la banca.',
      },
      {
        question: 'Quanto costa una polizza CAR per un cantiere medio?',
        answer: "Dipende da valore dell'opera, durata, tipo di lavori e rischi particolari, come gli scavi profondi. Si calcola sul singolo cantiere.",
      },
      {
        question: 'Posso ottenere una fideiussione anche se la mia banca dice di no?',
        answer: "A volte sì: la compagnia valuta l'impresa con criteri suoi. Non è automatico e i tempi dipendono dall'istruttoria.",
      },
      {
        question: 'La decennale postuma copre anche le ristrutturazioni?',
        answer: "No, l'obbligo riguarda chi vende a una persona fisica un immobile da costruire. Per i lavori importanti esistono polizze postume volontarie.",
      },
    ],
  },
  {
    slug: 'manifatturiero',
    title: 'Industria e manifattura',
    href: '/soluzioni/settori/manifatturiero',
    pagina: 'le polizze per il manifatturiero',
    items: [
      {
        question: "Cos'è la Business Interruption e perché è così importante?",
        answer: 'Paga i costi fissi e il margine perso mentre la produzione è ferma per un danno coperto. Senza, la polizza ripara il capannone ma non il lavoro mancato.',
      },
      {
        question: 'Vendo i miei prodotti negli Stati Uniti: la mia RC prodotto è valida?',
        answer: "Spesso no: molte polizze escludono USA e Canada. Serve un'estensione scritta, da chiedere prima di spedire.",
      },
      {
        question: 'Come si valutano i massimali su una polizza All Risk industriale?',
        answer: 'Capannone e macchinari si assicurano al valore a nuovo, non a quello di mercato. Se dichiari meno, il rimborso scende in proporzione.',
      },
    ],
  },
  {
    slug: 'flotta-aziendale',
    title: 'Flotta aziendale',
    href: '/soluzioni/flotta-aziendale',
    pagina: 'la flotta e il libro matricola',
    items: [
      {
        question: 'Da quanti veicoli si parla di flotta?',
        answer: 'Non lo fissa la legge: la soglia per il libro matricola la decide ogni compagnia.',
      },
      {
        question: "Cos'è il libro matricola?",
        answer: "Un contratto unico per i veicoli dell'azienda, con una sola scadenza. I mezzi si aggiungono e si tolgono durante l'anno.",
      },
      {
        question: 'Nello stesso contratto posso mettere auto, furgoni e camion?',
        answer: 'Spesso sì, se la compagnia assicura tutte quelle categorie. Per camion pesanti e macchine operatrici può servire un contratto a parte.',
      },
      {
        question: 'Cosa succede alla classe di merito se passo al libro matricola?',
        answer: "Dipende dal contratto: spesso conta l'andamento dell'intera flotta e non la classe del singolo mezzo. Va chiarito prima di spostare i veicoli.",
      },
      {
        question: 'Le auto dei dipendenti usate per lavoro sono coperte?',
        answer: "No, la flotta copre solo i veicoli dell'azienda. Per le trasferte con l'auto propria si può valutare una polizza a parte.",
      },
      {
        question: 'Quanto costa assicurare una flotta?',
        answer: 'Dipende da numero e tipo dei veicoli, uso, zona, sinistri degli ultimi anni e garanzie scelte.',
      },
    ],
  },
  {
    slug: 'welfare-aziendale',
    title: 'Welfare aziendale',
    href: '/soluzioni/settori/welfare-aziendale',
    pagina: 'le polizze per i dipendenti',
    items: [
      {
        question: 'I premi delle polizze welfare sono deducibili?',
        answer: 'Di regola sì, ma quanto dipende da come nasce il piano: contratto, accordo o regolamento. Si decide con il commercialista.',
      },
      {
        question: 'I dipendenti pagano tasse sui benefit welfare?',
        answer: "Dipende dalla polizza. I contributi sanitari sono esenti fino a 3.615,20 euro l'anno, se vanno a un fondo o a una cassa iscritti all'Anagrafe (D.Lgs. 117/2026, art. 53).",
      },
      {
        question: 'Devo offrire il welfare a TUTTI i dipendenti?',
        answer: 'A tutti o a categorie con un criterio oggettivo, per esempio tutti gli operai. Se scegli singole persone, il vantaggio fiscale salta.',
      },
      {
        question: 'Posso introdurre il welfare con un accordo aziendale o serve il CCNL?',
        answer: "Basta un accordo aziendale o anche un regolamento, oltre a quello che il CCNL già impone. Per convertire i premi di risultato serve l'accordo sindacale.",
      },
      {
        question: 'Quanto costa un piano welfare per una PMI?',
        answer: 'Dipende da numero ed età dei dipendenti, coperture, massimali ed estensione ai familiari.',
      },
    ],
  },
  {
    slug: 'scuole',
    title: 'Scuole',
    href: '/soluzioni/scuole',
    pagina: 'le assicurazioni per la scuola',
    items: [
      {
        question: 'La copertura INAIL non basta per gli alunni?',
        answer: "No. Vale per gli infortuni durante le attività didattiche, ma non indennizza le invalidità permanenti sotto il 6% e non copre la responsabilità civile della scuola.",
      },
      {
        question: 'Chi paga la polizza integrativa della scuola?',
        answer: "Nella scuola statale quasi sempre le famiglie, con un contributo volontario deliberato dal Consiglio d'Istituto. Si verifica istituto per istituto.",
      },
      {
        question: 'Quanto costa alla scuola il servizio di brokeraggio?',
        answer: 'Nessun onere aggiuntivo: il broker è pagato con una provvigione già compresa nel premio e dichiarata alla scuola.',
      },
      {
        question: 'Serve una gara per nominare un broker?',
        answer: 'Nella scuola statale di norma si procede con affidamento diretto e decisione motivata (D.Lgs. 36/2023, art. 50). Nella paritaria basta un atto interno.',
      },
      {
        question: 'Chi sceglie la compagnia?',
        answer: "Sempre l'istituto. FIM confronta le offerte e consegna al Dirigente una relazione con una raccomandazione motivata.",
      },
      {
        question: 'La responsabilità patrimoniale del Dirigente e del D.S.G.A. è compresa nella polizza della scuola?',
        answer: 'Di norma no: è una polizza della persona. Dal 1° gennaio 2028 sarà obbligatoria per chi assume incarichi con gestione di risorse pubbliche (D.L. 244/2026).',
      },
      {
        question: 'Come funzionano i sinistri con un broker?',
        answer: 'Nel capitolato chiediamo che le famiglie possano denunciare online. FIM segue i casi che si complicano e controlla che la compagnia rispetti il contratto.',
      },
      {
        question: 'Quando conviene muoversi?',
        answer: 'Tra marzo e maggio, per polizze che partono di solito il 1° settembre o il 31 ottobre.',
      },
      {
        question: 'Siamo una scuola paritaria: cambia qualcosa?',
        answer: 'Sì, è più semplice: incarico e polizza si decidono con un atto interno. Spesso vanno assicurati anche edificio e dotazioni.',
      },
    ],
  },
  {
    slug: 'aziende-agricole',
    title: 'Aziende agricole',
    href: '/soluzioni/aziende-agricole',
    pagina: 'le polizze per aziende agricole',
    items: [
      {
        question: "La polizza catastrofale è obbligatoria per un'azienda agricola?",
        answer: 'No (L. 213/2023, art. 1, comma 111). Il fondo pubblico riguarda però solo il raccolto: capannoni, serre e macchinari li copre una polizza che scegli tu.',
      },
      {
        question: 'E un agriturismo?',
        answer: "Se lo gestisce lo stesso imprenditore agricolo, vale la stessa esclusione. Agli ospiti serve comunque una polizza di responsabilità civile.",
      },
      {
        question: 'Il trattore che lavora solo nei campi deve avere la RC auto?',
        answer: 'Se è immatricolato ed esce su strada sì. Se non è immatricolato e lavora solo nei fondi no, ma serve una RC verso terzi (art. 122-bis del Codice delle Assicurazioni).',
      },
      {
        question: 'Le serre sono coperte dalla polizza incendio ed eventi atmosferici?',
        answer: 'Non è detto: molte polizze escludono o limitano plastica, vetro e peso della neve. È la prima clausola da leggere.',
      },
      {
        question: 'Braccianti e stagionali sono coperti?',
        answer: "L'INAIL copre l'infortunio. Se la responsabilità è tua serve anche la RC verso i prestatori di lavoro (RCO), stagionali compresi.",
      },
      {
        question: 'Assicurate anche il raccolto?',
        answer: 'Sì, con polizze private contro grandine e altri eventi, da firmare prima della stagione. Non trattiamo le agevolate che passano dai consorzi di difesa.',
      },
      {
        question: "Quanto costa assicurare un'azienda agricola?",
        answer: 'Dipende da superficie, colture, fabbricati e serre, mezzi, addetti e attività connesse, come agriturismo o vendita diretta.',
      },
    ],
  },
  {
    slug: 'stabilimenti-balneari',
    title: 'Stabilimenti balneari',
    href: '/soluzioni/stabilimenti-balneari',
    pagina: 'le polizze per lo stabilimento',
    items: [
      {
        question: 'La polizza RC è obbligatoria per uno stabilimento balneare?',
        answer: 'Dipende dalla concessione e dalle ordinanze locali: molte la chiedono, a volte con un massimale minimo.',
      },
      {
        question: 'Le mareggiate sono coperte dalla polizza eventi atmosferici?',
        answer: 'Non sempre: molte polizze le escludono o le coprono con un limite basso. È la prima clausola da leggere.',
      },
      {
        question: 'Posso assicurare lo stabilimento solo per la stagione?',
        answer: "Per alcune garanzie sì. Le strutture che restano in spiaggia d'inverno vanno coperte tutto l'anno.",
      },
      {
        question: 'Bagnini e stagionali sono coperti?',
        answer: "L'INAIL copre l'infortunio. Se la responsabilità è tua serve anche la RC verso i prestatori di lavoro (RCO), contratti brevi compresi.",
      },
      {
        question: "Cos'è una polizza parametrica per il meteo?",
        answer: 'Paga una somma fissata prima quando si verifica un evento misurabile, come un certo numero di giorni di pioggia. Non serve la perizia sul danno.',
      },
      {
        question: 'Quanto costa assicurare uno stabilimento balneare?',
        answer: 'Dipende da dimensione e posizione, strutture fisse, bar e ristorazione, numero di addetti e garanzie scelte.',
      },
    ],
  },
  {
    slug: 'affitti-brevi',
    title: 'Affitti brevi',
    href: '/soluzioni/affitti-brevi-litorale-pontino',
    pagina: 'le polizze per gli affitti brevi',
    items: [
      {
        question: 'Per affittare casa ai turisti la polizza è obbligatoria?',
        answer: 'La norma nazionale non la impone. Possono chiederla il condominio o la piattaforma, e se un ospite si fa male la richiesta di danni arriva a te.',
      },
      {
        question: "Cos'è il CIN e cosa rischio se non ce l'ho?",
        answer: "È il codice nazionale dell'alloggio, da esporre e mettere in ogni annuncio. Senza, la sanzione va da 800 a 8.000 euro (D.L. 145/2023, art. 13-ter).",
      },
      {
        question: 'Rilevatori di gas ed estintori sono obbligatori anche per chi affitta da privato?',
        answer: 'Sì: rilevatori di gas e monossido ed estintori, uno ogni 200 metri quadrati e almeno uno per piano. La sanzione va da 600 a 6.000 euro per violazione.',
      },
      {
        question: 'La mia polizza casa copre anche quando affitto?',
        answer: "Spesso no, o non del tutto. L'affitto breve va dichiarato alla compagnia prima, non dopo un danno.",
      },
      {
        question: 'Le protezioni di Airbnb e Booking non bastano?',
        answer: 'Aiutano, ma limiti ed esclusioni li decide la piattaforma. Non sono un contratto intestato a te.',
      },
      {
        question: 'Quanto costa assicurare un appartamento in affitto breve?',
        answer: "Dipende da valore di immobile e arredi, zona, notti affittate in un anno e garanzie scelte.",
      },
    ],
  },
]
