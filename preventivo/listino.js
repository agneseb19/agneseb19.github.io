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
    essential: {name:'Essential', price:150, tagline:'Il tuo sito, senza pensieri.',
      intro:'Mi occupo personalmente della gestione del sito, dai rinnovi agli aggiornamenti, così puoi concentrarti sulla tua attività.',
      stats:[['3 ore','Modifiche al mese'],['Ogni mese','Controlli tecnici'],['24 ore','Presa in carico'],['3 giorni','Piccole modifiche']],
      listTitle:'La base inclusa in tutti i piani',
      features:[
        ['Hosting, dominio e rinnovi','Costi inclusi nel canone. Gestisco lo spazio online, il nome del sito, le scadenze e il certificato di sicurezza SSL.'],
        ['Privacy e sicurezza','Gestisco informative e banner dei cookie, controllo la sicurezza e proteggo i moduli dalle richieste indesiderate.'],
        ['Controlli e assistenza tecnica','Verifico funzionalità, link, pulsanti, moduli e visualizzazione sui dispositivi. Correggo i problemi ordinari senza scalare le ore.'],
        ['Velocità e Google','Controllo i tempi di caricamento e la presenza delle pagine su Google. Intervengo sulle prestazioni quando necessario.'],
        ['Aggiornamenti su misura','Modifico testi, foto, prezzi, orari e recapiti; faccio piccoli ritocchi grafici. Seleziono immagini di qualità e riorganizzo le informazioni.'],
        ['Un referente, sempre lo stesso','Mi contatti direttamente via WhatsApp o email. Ti propongo miglioramenti utili e intervengo con la tua approvazione, entro le ore disponibili.']
      ]},
    advanced: {name:'Advanced', price:300, tagline:'La tua offerta, sempre aggiornata.',
      intro:'Per chi vende prodotti o servizi e ha bisogno di aggiornare spesso la propria offerta online, senza occuparsi personalmente del sito.',
      stats:[['6 ore','Modifiche al mese',true],['Ogni 2 sett.','Controlli tecnici',true],['24 ore','Presa in carico'],['2 giorni','Piccole modifiche',true]],
      listTitle:'Tutto il piano Essential, più:',
      features:[
        ['Gestione di cataloghi e prodotti','Inserisco, aggiorno e rimuovo prodotti, prezzi e descrizioni nei cataloghi già presenti.'],
        ['Offerte e promozioni','Pubblico e aggiorno sconti, offerte, servizi e iniziative commerciali nelle sezioni esistenti, entro le ore incluse.'],
        ['Più attenzione alla presenza su Google','Controllo gli errori che ostacolano la ricerca delle pagine su Google, aggiorno la sitemap, correggo i link e ottimizzo i nuovi contenuti.']
      ]},
    dynamic: {name:'Dynamic', price:400, tagline:'Il sito segue ogni novità della tua attività.',
      intro:'Per chi ha informazioni che cambiano di settimana in settimana: società sportive, associazioni e attività con eventi o comunicazioni frequenti.',
      stats:[['10 ore','Modifiche al mese',true],['Ogni sett.','Controlli tecnici',true],['In giornata','Presa in carico',true],['1 giorno','Piccole modifiche',true]],
      listTitle:'Tutto il piano Advanced, più:',
      features:[
        ['Aggiornamenti settimanali programmati','Riservo tempo ogni settimana per gli aggiornamenti concordati, entro le 10 ore mensili.'],
        ['Notizie, eventi e calendari','Pubblico le novità e mantengo aggiornati appuntamenti, programmi, date e orari, in base alle informazioni ricevute.'],
        ['Risultati e classifiche','Aggiorno risultati, classifiche e dati ricorrenti già presenti, ad esempio dopo le partite di una società sportiva.']
      ]}
  };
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
  return {projects,types,styles,groups,plans,extra,about,amount,money,monthly,calculate,available,disclaimer,exclusions,included,careIncluded,careTerms};
})();
