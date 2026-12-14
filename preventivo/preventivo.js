(() => {
  'use strict';
  const L = Listino;
  const $ = id => document.getElementById(id);
  const key = 'ab-sitelab.preventivo.v1';
  const state = {step:0,project:'',url:'',type:'',style:'',platform:'existing',extras:{},plan:'essential'};
  const platforms = {existing:'Su piattaforma esistente',custom:'Sviluppo da zero'};
  const titles = ['Da dove partiamo?', 'Che sito hai in mente?', 'Come vuoi raccontarti?', 'Cosa deve fare il sito?', 'Manutenzione mensile', 'Il tuo progetto, in dettaglio.'];
  const phases = ['Il progetto','La struttura','L’esperienza','Le funzionalità','La manutenzione','Il riepilogo'];
  const intros = [
    'Scegli il punto di partenza. Puoi tornare su ogni scelta durante la configurazione.',
    'Scegli la struttura più vicina alla tua attività. Gli esempi si aprono in una nuova scheda.',
    'Guarda come cambia l’esperienza di chi visita il sito.',
    'Apri le categorie che ti interessano. Aggiungi solo ciò che serve realizzare.',
    'Dopo la pubblicazione il sito ha bisogno di essere mantenuto. La manutenzione mensile è obbligatoria e regolata da contratto scritto: hosting e dominio sono inclusi e i primi 30 giorni sono gratuiti.',
    'Controlla le scelte, scarica la tua copia e lascia i recapiti per ricevere il preventivo definitivo.'
  ];
  const detail = {
    new:'Partiamo dall’identità della tua attività e progettiamo il sito da zero.',
    redesign:'Ripensiamo un sito che hai già. Valuteremo cosa recuperare e quali interventi servono.',
    landing:'Una pagina unica per presentare un servizio, un evento o una campagna.',
    small:'Poche pagine dedicate, ad esempio home, servizi, chi siamo e contatti.',
    medium:'Uno spazio dedicato a ciascun servizio, reparto o attività.',
    large:'Un sito articolato con molte pagine o schede distinte. Il progetto richiede una valutazione.',
    shop:'Un negozio con prodotti, carrello e acquisto online. I primi 20 prodotti sono inclusi.',
    unsure:'Definiremo insieme la soluzione durante il confronto sul progetto.',
    static:'Contenuti facili da consultare, con semplici effetti al passaggio del mouse.',
    animated:'Testi e immagini entrano, scorrono o cambiano mentre esplori la pagina.',
    immersive:'Scene interattive, oggetti tridimensionali o una storia che prende forma con lo scroll.'
  };
  const examples = {
    landing:'brace',small:'new-connection',large:'vesper',shop:'obsidia',
    static:'ecomedica',animated:'velaria',immersive:'oblo'
  };
  const catalog = new Map(window.PROJECTS.map(p=>[p.id,p]));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function restore() {
    try {
      const s=JSON.parse(sessionStorage.getItem(key));
      if (!s) return;
      for (const [field,options] of Object.entries({project:L.projects,type:L.types,style:L.styles,plan:L.plans,platform:platforms})) {
        if (Object.hasOwn(options,s[field])) state[field]=s[field];
      }
      if (typeof s.url==='string') state.url=s.url.slice(0,1600);
      for (const id of Object.keys(L.extra)) {
        const n=s.extras?.[id];
        if (Number.isInteger(n) && n>0 && n<=9999) state.extras[id]=n;
      }
      const missing=['project','type','style'].findIndex(k=>!state[k]);
      state.step=Math.min(Math.max(0,Number.isInteger(s.step)?s.step:0),missing<0?5:missing);
    } catch { /* Storage can be unavailable in private browsing. */ }
  }
  function save() { try {sessionStorage.setItem(key,JSON.stringify(state));} catch {} }
  function choiceRows() {
    const rows=[['Progetto',L.projects[state.project]],['Struttura',L.types[state.type]],['Esperienza',L.styles[state.style]]];
    if(state.project==='redesign' && state.url) rows.splice(1,0,['Sito attuale',state.url]);
    if(state.type==='shop') rows.push(['Piattaforma',platforms[state.platform]]);
    return rows;
  }
  function priceLine(label,value,css='') {
    return '<div class="line-item '+css+'"><span>'+esc(label)+'</span><span>'+esc(value)+'</span></div>';
  }
  function update() {
    const quote=L.calculate(state);
    $('price').textContent = !state.type ? 'Da definire' : quote.total;
    $('monthly').textContent = quote.monthly;
    $('choices').innerHTML=choiceRows().filter(r=>r[0]!=='Sito attuale').map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v||'—')+'</dd></div>').join('');
    const field=['project','type','style'][state.step];
    $('next').disabled=Boolean(field && !state[field]);
    save();
  }
  function preview(id) {
    const p=catalog.get(examples[id]);
    if (!p) return id==='unsure' ? '<a class="portfolio-examples" href="../portfolio/" target="_blank" rel="noopener">Esplora i progetti del portfolio ↗</a>' : '';
    const caption=id==='large'?'Vesper · 12 schede prodotto':p.name;
    return '<a class="sample" href="'+esc(p.links[0].href)+'" target="_blank" rel="noopener" aria-label="'+esc('Guarda l’esempio '+p.name+' in una nuova scheda')+'"><figure><img loading="lazy" alt="" src="../'+esc(p.poster)+'"><video muted playsinline preload="none" data-file="../'+esc(p.video)+'"></video></figure><span class="sample-name">'+esc(caption)+'</span><small>Guarda l’esempio ↗</small></a>';
  }
  function options(field, values, gallery=false) {
    return '<fieldset class="options '+(gallery?'gallery':'')+'"><legend class="sr">'+esc(titles[state.step])+'</legend>'+
      Object.entries(values).map(([id,label])=>{
        return '<div class="option"><label class="pick"><input type="radio" name="'+field+'" value="'+id+'" '+(state[field]===id?'checked':'')+'><span><strong>'+esc(label)+'</strong><small>'+esc(detail[id])+'</small></span></label>'+(gallery?preview(id):'')+'</div>';
      }).join('')+'</fieldset>';
  }
  const planIds=Object.keys(L.plans);
  function planPicker() {
    return '<fieldset class="plan-picker"><legend class="sr">Scegli il piano di manutenzione</legend>'+
      Object.entries(L.plans).map(([id,p])=>'<label class="plan-pick"><input type="radio" name="plan" value="'+id+'" '+(state.plan===id?'checked':'')+'><span class="plan-name">'+esc(p.name)+'</span><span class="plan-price">'+esc(L.money(p.price))+'<i>/mese</i></span><span class="plan-for">'+esc(p.bestFor)+'</span></label>').join('')+'</fieldset>';
  }
  // Una riga di confronto: in rosa le celle che migliorano rispetto al piano precedente.
  function compareRow(label,values) {
    return '<tr><th scope="row">'+esc(label)+'</th>'+values.map((v,i)=>{
      const css=['up'].filter(()=>i>0 && v!==values[i-1] && v!=='—');
      if(planIds[i]===state.plan)css.push('sel');
      const text=v==='✓'?'<span aria-hidden="true">✓</span><span class="sr">Incluso</span>':v==='—'?'<span aria-hidden="true">—</span><span class="sr">Non incluso</span>':esc(v);
      return '<td data-col="'+planIds[i]+'"'+(css.length?' class="'+css.join(' ')+'"':'')+'>'+text+'</td>';
    }).join('')+'</tr>';
  }
  function compareTable() {
    const head='<tr><td></td>'+planIds.map(id=>'<th scope="col" data-col="'+id+'"'+(id===state.plan?' class="sel"':'')+'>'+esc(L.plans[id].name)+'</th>').join('')+'</tr>';
    const sub=t=>'<tr class="care-sub"><th colspan="4" scope="colgroup">'+esc(t)+'</th></tr>';
    const included=from=>planIds.map((id,i)=>i>=planIds.indexOf(from)?'✓':'—');
    const services=L.careServices.flatMap(g=>g.items.map(([t])=>compareRow(t,included(g.from)))).join('');
    return '<div class="care-compare"><table><caption class="sr">Confronto dei piani di manutenzione</caption><thead>'+head+'</thead><tbody>'+
      sub('Ore e tempi')+L.careTimes.map(([label,v])=>compareRow(label,v)).join('')+sub('Servizi')+services+'</tbody></table></div>'+
      '<p class="care-legend"><span class="dot" aria-hidden="true"></span>In rosa: ciò che ottieni in più rispetto al piano precedente.</p>';
  }
  // Tutto ciò che comprende il piano scelto: tempi, servizi inclusi e servizi non inclusi.
  function planDetail() {
    const index=planIds.indexOf(state.plan), plan=L.plans[state.plan];
    const stats=L.careTimes.map(([label,v])=>'<li><b>'+esc(v[index])+'</b><span>'+esc(label)+'</span></li>').join('');
    const yes=[],no=[];
    for(const g of L.careServices) for(const [title,text] of g.items) {
      if(planIds.indexOf(g.from)<=index) yes.push('<li><span class="mark" aria-hidden="true">✓</span><div><b>'+esc(title)+'</b><p>'+esc(text)+'</p></div></li>');
      else no.push('<li><span class="mark" aria-hidden="true">—</span><div><b>'+esc(title)+'</b><span class="tag">Dal piano '+esc(L.plans[g.from].name)+'</span><p>'+esc(text)+'</p></div></li>');
    }
    return '<h3 class="detail-title">Il piano '+esc(plan.name)+' comprende</h3><ul class="detail-stats">'+stats+'</ul>'+
      '<h4 class="list-title">Servizi inclusi</h4><ul class="svc-list">'+yes.join('')+'</ul>'+
      (no.length?'<h4 class="list-title">Non inclusi in questo piano</h4><ul class="svc-list off">'+no.join('')+'</ul>':'<p class="all-in">Questo piano comprende tutti i servizi di manutenzione.</p>');
  }
  function plans() {
    return '<h2 class="care-title">1. Scegli il piano</h2>'+planPicker()+
      '<section id="plan-detail" class="plan-detail" aria-live="polite">'+planDetail()+'</section>'+
      '<h2 class="care-title">2. Confronta i piani</h2>'+compareTable()+
      '<div class="care-why"><h2 class="care-title">Perché un canone mensile</h2><p>'+esc(L.careWhy)+'</p></div>'+
      '<h2 class="care-title">Condizioni del contratto</h2><ul class="terms-list">'+L.careTermsList.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
  }
  function conditions(label,body) {
    return '<details class="terms"><summary>'+esc(label)+'</summary><p>'+esc(body)+'</p></details>';
  }
  function extraLine(id,v) {
    const [name,,low,high=low,kind]=v;
    const qty=kind==='qty'||kind==='catalog';
    const n=state.extras[id]||0;
    let info=L.amount(low,high);
    if(id==='language') info='+30% del prezzo base del sito per lingua. Traduzioni escluse.';
    if(id==='catalog') info='Indica il numero di voci. Fino a 50: 200 €. Da 51 a 100: 250 €. Oltre 100: da 300 €. Inserimento massivo escluso.';
    return '<div class="addon"><label for="x-'+id+'"><b>'+esc(name)+'</b><span class="addon-about">'+esc(L.about[id])+'</span><small>'+esc(info)+'</small></label><input id="x-'+id+'" data-extra="'+id+'" '+(qty?'type="number" inputmode="numeric" min="0" max="9999" step="1" value="'+n+'"':'type="checkbox" '+(n?'checked':''))+'></div>';
  }
  function extras() {
    const hint=state.type==='shop'?'Il catalogo prodotti e i primi 20 prodotti sono inclusi. Se una funzione è già fornita dalla piattaforma, lasciala deselezionata.':'Il modulo di contatto standard è incluso. Scegli il modulo di prenotazione solo per le richieste di appuntamento.';
    return '<p class="hint">'+hint+'</p>'+Object.entries(L.groups).filter(([g])=>g!=='commerce'||state.type==='shop').map(([g,label])=>
      '<details class="group"><summary>'+label+'</summary>'+(g==='pages'?'<p class="hint">Conta soltanto le pagine e le sezioni in più rispetto al pacchetto scelto.</p>':'')+
      Object.entries(L.extra).filter(([id,v])=>v[1]===g && L.available(id,state.type)).map(([id,v])=>extraLine(id,v)).join('')+'</details>').join('')+
      conditions('Sempre incluso',L.included)+'<p class="note">Le integrazioni complesse sono soggette a verifica tecnica.</p>';
  }
  function notes() {
    const notes=[L.disclaimer,L.exclusions];
    if(state.project==='redesign')notes.push('Redesign soggetto a valutazione del sito attuale e delle funzionalità recuperabili.');
    if(state.type==='shop')notes.push('Primi 20 prodotti inclusi. Sviluppo da zero su preventivo.');
    if(state.extras.catalog && state.type!=='shop')notes.push('Inserimento massivo del catalogo escluso.');
    if(state.extras.language)notes.push('Traduzioni escluse.');
    notes.push('Integrazioni complesse soggette a verifica tecnica.');
    return notes;
  }
  function summary() {
    const q=L.calculate(state);
    return choiceRows().map(r=>priceLine(...r)).join('')+q.rows.map(r=>priceLine(r.label,L.amount(r.low,r.high))).join('')+
      (q.rows.length===1?priceLine('Funzionalità aggiuntive','Nessuna'):'')+priceLine('Realizzazione indicativa',q.total,'summary-total')+
      priceLine('Manutenzione mensile · '+L.plans[state.plan].name,q.monthly+' · primi 30 giorni gratuiti')+notes().map(n=>'<p class="note">'+esc(n)+'</p>').join('')+
      conditions('Cosa comprende il pacchetto',L.included)+conditions('Incluso nella manutenzione',L.careIncluded)+conditions('Condizioni del servizio',L.careTerms)+
      '<button type="button" id="download" class="pdf">Scarica il riepilogo PDF ↓</button><p id="pdf-status" role="status"></p>';
  }
  function render(focus=false) {
    const n=state.step;
    $('heading').textContent=titles[n]; $('intro').textContent=intros[n];
    $('phase').textContent=phases[n]; $('counter').textContent='Passo 0'+(n+1)+' / 06'; $('progress').value=n+1;
    let html='';
    if(n===0)html=options('project',L.projects)+'<label class="field" id="url-wrap" '+(state.project==='redesign'?'':'hidden')+'>Link del sito attuale (facoltativo)<input id="current-url" type="url" inputmode="url" placeholder="https://tuosito.it" maxlength="1600" value="'+esc(state.url)+'"></label>';
    if(n===1)html=options('type',L.types,true)+'<label class="field" id="platform-wrap" '+(state.type==='shop'?'':'hidden')+'>Come sarà sviluppato il negozio?<select id="platform">'+Object.entries(platforms).map(([v,t])=>'<option value="'+v+'" '+(v===state.platform?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
    if(n===2)html=options('style',L.styles,true);
    if(n===3)html=extras();
    if(n===4)html=plans();
    if(n===5)html=summary();
    $('fields').innerHTML=html;
    $('request').hidden=n!==5; $('back').hidden=n===0; $('next').hidden=n===5;
    update();
    if(focus){const editor=document.querySelector('.editor');editor.classList.remove('enter');void editor.offsetWidth;editor.classList.add('enter');$('heading').focus({preventScroll:true});window.scrollTo(0,0);}
  }
  $('fields').addEventListener('input',event=>{
    const el=event.target;
    if(el.type==='radio') {
      state[el.name]=el.value;
      if(el.name==='project')$('url-wrap').hidden=el.value!=='redesign';
      if(el.name==='type')$('platform-wrap').hidden=el.value!=='shop';
      if(el.name==='plan'){document.querySelectorAll('[data-col]').forEach(c=>c.classList.toggle('sel',c.dataset.col===el.value));$('plan-detail').innerHTML=planDetail();}
    } else if(el.id==='current-url') {el.setCustomValidity('');state.url=el.value.trim();}
    else if(el.id==='platform')state.platform=el.value;
    else if(el.dataset.extra) {
      const n=el.type==='checkbox'?Number(el.checked):el.valueAsNumber;
      if(el.value!=='' && !el.validity.valid){$('next').disabled=true;return;}
      state.extras[el.dataset.extra]=Number.isInteger(n)?n:0;
    }
    update();
  });
  function move(delta) {
    if(delta>0 && state.step===0 && state.project==='redesign' && state.url){
      const el=$('current-url');
      let url=state.url;
      if(!url.includes(':'))url='https://'+url;
      try {const parsed=new URL(url);if(!['http:','https:'].includes(parsed.protocol)||!parsed.hostname.includes('.'))throw Error();state.url=parsed.href;el.value=state.url;}
      catch {el.setCustomValidity('Inserisci un indirizzo web valido.');el.reportValidity();return;}
    }
    if(delta>0 && state.step===3) {
      const invalid=$('fields').querySelector('input:invalid');
      if(invalid){invalid.closest('details').open=true;invalid.reportValidity();return;}
    }
    state.step+=delta;render(true);
  }
  $('back').onclick=()=>move(-1); $('next').onclick=()=>move(1);
  function play(link) {
    if(!link || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const video=link.querySelector('video');if(!video)return;
    if(!video.src)video.src=video.dataset.file;
    video.muted=true;video.play().then(()=>{if(!video.paused)video.classList.add('playing')}).catch(()=>{});
  }
  function stop(link) {
    const v=link?.querySelector('video');if(v){v.pause();v.classList.remove('playing');}
  }
  for(const [name,start] of [['pointerover',true],['pointerout',false],['focusin',true],['focusout',false]]) {
    $('fields').addEventListener(name,e=>{const link=e.target.closest('.sample');if(!link||link.contains(e.relatedTarget)||e.pointerType==='touch')return;start?play(link):stop(link);});
  }
  function requestText(){
    const q=L.calculate(state);
    return [...choiceRows().map(([k,v])=>k+': '+v),...q.rows.map(r=>r.label+': '+L.amount(r.low,r.high)),
      'Realizzazione indicativa: '+q.total,'Manutenzione mensile: '+L.plans[state.plan].name+' · '+q.monthly,...notes()].join('\n');
  }
  // Chiave pubblica di Web3Forms (non è un segreto: è pensata per stare nel sito).
  const WEB3FORMS_KEY='';
  let pending=false;
  $('request').addEventListener('submit',async e=>{
    e.preventDefault();if(pending)return;
    const form=e.currentTarget, data=new FormData(form), feedback=$('feedback');
    if(data.get('_honey'))return;
    const fallback=$('email-fallback');
    const emailBody=['Nome: '+data.get('nome'),'Attività: '+data.get('attivita'),'Email: '+data.get('email'),
      'Telefono: '+data.get('telefono'),'Note: '+data.get('note'),'',requestText()].join('\n');
    fallback.href='mailto:agnese.barnaba19@gmail.com?subject='+encodeURIComponent('AB Sitelab · Richiesta di preventivo')+'&body='+encodeURIComponent(emailBody);
    fallback.hidden=true;
    if(navigator.onLine===false){
      feedback.textContent='Sei offline. La richiesta non è stata inviata. Riconnettiti e riprova: i dati sono ancora qui.';
      fallback.hidden=false;return;
    }
    pending=true;$('submit').disabled=true;$('back').disabled=true;feedback.textContent='Invio in corso…';
    form.setAttribute('aria-busy','true');
    const timeout=new AbortController(),timer=setTimeout(()=>timeout.abort(),15000);
    let status;
    const failure=code=>Object.assign(new Error(code),{code});
    try {
      const payload=Object.fromEntries(data);delete payload._honey;
      const subject='AB Sitelab · Richiesta di preventivo';
      Object.assign(payload,{privacy:'Informativa letta',preventivo:requestText()});
      // Web3Forms quando la chiave è impostata, altrimenti FormSubmit.
      const endpoint=WEB3FORMS_KEY?'https://api.web3forms.com/submit':'https://formsubmit.co/ajax/agnese.barnaba19@gmail.com';
      Object.assign(payload,WEB3FORMS_KEY?{access_key:WEB3FORMS_KEY,subject,from_name:'Configuratore AB Sitelab',replyto:payload.email}:{_url:'https://agneseb19.github.io/preventivo/',_subject:subject,_template:'table'});
      const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:timeout.signal});
      status=res.status;
      if(status===429)throw failure('rate-limit');
      if(!res.ok)throw failure('service');
      const result=await res.json();
      if(/activat|confirm your email/i.test(result?.message||''))throw failure('activation');
      if(!result || ![true,'true'].includes(result.success))throw failure('unconfirmed');
      feedback.textContent='Richiesta inviata. Agnese ti ricontatterà all’indirizzo indicato.';
      form.querySelectorAll('input,textarea').forEach(el=>el.disabled=true);
      try {sessionStorage.removeItem(key)} catch {}
    } catch(error) {
      const code=timeout.signal.aborted?'timeout':error.code||'unconfirmed';
      const messages={
        activation:'Il servizio di invio deve essere attivato. Invia la richiesta tramite email usando il link qui sotto.',
        'rate-limit':'Il servizio ha ricevuto troppe richieste. Attendi qualche minuto prima di riprovare, oppure usa il link email qui sotto.',
        service:'Il servizio non ha confermato la richiesta. Potrebbe essere già arrivata: evita invii ripetuti. Per verificare, scrivi ad Agnese usando il link qui sotto.',
        timeout:'La conferma sta impiegando troppo tempo. La richiesta potrebbe essere già arrivata: evita invii ripetuti. Per verificare, scrivi ad Agnese usando il link qui sotto.',
        unconfirmed:'Non è stato possibile verificare l’esito. La richiesta potrebbe essere già arrivata: evita invii ripetuti. Per verificare, scrivi ad Agnese usando il link qui sotto.'
      };
      feedback.textContent=(messages[code]||messages.unconfirmed)+' I dati sono ancora qui.';
      // Only diagnostic categories: never log contact details or the quote payload.
      console.warn('Invio preventivo:',{code,status});
      fallback.hidden=false;
      $('submit').disabled=false;$('back').disabled=false;
    } finally {clearTimeout(timer);pending=false;form.removeAttribute('aria-busy');}
  });
  let pdfReady;
  $('fields').addEventListener('click',async event=>{
    const button=event.target.closest('#download');if(!button)return;
    const status=$('pdf-status');button.disabled=true;
    try {
      if(!pdfReady)pdfReady=(async()=>{
        for(const src of ['vendor/pdf-lib.min.js','pdf.js']) {
          await new Promise((resolve,reject)=>{const script=document.createElement('script');script.onload=resolve;script.onerror=reject;script.src=src;document.head.append(script);});
        }
      })();
      await pdfReady;
      const q=L.calculate(state);
      await downloadQuote({choices:choiceRows(),rows:q.rows.map(r=>[r.label,L.amount(r.low,r.high)]),total:q.total,
        plan:L.plans[state.plan].name+' · '+q.monthly,notes:[...notes(),L.included,L.careIncluded,L.careTerms]});
      status.textContent='Il PDF è pronto per il download.';
    } catch {pdfReady=null;status.textContent='Download non riuscito. Riprova.';} finally {button.disabled=false;}
  });
  try {const ref=new URL(document.referrer);if(ref.origin===location.origin && ref.pathname.startsWith('/portfolio/'))$('close').href='../portfolio/';} catch {}
  restore();render();
})();
