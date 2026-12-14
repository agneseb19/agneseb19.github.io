async function downloadQuote(quote) {
  const {PDFDocument, StandardFonts, rgb}=PDFLib;
  const doc=await PDFDocument.create();
  doc.setTitle('AB Sitelab · Riepilogo del progetto');
  const regular=await doc.embedFont(StandardFonts.Helvetica), bold=await doc.embedFont(StandardFonts.HelveticaBold);
  const pink=rgb(.76,.025,.28), ink=rgb(.13,.12,.14);
  const response=await fetch('../assets/brand/ab-sitelab-farfalla.png');
  if(!response.ok)throw Error('Logo non disponibile');
  const logo=await doc.embedPng(await response.arrayBuffer());
  let page,y;
  function nextPage(){
    page=doc.addPage([595,842]);y=734;
    page.drawImage(logo,{x:43,y:773,width:32,height:32*logo.height/logo.width});
    page.drawText('AB Sitelab',{x:86,y:780,size:16,font:bold,color:ink});
    page.drawLine({start:{x:43,y:761},end:{x:552,y:761},thickness:1,color:pink});
  }
  function line(text,font=regular,size=11,color=ink) {
    // Built-in PDF fonts use WinAnsi. Only the optional free-form URL may contain other scripts.
    const safe=Array.from(text.normalize('NFC').replace(/[\u00a0\u202f]/g,' ')).map(c=>{
      try{font.encodeText(c);return c;}catch{return '?';}
    }).join('');
    let row='';
    function draw(){if(y<64)nextPage();page.drawText(row,{x:44,y,size,font,color});y-=size+5;row='';}
    for(const word of safe.split(/\s+/)){
      if(row && font.widthOfTextAtSize(row+' '+word,size)>503)draw();
      if(row)row+=' ';
      for(const char of word){if(row && font.widthOfTextAtSize(row+char,size)>503)draw();row+=char;}
    }
    if(row)draw();
  }
  nextPage();line('Riepilogo del progetto',bold,25);line(new Date().toLocaleDateString('it-IT'));y-=12;
  for(const [k,v] of quote.choices)line(k+' · '+v);
  y-=12;line('Realizzazione',bold,16);
  for(const [k,v] of quote.rows)line(k+'   '+v);
  y-=8;line('Stima indicativa   '+quote.total,bold,16,pink);line('Manutenzione mensile   '+quote.plan,bold,13);
  y-=16;for(const n of quote.notes){line(n,regular,10);y-=5;}
  doc.getPages().forEach((p,i)=>p.drawText((i+1)+' / '+doc.getPageCount(),{x:520,y:30,size:9,font:regular}));
  const url=URL.createObjectURL(new Blob([await doc.save()],{type:'application/pdf'}));
  const link=document.createElement('a');link.href=url;link.download='AB-Sitelab-riepilogo.pdf';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
