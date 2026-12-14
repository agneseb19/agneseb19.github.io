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
  const plans = {
    essential: ['Essential',150,'Gestione e piccole modifiche. 3 ore di modifica al mese, controlli mensili di tutte le funzionalità, presa in carico entro 24 ore e piccole modifiche entro 3 giorni.'],
    advanced: ['Advanced',300,'Cataloghi, offerte e prodotti. Tutto Essential, con 6 ore al mese, controlli ogni 2 settimane e piccole modifiche entro 2 giorni. Include gestione di cataloghi e prodotti, offerte e promozioni e controlli SEO più approfonditi.'],
    dynamic: ['Dynamic',400,'Notizie e aggiornamenti settimanali. Tutto Advanced, con 10 ore al mese, controlli settimanali, presa in carico in giornata e piccole modifiche entro 1 giorno. Include aggiornamenti programmati ogni settimana, notizie, eventi, calendari, risultati e classifiche.']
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
  const monthly = plan => money(plans[plan][1]) + '/mese';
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
  return {projects,types,styles,groups,plans,extra,amount,money,monthly,calculate,available,disclaimer,exclusions,included,careIncluded,careTerms};
})();
