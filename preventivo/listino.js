/* Valori in euro. Un massimo nullo indica un prezzo di partenza. */
const Listino = (() => {
  const projects = {new: 'Nuovo sito web', redesign: 'Redesign di un sito esistente'};
  const types = {
    landing: 'Landing page', small: 'Multipagina da 3 a 5 pagine', medium: 'Multipagina da 6 a 10 pagine',
    large: 'Multipagina con oltre 10 pagine', shop: 'E-commerce', unsure: 'Non so quale scegliere'
  };
  const styles = {static: 'Statico', animated: 'Animato', immersive: 'Immersivo / 3D', unsure: 'Non so quale scegliere'};
  const base = {landing: [500,800,1500], small: [1000,1500,2200], medium: [1500,2300,3000], shop: [2000,3000,4500]};
  // Gestione mensile obbligatoria: hosting e dominio inclusi, primi 30 giorni gratuiti.
  // Negli indicatori, "up: true" segna ciò che migliora rispetto al piano precedente.
  const plans = {
    essential: {name:'Essential', price:150,
      bestFor:'attività con contenuti che cambiano poco, come studi professionali, artigiani, negozi e locali con un sito di presentazione.',
      summary:'Il sito resta online, sicuro e funzionante. Pago e rinnovo per te hosting, dominio e certificato di sicurezza, controllo ogni mese che tutto funzioni e aggiorno testi, foto, orari e prezzi quando ne hai bisogno.',
      stats:[['3 ore','di modifiche al mese'],['Ogni mese','controllo completo del sito'],['Entro 24 ore','prendo in carico la richiesta'],['Entro 3 giorni','pubblico le piccole modifiche']],
      listTitle:'Cosa comprende',
      features:[
        ['Hosting, dominio e certificato di sicurezza','Sono i servizi che tengono il sito online: lo spazio in cui è salvato, l’indirizzo www e il lucchetto che lo rende sicuro. Li pago e li rinnovo io e il costo è già compreso nel canone. Se scadono, il sito smette di funzionare.'],
        ['Privacy e protezione','Mantengo in regola l’informativa privacy e il banner dei cookie, obbligatori per legge, controllo la sicurezza e proteggo i moduli di contatto dallo spam.'],
        ['Controlli e correzione dei problemi','Verifico che pagine, link, pulsanti e moduli funzionino su computer e smartphone. Se qualcosa smette di funzionare lo sistemo senza usare le tue ore di modifica.'],
        ['Velocità e visibilità su Google','Controllo che il sito si carichi rapidamente e che le pagine compaiano su Google. Un sito lento o difficile da trovare fa perdere clienti.'],
        ['Aggiornamento dei contenuti','Modifico testi, foto, prezzi, orari e recapiti e faccio piccoli ritocchi grafici, entro le ore del piano. Se mi invii materiale grezzo, lo sistemo e lo organizzo io.'],
        ['Un unico referente','Mi scrivi su WhatsApp o per email e parli sempre con me. Se noto qualcosa da migliorare te lo propongo e procedo solo con la tua approvazione.']
      ]},
    advanced: {name:'Advanced', price:300,
      bestFor:'attività che vendono prodotti o servizi e cambiano spesso prezzi, cataloghi o offerte.',
      summary:'Comprende tutto il piano Essential, con il doppio delle ore e controlli più frequenti. In più tengo aggiornati prodotti, prezzi e promozioni e curo la visibilità su Google dei nuovi contenuti.',
      stats:[['6 ore','di modifiche al mese',true],['Ogni 2 settimane','controllo completo del sito',true],['Entro 24 ore','prendo in carico la richiesta'],['Entro 2 giorni','pubblico le piccole modifiche',true]],
      listTitle:'Tutto ciò che comprende Essential, più:',
      features:[
        ['Cataloghi e prodotti','Aggiungo, modifico e tolgo prodotti, prezzi e descrizioni nei cataloghi del sito, così chi lo visita trova sempre l’offerta reale.'],
        ['Offerte e promozioni','Pubblico sconti, offerte e iniziative quando servono e le tolgo alla scadenza, entro le ore del piano.'],
        ['Controlli SEO più approfonditi','La SEO è ciò che aiuta il sito a farsi trovare su Google. Correggo gli errori che impediscono alle pagine di comparire, aggiorno la mappa del sito per Google, sistemo i link non funzionanti e preparo i nuovi contenuti per essere trovati.']
      ]},
    dynamic: {name:'Dynamic', price:400,
      bestFor:'società sportive, associazioni e attività che pubblicano eventi, notizie o comunicazioni ogni settimana.',
      summary:'Comprende tutto il piano Advanced, con 10 ore al mese, controlli settimanali e tempi più rapidi. In più riservo ogni settimana del tempo al tuo sito per pubblicare notizie, eventi, calendari e risultati.',
      stats:[['10 ore','di modifiche al mese',true],['Ogni settimana','controllo completo del sito',true],['In giornata','prendo in carico la richiesta',true],['Entro 1 giorno','pubblico le piccole modifiche',true]],
      listTitle:'Tutto ciò che comprende Advanced, più:',
      features:[
        ['Aggiornamenti ogni settimana','Riservo ogni settimana un tempo fisso al tuo sito per gli aggiornamenti concordati, entro le 10 ore mensili. Non devi aspettare né sollecitare.'],
        ['Notizie, eventi e calendari','Pubblico le novità e tengo aggiornati appuntamenti, programmi, date e orari con le informazioni che mi invii.'],
        ['Risultati e classifiche','Aggiorno risultati, classifiche e dati che cambiano spesso, per esempio dopo ogni partita di una società sportiva.']
      ]}
  };
  const careWhy = 'Un sito non si esaurisce con la pubblicazione. Hosting, dominio e certificato di sicurezza vanno pagati e rinnovati; pagine, moduli e velocità vanno controllati; contenuti e protezioni vanno aggiornati. Il canone copre questi costi e il tempo di lavoro necessario, così il sito resta online, sicuro e aggiornato senza che tu debba occupartene.';
  const groups = {
    media:'Identità e contenuti', tools:'Catalogo e servizi', connect:'Contatti e integrazioni',
    pages:'Pagine e lingue', commerce:'Extra e-commerce'
  };
  // Il campo "kind" determina il controllo: quantità, scelta singola o fascia catalogo.
  const extra = {
    logo:['Progettazione logo','media',150], video:['Video AI personalizzato','media',100,200,'qty'],
    asset:['Asset 3D personalizzato','media',150,400,'qty'], catalog:['Catalogo digitale','tools',200,null,'catalog'],
    search:['Ricerca interna','tools',50], filters:['Filtri di ricerca','tools',70], favorites:['Preferiti','tools',100],
    config:['Configuratore interattivo','tools',500,null], booking:['Modulo di prenotazione','connect',70],
    calendar:['Calendario appuntamenti','connect',300,null], area:['Area riservata','connect',300,null],
    reviews:['Integrazione recensioni','connect',50], google:['Creazione scheda Google','connect',30],
    staticPage:['Pagina statica extra','pages',100,100,'qty'], animatedPage:['Pagina animata extra','pages',150,150,'qty'],
    immersivePage:['Pagina immersiva extra','pages',250,250,'qty'],
    language:['Lingua aggiuntiva','pages',0,0,'qty'],
    pack10:['Blocco di 10 prodotti aggiuntivi','commerce',50,50,'qty'],
    pack50:['Blocco di 50 prodotti aggiuntivi','commerce',200,200,'qty'],
    pack100:['Blocco di 100 prodotti aggiuntivi','commerce',350,350,'qty'],
    productReviews:['Recensioni prodotto','commerce',100], recovery:['Recupero carrelli','commerce',150],
    loyalty:['Programma fedeltà','commerce',250,400], gift:['Gift card','commerce',150]
  };
  // Descrizione di ogni funzionalità, mostrata sotto il nome.
  const about = {
    logo:'Un’identità visiva riconoscibile per la tua attività.',
    video:'Video creato su misura per presentare il brand o un prodotto.',
    asset:'Un elemento tridimensionale progettato per il sito.',
    catalog:'Una vetrina online di prodotti o servizi, con foto, descrizioni e prezzi.',
    search:'Una barra per trovare subito un prodotto o un contenuto digitando il nome.',
    filters:'Permette di restringere i risultati, ad esempio per taglia, colore, categoria o prezzo.',
    favorites:'I visitatori possono salvare gli articoli che gli interessano.',
    config:'Percorso guidato per selezionare opzioni e ottenere un prezzo indicativo.',
    booking:'Invio di una richiesta di appuntamento direttamente dal sito.',
    calendar:'Scelta delle date e delle fasce orarie disponibili per prenotare.',
    area:'Spazio accessibile con credenziali, ad esempio per clienti o soci.',
    reviews:'Mostra le opinioni dei clienti sul sito, ad esempio quelle di Google.',
    google:'Creo e configuro il profilo della tua attività su Google e Google Maps, con indirizzo, orari e contatti, per aiutare i clienti a trovarti.',
    staticPage:'Una pagina in più con layout personalizzato ed effetti essenziali.',
    animatedPage:'Una pagina in più con reveal, parallax e animazioni durante lo scorrimento.',
    immersivePage:'Una pagina in più con elementi interattivi, racconto visivo allo scroll e motion avanzato.',
    language:'Versione del sito in un’altra lingua, con selettore per cambiarla.',
    pack10:'Inserimento di 10 prodotti oltre ai primi 20 inclusi.',
    pack50:'Inserimento di 50 prodotti oltre ai primi 20 inclusi.',
    pack100:'Inserimento di 100 prodotti oltre ai primi 20 inclusi.',
    productReviews:'I clienti possono lasciare una valutazione sui prodotti acquistati.',
    recovery:'Un promemoria automatico a chi lascia prodotti nel carrello senza completare l’acquisto.',
    loyalty:'Punti e vantaggi per premiare i clienti che tornano ad acquistare.',
    gift:'Buoni regalo da acquistare e spendere nel negozio.'
  };
  const disclaimer = "Il prezzo calcolato rappresenta una stima indicativa. Il preventivo definitivo sarà formulato dopo un'analisi delle esigenze del progetto.";
  const exclusions = 'Hosting e dominio inclusi nella gestione mensile. Licenze esterne a pagamento e imposte eventualmente applicabili escluse.';
  const included = 'Design e sviluppo responsive, SEO tecnica di base. Form standard, social, WhatsApp e Google Maps. Due cicli di revisioni, test, pubblicazione e correzione bug per 30 giorni.';
  const careIncluded = 'In tutti i piani: hosting e dominio, privacy, sicurezza e antispam, assistenza, correzione dei problemi ordinari, controllo della velocità e presenza su Google, aggiornamento di testi e immagini e piccoli ritocchi grafici.';
  const careTerms = 'Piano mensile obbligatorio con contratto scritto: il piano minimo è stabilito secondo funzionalità e frequenza degli aggiornamenti. Durata minima 12 mesi dalla pubblicazione; primi 30 giorni gratuiti, quindi 11 mensilità a pagamento nel primo anno. Rinnovo automatico annuale, salvo disdetta almeno 30 giorni prima della scadenza; passaggio a un piano superiore in qualsiasi momento, a uno inferiore alla scadenza annuale. Pagamento mensile entro il giorno 10. Ore mensili complessive e non cumulabili; ore extra 50 €/ora previa approvazione. La manutenzione tecnica ordinaria non riduce le ore di modifica. Nuove pagine, sezioni, funzionalità, animazioni, redesign e interventi straordinari sono valutati a parte. Assistenza dal lunedì al venerdì, festivi esclusi, via WhatsApp o email; i tempi indicano la presa in carico. Abbonamenti esterni a pagamento a carico del cliente. Nessuna garanzia di posizionamento; report e analisi visite esclusi.';
  const money = n => new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
  function amount(low, high) {
    if (low == null) return 'Su preventivo';
    if (high == null) return 'Da ' + money(low);
    return low === high ? money(low) : money(low) + ' – ' + money(high);
  }
  const monthly = plan => money(plans[plan].price) + '/mese';
  function available(id, type) {
    if (id === 'catalog') return type !== 'shop';
    return extra[id][1] !== 'commerce' || type === 'shop';
  }
  function calculate(s) {
    const styleIndex = ['static','animated','immersive'].indexOf(s.style);
    const basePrice = (s.type === 'shop' && s.platform === 'custom') ? null : base[s.type]?.[styleIndex] ?? null;
    const rows = [{label:'Realizzazione base', low:basePrice, high:s.type === 'shop' ? null : basePrice}];
    for (const [id, [name,, from, to = from, kind]] of Object.entries(extra)) {
      const qty = Number(s.extras[id]);
      if (!available(id,s.type) || !Number.isInteger(qty) || qty < 1 || id === 'language') continue;
      if (kind === 'catalog') {
        const price = qty <= 50 ? 200 : qty <= 100 ? 250 : 300;
        rows.push({label:name + ' · ' + qty + ' voci',low:price,high:qty > 100 ? null : price});
      } else {
        const count = kind === 'qty' ? qty : 1;
        rows.push({label:name + (kind === 'qty' ? ' × ' + count : ''),low:from*count,high:to == null ? null : to*count});
      }
    }
    const languages = Number(s.extras.language);
    if (Number.isInteger(languages) && languages > 0) {
      const surcharge = basePrice == null ? null : basePrice * 30 * languages / 100;
      rows.push({label:'Lingue aggiuntive × ' + languages + ' (+30% della base per lingua)',low:surcharge,high:s.type === 'shop' ? null : surcharge});
    }
    const low = basePrice == null ? null : rows.reduce((sum,row)=>sum+row.low,0);
    const high = rows.some(row=>row.high == null) ? null : rows.reduce((sum,row)=>sum+row.high,0);
    return {rows, total:amount(low,high), monthly:monthly(s.plan)};
  }
  return {projects,types,styles,groups,plans,careWhy,extra,about,amount,money,monthly,calculate,available,disclaimer,exclusions,included,careIncluded,careTerms};
})();
