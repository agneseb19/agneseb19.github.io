/* Valori in euro. Un massimo nullo indica un prezzo di partenza. */
const Listino = (() => {
  const projects = {new: 'Nuovo sito web', redesign: 'Redesign di un sito esistente'};
  const types = {
    landing: 'Landing page', small: 'Multipagina da 3 a 5 pagine', medium: 'Multipagina da 6 a 10 pagine',
    large: 'Multipagina con oltre 10 pagine', shop: 'E-commerce', unsure: 'Non so quale scegliere'
  };
  const styles = {static: 'Statico', animated: 'Animato', immersive: 'Immersivo / 3D', unsure: 'Non so quale scegliere'};
  const base = {landing: [500,800,1500], small: [1000,1500,2200], medium: [1500,2300,3000], shop: [2000,3000,4500]};
  const plans = {
    none: ['Nessun abbonamento',0,'Interventi su richiesta a 35 € per 30 minuti, 70 € per ora o 100 € per ora per le urgenze.'],
    basic: ['Basic',70,'1 ora al mese. Presa in carico entro 3 giorni lavorativi. Controlli di sito, link, form e responsive. Aggiornamenti di testi, immagini, prezzi e orari.'],
    standard: ['Standard',150,'2 ore al mese. Presa in carico entro 2 giorni lavorativi. Include Basic, controlli su animazioni e prestazioni, aggiornamenti di cataloghi, menu e promozioni.'],
    premium: ['Premium',250,'4 ore al mese. Presa in carico entro 1 giorno lavorativo. Include Standard, e-commerce, AI, backup ove previsti e piccoli ritocchi grafici. Da 250 € per progetti complessi.'],
    weekly: ['Weekly Management',400,'6 ore al mese, una sessione programmata a settimana. Include Premium e la pubblicazione di notizie, eventi, risultati e calendari.'],
    full: ['Full Management',650,'10 ore al mese, fino a 3 sessioni a settimana. Include Weekly, aggiornamenti frequenti, banner e report mensile.']
  };
  const groups = {
    media:'Identità e contenuti', tools:'Catalogo e servizi', connect:'Contatti e integrazioni',
    pages:'Pagine e lingue', commerce:'Extra e-commerce'
  };
  // Il campo "kind" determina il controllo: quantità, scelta singola o fascia catalogo.
  const extra = {
    logo:['Progettazione logo','media',150], video:['Video AI personalizzato','media',100,200,'qty'],
    asset:['Asset 3D personalizzato','media',150,400,'qty'], catalog:['Catalogo digitale','tools',200,null,'catalog'],
    search:['Ricerca interna','tools',50], filters:['Filtri','tools',70], favorites:['Preferiti','tools',100],
    menu:['Menu digitale','tools',100], booking:['Form di prenotazione','connect',70],
    calendar:['Calendario appuntamenti','connect',300,null], area:['Area riservata','connect',300,null],
    config:['Configuratore interattivo','tools',500,null], newsletter:['Newsletter','connect',100],
    reviews:['Integrazione recensioni','connect',50], ai:['AI operativa','connect',500,null],
    staticPage:['Pagina statica extra','pages',100,100,'qty'], animatedPage:['Pagina animata extra','pages',150,150,'qty'],
    immersivePage:['Pagina immersiva extra','pages',250,250,'qty'], section:['Sezione aggiuntiva','pages',50,100,'qty'],
    language:['Lingua aggiuntiva','pages',0,0,'qty'],
    pack10:['Blocco di 10 prodotti aggiuntivi','commerce',50,50,'qty'],
    pack50:['Blocco di 50 prodotti aggiuntivi','commerce',200,200,'qty'],
    pack100:['Blocco di 100 prodotti aggiuntivi','commerce',350,350,'qty'],
    productReviews:['Recensioni prodotto','commerce',100], recovery:['Recupero carrelli','commerce',150],
    loyalty:['Programma fedeltà','commerce',250,400], gift:['Gift card','commerce',150]
  };
  const disclaimer = "Il prezzo calcolato rappresenta una stima indicativa. Il preventivo definitivo sarà formulato dopo un'analisi delle esigenze del progetto.";
  const exclusions = 'Dominio, hosting, licenze e imposte eventualmente applicabili esclusi.';
  const included = 'Grafica e sviluppo responsive, SEO tecnica di base, form standard, link social, WhatsApp e Google Maps. Due cicli di revisioni, test e pubblicazione. Correzione bug per 30 giorni dalla consegna.';
  const careTerms = 'Pagamento anticipato. Ore mensili complessive e non cumulabili. Ore extra per abbonati a 50 €/ora. Contenuti forniti dal cliente. Nuove pagine, funzionalità, social, servizi esterni e urgenze nel weekend esclusi. La presa in carico indica l’avvio della lavorazione.';
  const money = n => new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
  function amount(low, high) {
    if (low == null) return 'Su preventivo';
    if (high == null) return 'Da ' + money(low);
    return low === high ? money(low) : money(low) + ' – ' + money(high);
  }
  const monthly = plan => (plan === 'premium' ? 'Da ' : '') + money(plans[plan][1]) + '/mese';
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
  return {projects,types,styles,groups,plans,extra,amount,money,monthly,calculate,available,disclaimer,exclusions,included,careTerms};
})();
