/* Progetti nell'ordine del portfolio aggiornato (VEGA per primo, poi OFFDUTY, BRACE, VESPER, Oblò, Velaria, Ra.Ma. Piscine e OBSIDIA).
   UNICA FONTE dei dati: le schede di home e portfolio, competenze, lingue e dati strutturati
   sono scritti nell'HTML statico da tools/prerender.mjs.
   Dopo ogni modifica a questo file esegui:  node tools/prerender.mjs
   (il commit viene bloccato se l'HTML non è allineato) */
window.PROJECTS = [
 {
  "id": "vega",
  "name": "Vega Logistic Solution",
  "type": "PROGETTO REALE · SITO UFFICIALE ONLINE",
  "short": "Sito ufficiale di un'azienda di trasporto e logistica",
  "status": "Progetto reale · sito ufficiale online",
  "tags": [
   "HTML5",
   "CSS3",
   "JAVASCRIPT",
   "PHP",
   "RESPONSIVE",
   "SEO"
  ],
  "links": [
   {
    "href": "https://vegalogisticsolution.com/",
    "label": "SITO UFFICIALE"
   }
  ],
  "video": "assets/media/vega-desktop.webm",
  "poster": "assets/media/vega-desktop.jpg",
  "videoMobile": "assets/media/vega-mobile.webm",
  "posterMobile": "assets/media/vega-mobile.jpg",
  "text": [
   "Sito ufficiale di Vega Logistic Solution, azienda di trasporto e distribuzione merci per aziende con sede a Tivoli, online su vegalogisticsolution.com. Home, Chi siamo, Servizi, Certificazioni e Contatti sono pagine dedicate, sviluppate in HTML, CSS e JavaScript senza framework, con layout pensato anche per il telefono.",
   "Nella hero un piccolo strumento mostra distanze e tempi da Tivoli verso Roma, L'Aquila, Pescara, Napoli e Salerno e porta al preventivo; il modulo di richiesta è gestito in PHP con limite agli invii. Completano il progetto SEO con dati strutturati e anteprime social, informativa privacy e banner cookie sviluppati nel codice."
  ]
 },
 {
  "id": "offduty",
  "name": "OFFDUTY",
  "type": "PROGETTO PERSONALE · CONCEPT E-COMMERCE",
  "short": "E-commerce concept per un marchio di casualwear losangelino",
  "status": "Concept · online",
  "tags": [
   "HTML5",
   "CSS3",
   "JAVASCRIPT",
   "RESPONSIVE",
   "UI DESIGN"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/offduty/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/offduty",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/offduty-desktop.webm",
  "poster": "assets/media/offduty-desktop.jpg",
  "videoMobile": "assets/media/offduty-mobile.webm",
  "posterMobile": "assets/media/offduty-mobile.jpg",
  "text": [
   "Concept di e-commerce per OFFDUTY Supply Co., marchio di casualwear di fantasia di Los Angeles. Sviluppato in HTML, CSS e JavaScript puri, senza framework né build. La hero «Try the Look» è una passerella interattiva: sei look a figura intera tra cui scorrere, con i pezzi indicati da pin cliccabili e la possibilità di aggiungere l'intero look al carrello con uno sconto.",
   "Il catalogo di 19 prodotti, le schede prodotto con taglie e il carrello (salvato in localStorage, checkout solo dimostrativo) condividono un linguaggio editoriale minimale: tipografia Archivo, palette bianco, bone e inchiostro con un solo accento arancione sicurezza. Nome, prodotti e prezzi sono inventati; accessibilità, focus visibile e prefers-reduced-motion rispettati, versione mobile curata."
  ]
 },
 {
  "id": "brace",
  "name": "BRACE",
  "type": "PROGETTO PERSONALE · CONCEPT",
  "short": "Landing page a scroll per una pizzeria napoletana",
  "status": "Concept · online",
  "tags": [
   "GSAP",
   "SCROLLTRIGGER",
   "LENIS",
   "JAVASCRIPT",
   "VITE",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/brace/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/brace",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/brace-desktop.webm",
  "poster": "assets/media/brace-desktop.jpg",
  "videoMobile": "assets/media/brace-mobile.webm",
  "posterMobile": "assets/media/brace-mobile.jpg",
  "text": [
   "Landing page concept per Brace, pizzeria napoletana di fantasia a Torino, raccontata da una sola margherita guidata dallo scroll. Sviluppata con Vite e JavaScript, senza framework. La hero è un'unica sezione bloccata con una timeline GSAP: la pizza sale al centro, una rotella la taglia in otto con linee SVG disegnate durante lo scroll, le fette si allontanano e si ricompongono; poi le cinque pizze del menu scorrono in diagonale mentre il nome si schiaccia lettera per lettera e diventa quello di ogni pizza.",
   "Lo sfondo si scurisce e si apre un forno a legna ad arco: la pizza scivola sulla pietra in prospettiva, illuminata dal fuoco, e l'arco si allarga sul primo piano dell'impasto a 72 ore. Infine la pizza cade in una scatola che si chiude in 3D e diventa la card degli ordini, che si strappa sul footer. GSAP con ScrollTrigger e scroll morbido con Lenis; marchio, menu e prezzi inventati, immagini generate con IA e ottimizzate in WebP."
  ]
 },
 {
  "id": "vesper",
  "name": "VESPER",
  "type": "PROGETTO PERSONALE · CONCEPT E-COMMERCE",
  "short": "E-commerce concept per un marchio di occhiali da sole",
  "status": "Concept · online",
  "tags": [
   "REACT",
   "THREE.JS",
   "GSAP",
   "SCROLLTRIGGER",
   "LENIS",
   "VITE"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/vesper/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/vesper",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/vesper-desktop.webm",
  "poster": "assets/media/vesper-desktop.jpg",
  "videoMobile": "assets/media/vesper-mobile.webm",
  "posterMobile": "assets/media/vesper-mobile.jpg",
  "text": [
   "Concept di e-commerce per Vesper, marchio di occhiali da sole di fantasia pensato per l'ora del tramonto. Sviluppato con Vite, React e React Router. La hero è un'unica sezione sticky guidata dallo scroll: la modella abbassa gli occhiali, la scena sfuma nel nero e tre primi piani raccontano lente, acetato e cerniera, con le aste che si chiudono; poi gli occhiali volano via mentre sale il pannello d'acquisto.",
   "Tutti i modelli (12 montature, 21 colorazioni) sono generati in codice con Three.js a partire da pochi parametri, e gli stessi modelli producono le foto prodotto dello shop e il visore 360° da ruotare col mouse. Il negozio è completo: collezioni, shop con filtri, schede prodotto con colorazioni e lenti, carrello sempre disponibile e checkout dimostrativo. GSAP con ScrollTrigger e scroll morbido con Lenis; marchio, prodotti e prezzi sono inventati, foto della hero generate con IA."
  ]
 },
 {
  "id": "oblo",
  "name": "Oblò",
  "type": "PROGETTO PERSONALE · CONCEPT",
  "short": "Landing page a scroll per un'agenzia di viaggi",
  "status": "Concept · online",
  "tags": [
   "THREE.JS",
   "GSAP",
   "SCROLLTRIGGER",
   "LENIS",
   "JAVASCRIPT",
   "HTML5",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/oblo/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/oblo",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/oblo-desktop.webm?v=2",
  "poster": "assets/media/oblo-desktop.jpg",
  "videoMobile": "assets/media/oblo-mobile.webm?v=2",
  "posterMobile": "assets/media/oblo-mobile.jpg",
  "text": [
   "Landing page concept per Oblò, agenzia di viaggi su misura di fantasia, raccontata come un unico volo guidato dallo scroll. Sviluppata in HTML, CSS e JavaScript senza build. Dalla parete di una cabina le tendine degli oblò salgono, la camera entra nell'oblò centrale e attraversa le nuvole in parallasse; le card delle destinazioni si impilano, diventano una striscia ed entrano in un globo Three.js a puntini con le rotte da Roma, che si srotola in una mappa piatta.",
   "Una carta d'imbarco si apre sopra la mappa e il talloncino si stacca; poi il cielo passa dal giorno alla notte e la camera torna agli oblò, dove compare il modulo di richiesta. GSAP con ScrollTrigger, scroll morbido con Lenis, continenti del globo da dati world-atlas. Marchio e testi inventati, immagini generate con IA."
  ]
 },
 {
  "id": "velaria",
  "name": "VELARIA",
  "type": "PROGETTO PERSONALE · CONCEPT",
  "short": "Concept per un atelier di profumi fiorentino",
  "status": "Concept · online",
  "tags": [
   "GSAP",
   "SCROLLTRIGGER",
   "LENIS",
   "JAVASCRIPT",
   "HTML5",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/velaria/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/velaria",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/velaria-desktop.webm?v=2",
  "poster": "assets/media/velaria-desktop.jpg",
  "videoMobile": "assets/media/velaria-mobile.webm?v=2",
  "posterMobile": "assets/media/velaria-mobile.jpg",
  "text": [
   "Sito concept per Velaria, atelier di profumi di fantasia nato a Firenze nel 1924: dodici fragranze in tre collezioni, ognuna ispirata a un luogo italiano. Sviluppato in HTML, CSS e JavaScript senza build. La hero è una sezione sticky guidata da un'unica timeline GSAP con ScrollTrigger: cinque livelli in parallasse, ingredienti che escono ruotando e titoli rivelati riga per riga. Scroll morbido con Lenis, scaffale orizzontale pinnato e schede prodotto generate da un file di dati, con link diretti. Immagini generate con IA e ottimizzate in WebP."
  ]
 },
 {
  "id": "rama-piscine",
  "name": "Ra.Ma. Piscine",
  "type": "PROGETTO REALE · NUOVO SITO WEB",
  "short": "Nuovo sito per un'azienda di piscine su misura",
  "status": "Progetto reale · in sviluppo",
  "tags": [
   "THREE.JS",
   "GSAP",
   "SCROLLTRIGGER",
   "JAVASCRIPT",
   "HTML5",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/rama-piscine/",
    "label": "LIVE PROJECT"
   }
  ],
  "video": "assets/media/rama-desktop.webm?v=3",
  "poster": "assets/media/rama-desktop.jpg?v=3",
  "videoMobile": "assets/media/rama-mobile.webm?v=3",
  "posterMobile": "assets/media/rama-mobile.jpg?v=3",
  "text": [
   "Nuovo sito web per Ra.Ma. Piscine, azienda di Valmontone che progetta, costruisce e mantiene piscine su misura nel Lazio. Nella hero il giardino diventa piscina mentre si scorre: sei fasi fotorealistiche raccontano il cantiere, dallo scavo alla piscina pronta in dieci giorni, con transizioni sviluppate in Three.js e una versione verticale dedicata al telefono.",
   "Dopo la hero la homepage presenta servizi, configuratore, il confronto prima/dopo, i lavori realizzati, le recensioni, i marchi partner e il modulo per richiedere una consulenza, con animazioni GSAP legate allo scroll. Palette bianco crema, azzurro e giallo ripresa dalla hero."
  ]
 },
 {
  "id": "obsidia",
  "name": "OBSIDIA",
  "type": "PROGETTO PERSONALE · CONCEPT",
  "short": "Concept e-commerce per una maison di alta gioielleria",
  "status": "Concept · online",
  "tags": [
   "JAVASCRIPT",
   "HTML5",
   "CSS3",
   "RESPONSIVE"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/obsidia/",
    "label": "LIVE PROJECT"
   }
  ],
  "video": "assets/media/obsidia-desktop.webm",
  "poster": "assets/media/obsidia-desktop.jpg",
  "videoMobile": "assets/media/obsidia-mobile.webm",
  "posterMobile": "assets/media/obsidia-mobile.jpg",
  "text": [
   "Concept di sito e-commerce per una maison di alta gioielleria di fantasia. La collezione Nuit è esposta in un muro di ossidiana con cinque nicchie illuminate: scegliendo un anello la pagina si avvicina al primo piano e apre la scheda prodotto. Sotto, la linea Lucciole raccoglie gioielli da tutti i giorni, con filtri per tipo e la foto del gioiello indossato al passaggio del mouse. Carrello simulato e layout pensato anche per il mobile. Marchio, prodotti e immagini sono inventati."
  ]
 },
 {
  "id": "josmash",
  "name": "JoSmash",
  "type": "PROGETTO PERSONALE · REDESIGN CONCEPT",
  "short": "Redesign concept guidato dallo scroll",
  "status": "Concept · online",
  "tags": [
   "GSAP",
   "SCROLLTRIGGER",
   "JAVASCRIPT",
   "HTML5",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/josmash-redesign/",
    "label": "LIVE PROJECT"
   },
   {
    "href": "https://github.com/agneseb19/josmash-redesign",
    "label": "GITHUB"
   }
  ],
  "video": "assets/media/josmash-desktop.webm",
  "poster": "assets/media/josmash-desktop.jpg",
  "videoMobile": "assets/media/josmash-mobile.webm",
  "posterMobile": "assets/media/josmash-mobile.jpg",
  "text": [
   "Redesign concept non commissionato del sito di JoSmash, smash burger a Valmontone, pensato come un'unica esperienza guidata dallo scroll. Il burger scontornato separa le parole del titolo e si apre su una foto macro, la storia dal 1921 al 2024 scorre in una sezione pinnata e nel menù ogni panino compare su un palco che cambia colore. Testi, prezzi e contatti sono quelli reali; le foto dei burger sono concept generati con IA."
  ]
 },
 {
  "id": "new-connection",
  "name": "New Connection",
  "type": "PROGETTO REALE · SITO UFFICIALE ONLINE",
  "short": "Sito ufficiale del negozio, multipagina con modelli 3D interattivi",
  "status": "Progetto reale · sito ufficiale online",
  "tags": [
   "JAVASCRIPT",
   "THREE.JS",
   "HTML5",
   "CSS3"
  ],
  "links": [
   {
    "href": "https://newconnectionstore.it/",
    "label": "SITO UFFICIALE"
   }
  ],
  "video": "assets/media/newconnection-desktop.webm?v=2",
  "poster": "assets/media/newconnection-desktop.jpg?v=2",
  "videoMobile": "assets/media/newconnection-mobile.webm?v=2",
  "posterMobile": "assets/media/newconnection-mobile.jpg?v=2",
  "text": [
   "Sito ufficiale di New Connection, negozio di informatica, elettronica e riparazioni a Valmontone, online su newconnectionstore.it. Home, Servizi, Assistenza e Contatti sono pagine dedicate, con animazioni 3D interattive sviluppate con Three.js: modelli da ruotare e trascinare e lo smontaggio dello smartphone che segue lo scroll."
  ]
 },
 {
  "id": "creationweb",
  "name": "CreationWeb",
  "type": "PROGETTO REALE · SITO UFFICIALE ONLINE",
  "short": "Nuovo sito ufficiale di un'agenzia digitale",
  "status": "Online",
  "tags": [
   "HTML5",
   "CSS3",
   "JAVASCRIPT",
   "UI/UX DESIGN"
  ],
  "links": [
   {
    "href": "https://creationweb.it/",
    "label": "SITO UFFICIALE"
   }
  ],
  "video": "assets/media/creationweb-desktop.webm",
  "poster": "assets/media/creationweb-desktop.jpg",
  "videoMobile": "assets/media/creationweb-mobile.webm",
  "posterMobile": "assets/media/creationweb-mobile.jpg",
  "text": [
   "Redesign e sviluppo del nuovo sito ufficiale di CreationWeb, agenzia di comunicazione digitale. Progetto realizzato con HTML, CSS e JavaScript, con particolare attenzione al design, alla navigazione e alle interazioni."
  ]
 },
 {
  "id": "ecomedica",
  "name": "Ecomedica",
  "type": "PROGETTO PERSONALE · REDESIGN",
  "short": "Redesign di un centro diagnostico",
  "status": "In corso",
  "tags": [
   "HTML5",
   "CSS3",
   "JAVASCRIPT",
   "UI DESIGN"
  ],
  "links": [
   {
    "href": "https://agneseb19.github.io/ecomedica-redesign/",
    "label": "VEDI PROGETTO"
   }
  ],
  "video": "assets/media/ecomedica-desktop.webm",
  "poster": "assets/media/ecomedica-desktop.jpg",
  "videoMobile": "assets/media/ecomedica-mobile.webm",
  "posterMobile": "assets/media/ecomedica-mobile.jpg",
  "text": [
   "Progetto personale e non commissionato di redesign del sito Ecomedica, realizzato a scopo di esercitazione e non ancora completo. Ho ripensato l'interfaccia e l'organizzazione dei contenuti, lavorando sulla navigazione, sulla presentazione delle prestazioni e sull'esperienza utente attraverso HTML, CSS e JavaScript."
  ]
 }
];

/* Competenze e lingue della sezione "Chi sono" (home) */
window.SKILLS = [
 ["Front-end", ["HTML5", "CSS3", "JavaScript", "Responsive Design"]],
 ["UI/UX Design", ["Figma", "UI Design", "Gerarchia visiva", "UX basics", "Prototyping"]],
 ["CMS", ["WordPress", "Elementor", "Altervista"]],
 ["Strumenti", ["Visual Studio Code", "Git", "GitHub", "Chrome DevTools"]],
 ["AI & Innovazione", ["AI Generativa", "Prompt Engineering", "Figma Make", "Stitch"]],
 ["Animazioni & 3D", ["GSAP", "Three.js", "CSS Animations", "Scroll Animations"]]
];
window.LANGS = [["Italiano", "Madrelingua", 100], ["Inglese", "C1 · Attestato universitario", 85], ["Spagnolo", "C1 · Attestato universitario", 85], ["Francese", "A1", 20]];
