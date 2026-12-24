const billAssets=['assets/logo.webp','assets/muhur.webp','assets/imza.webp']
const billButton=x=>`<button class="bill-btn" onclick="invoiceOpen(${x.bas})">${x.belge?'Faturayı aç':'Fatura kes'}</button>`
const billPairs=[['vize','final'],['rus salatalı döner','ayran'],['maddi hasar','manevi hasar'],['bu yoktu','içimden geldi']]
const billDiscounts=['Öğrenci Mağduriyet İndirimi','Arkadaşlık Hukuku Muafiyeti','Vicdani İndirim','Ekonomik Af İndirimi','Bir Kereliğine Affetme İndirimi','Dostluk Teşvik Paketi']
function billAmounts(base){
 const fees=[20,25,40,60].map(p=>Math.floor((base*p+50)/100))
 const subtotal=fees.reduce((a,b)=>a+b,base)
 const discount=Math.round(subtotal*0.6),net=subtotal-discount
 return {base,fees,subtotal,discount,net,saved:base-net}
}
function billData(x){
 const a=billAmounts(Math.round(rate(x)*x.sn*100))
 const money=n=>tl(n/100)
 const date=t=>new Date(t).toLocaleDateString('tr-TR',{year:'numeric',month:'2-digit',day:'2-digit'})
 const dt=t=>date(t)+' · '+new Date(t).toLocaleTimeString('tr-TR',{hour12:false})
 return {id:'BKL-'+new Date(x.belge).getFullYear()+'-'+String(x.sira).padStart(6,'0'),date:date(x.belge),start:dt(x.bas),end:dt(x.bas+x.sn*1000),state:x.geldi?'Nihayet geldi':'Vazgeçildi',duration:sure(x.sn),price:tl(rate(x)*3600),base:money(a.base),fees:a.fees.map(money),feeLabels:['KDV','ÖTV',...billPairs[x.bindirme??0]],subtotal:money(a.subtotal),discount:money(a.discount),label:billDiscounts[x.indirim??0],total:money(a.net),saved:money(a.saved)}
}
function issueBill(d,bas){
 const x=d.log.find(o=>o.bas===bas)
 if(!x)return false
 if(!x.belge){
  d.sonNo=d.log.reduce((n,o)=>Math.max(n,o.sira||0),d.sonNo||0)+1
  x.sira=d.sonNo;x.belge=Date.now()
  const prev=d.log.reduce((a,o)=>o!==x&&o.belge&&(!a||o.sira>a.sira)?o:a,null)
  const options=billPairs.map((_,i)=>i).filter(i=>!prev||i!==(prev.bindirme??0))
  x.bindirme=options[Math.floor(Math.random()*options.length)]
 }
 if(!Number.isInteger(x.indirim)){
  const last=d.log.reduce((a,o)=>o!==x&&Number.isInteger(o.indirim)&&(!a||o.sira>a.sira)?o:a,null)
  const pool=billDiscounts.map((_,i)=>i).filter(i=>i!==last?.indirim)
  x.indirim=pool[Math.floor(Math.random()*pool.length)]
 }
 return true
}
function billDraw(c,b,[logo,seal,sign]){
 c.width=1680;c.height=2376
 const g=c.getContext('2d'),navy='#142e50',black='#12151a',gray='#454e5a'
 g.scale(2,2)
 function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function txt(t,x,y,size,width,weight=400,color=black,align='left'){
  g.fillStyle=color;g.textAlign=align;g.font=weight+' '+size+'px Manrope, sans-serif'
  const natural=g.measureText(t).width;if(natural>width)g.font=weight+' '+(size*width/natural*.97)+'px Manrope, sans-serif';g.fillText(t,x,y,width)
 }
 box(0,0,840,1188,'white')
 g.drawImage(logo,24,49,391,130)
 box(436,59,2,112,navy)
 txt('BEKLEME FATURASI',466,105,30,334,700)
 txt(b.id,466,138,21,320,400,gray)
 txt(b.date,466,168,20,320,400,gray)
 txt('Faaliyet alanı: Zaman İsrafı ve Sabır Yönetimi',46,220,20,740,400,gray)
 box(46,240,748,1.5,navy)
 box(46,266,6,38,navy)
 txt('SAYIN MÜŞTERİ',68,294,21,218,700)
 txt('Değerli Bekleticimiz',309,294,21,440,400,gray)
 box(46,326,748,79,'#e9edf2')
 ;[['Başlangıç',b.start,66,231],['Bitiş',b.end,326,231],['Durum',b.state,584,191]].forEach(([label,value,x,w])=>{
  txt(label,x,356,17,w,700);txt(value,x,386,18,w)
 })
 for(const x of [307,566])box(x,337,1,56,'#a4b0bd')
 box(46,431,748,45,navy)
 ;[['Hizmet açıklaması','Profesyonel bekleme hizmeti',60,259,'left'],['Süre',b.duration,440,105,'right'],['Saatlik tarife',b.price,610,148,'right'],['Tutar',b.base,778,147,'right']].forEach(([h,v,x,w,a])=>{
  txt(h,x,460,18,w,700,'white',a);txt(v,x,509,19,w,700,black,a)
 })
 box(46,526,748,1,navy)
 ;b.feeLabels.forEach((label,i)=>{
  const y=554+i*37
  txt(label,60,y,18,330,400,gray)
  txt('%'+[20,25,40,60][i],610,y,18,98,400,gray,'right')
  txt('+ '+b.fees[i],778,y,18,150,400,black,'right')
  box(46,y+10,748,1,'#d5dce5')
 })
 box(46,676,748,42,'#edf1f6')
 txt('İndirim öncesi toplam',60,704,19,420,700,navy)
 txt(b.subtotal,778,704,20,270,700,navy,'right')
 const green='#076b53'
 txt(b.label,60,748,19,442,700,green)
 txt('%60',610,748,18,90,700,green,'right')
 txt('− '+b.discount,778,748,19,155,700,green,'right')
 g.lineWidth=3;g.strokeStyle=navy;g.strokeRect(47,769,746,67)
 txt('GENEL TOPLAM',65,812,26,330,700)
 txt(b.total,774,815,33,350,700,black,'right')
 box(46,849,748,44,'#e8f5ef')
 txt('Kazancınız',61,878,19,135,700,green)
 txt('İlk hizmet bedeli ile son tutar arasındaki fark',206,877,15,392,400,green)
 txt(b.saved,778,878,20,163,700,green,'right')
 box(46,956,5,25,navy);txt('Açıklama',65,977,21,400,700)
 txt('Kaybedilen zamanın iadesi mümkün değildir.',65,1016,17,425,400,gray)
 txt('Zamanımızı tercih ettiğiniz için teşekkür ederiz.',65,1048,17,425,400,gray)
 g.save();g.translate(652,1013);g.rotate(.12);g.drawImage(seal,-97,-97,194,194);g.restore()
 g.save();g.globalCompositeOperation='multiply';g.translate(652,1018);g.rotate(-.08);g.drawImage(sign,-119,-74,238,148);g.restore()
 box(522,1116,260,1,navy)
 txt('Genel Bekleme Müdürü',652,1144,18,260,400,black,'center')
 box(46,1116,72,2,navy)
 txt('Beklemetre tarafından oluşturuldu.',46,1144,16,425,400,gray)
}
function billPDF(bytes,w,h){
 const parts=[],offsets=[0],enc=new TextEncoder();let len=0
 function add(p){if(typeof p==='string')p=enc.encode(p);parts.push(p);len+=p.length}
 function obj(n,data){offsets[n]=len;add(n+' 0 obj\n'+data)}
 add('%PDF-1.4\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>\nendobj\n')
 obj(4,'<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n')
 add(bytes);add('\nendstream\nendobj\n')
 const cmd='q 595.28 0 0 841.89 0 0 cm /Im Do Q\n'
 obj(5,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream\nendobj\n')
 const pos=len
 add('xref\n0 6\n0000000000 65535 f \n')
 for(const n of offsets.slice(1))add(String(n).padStart(10,'0')+' 00000 n \n')
 add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n')
 return new Blob(parts,{type:'application/pdf'})
}
async function invoiceOpen(bas){
 if($('#billDialog'))return
 const dlg=document.createElement('dialog');dlg.id='billDialog'
 dlg.innerHTML='<div class="bill-head"><b>Bekleme faturası</b><button aria-label="Kapat" onclick="this.closest(\'dialog\').close()">✕</button></div><div class="bill-paper"></div><div class="bill-tools"></div><small role="status">Fatura hazırlanıyor…</small>'
 document.body.append(dlg);dlg.showModal()
 const urls=[],status=dlg.querySelector('small'),controls=dlg.querySelector('.bill-tools')
 dlg.onclose=()=>{dlg.remove();setTimeout(()=>urls.forEach(u=>URL.revokeObjectURL(u)),60000)}
 try{
  const images=await Promise.all(billAssets.map(url=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url})))
  if(document.fonts)await Promise.all([400,700].map(w=>document.fonts.load(w+' 20px Manrope')))
  if(!dlg.open)return
  if(!degistir(d=>issueBill(d,bas)))throw Error()
  const b=billData(D.log.find(o=>o.bas===bas)),canvas=document.createElement('canvas')
  billDraw(canvas,b,images)
  const blob=type=>new Promise((resolve,reject)=>canvas.toBlob(v=>v?resolve(v):reject(Error()),type,.97))
  const png=await blob('image/png'),jpg=await blob('image/jpeg'),pdf=billPDF(new Uint8Array(await jpg.arrayBuffer()),canvas.width,canvas.height)
  if(!dlg.open)return
  const img=new Image();img.alt=b.id+' • '+b.total;img.src=URL.createObjectURL(png);urls.push(img.src);dlg.querySelector('.bill-paper').append(img)
  for(const [ext,data] of [['pdf',pdf],['png',png]]){
   const name=b.id+'.'+ext,a=document.createElement('a')
   a.href=URL.createObjectURL(data);urls.push(a.href);a.download=name;a.textContent=ext.toUpperCase()+' indir';controls.append(a)
   if(navigator.share&&navigator.canShare&&window.File){
    const files=[new File([data],name,{type:data.type})]
    if(navigator.canShare({files})){
     const btn=document.createElement('button');btn.textContent=ext.toUpperCase()+' paylaş'
     btn.onclick=async()=>{try{await navigator.share({files})}catch(e){if(e.name!=='AbortError')status.textContent='Paylaşım açılamadı. Dosyayı indirebilirsiniz.'}}
     controls.append(btn)
    }
   }
  }
  const print=document.createElement('button');print.textContent='Yazdır';print.onclick=()=>window.print();controls.append(print)
  status.textContent=''
  if(tab===1)draw()
 }catch(e){status.textContent='Fatura hazırlanamadı. Kaydı ve uygulama dosyalarını kontrol edip yeniden deneyin.'}
}
