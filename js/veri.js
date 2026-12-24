// Tek veri kapısı: doğrulama, taşıma, kayıt, yedek
const ANAHTAR='bm';
const bos=()=>({surum:5,sonNo:0,maas:35000,saat:45,ses:true,ad:'',foto:'',tema:'sistem',sayacTema:'midnight',sesSeviyesi:75,titresim:true,anim:true,uyari:true,fiyat:{},log:[],aktif:null});
let D=bos(),salt=false;
const sayi=(v,min,max)=>typeof v=='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const ucret=x=>sayi(x.maas,1,1e8)&&sayi(x.saat,.1,168);
const zaman=v=>sayi(v,946684800000,Date.now()+864e5);
const kayitMi=x=>!!x&&zaman(x.bas)&&sayi(x.sn,0,1e8)&&ucret(x);
const aktifMi=x=>!!x&&zaman(x.bas)&&ucret(x);
// kati: yedek dosyası için tek hatada reddeder; değilse geçerli kısmı kurtarır
function temizle(d,kati){
if(!d||!Array.isArray(d.log)||(kati&&(!ucret(d)||!d.log.every(kayitMi)||(d.aktif&&!aktifMi(d.aktif)))))return null;
if(kati){
 const now=Date.now(),rows=d.log.slice().sort((a,b)=>a.bas-b.bas)
 let end=0,last=-1
 for(const x of rows){
  if(x.bas<end||x.bas===last||x.bas+x.sn*1000>now)return null
  last=x.bas;end=x.bas+x.sn*1000
 }
 if(d.aktif&&(d.aktif.bas>now||d.aktif.bas<end||d.aktif.bas===last))return null
}
const v=bos();if(Number.isSafeInteger(d.sonNo)&&d.sonNo>=0)v.sonNo=d.sonNo;if(sayi(d.maas,1,1e8))v.maas=d.maas;if(sayi(d.saat,.1,168))v.saat=d.saat;v.ses=d.ses!==false;for(const k of ['titresim','anim','uyari'])v[k]=d[k]!==false;if(typeof d.ad=='string')v.ad=d.ad.slice(0,30);if(['acik','koyu'].includes(d.tema))v.tema=d.tema;if(typeof d.sayacTema==='string'&&Object.prototype.hasOwnProperty.call(DIAL_SKINS,d.sayacTema))v.sayacTema=d.sayacTema;if(sayi(d.sesSeviyesi,0,100))v.sesSeviyesi=Math.round(d.sesSeviyesi);if(typeof d.foto=='string'&&d.foto.length<2e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.foto))v.foto=d.foto;v.fiyat={};for(const k of ['kahve','yemek','benzin'])if(sayi(d.fiyat?.[k],1,1e6))v.fiyat[k]=d.fiyat[k];
v.log=d.log.filter(kayitMi).map(x=>({bas:x.bas,sn:x.sn,maas:x.maas,saat:x.saat,geldi:x.geldi!==false,...(zaman(x.belge)&&Number.isSafeInteger(x.sira)&&x.sira>0?{belge:x.belge,sira:x.sira,bindirme:Number.isInteger(x.bindirme)&&x.bindirme>=0&&x.bindirme<4?x.bindirme:0,indirim:Number.isInteger(x.indirim)&&x.indirim>=0&&x.indirim<6?x.indirim:undefined}:{}),not:typeof x.not=='string'?x.not.slice(0,300):''}));
v.sonNo=v.log.reduce((n,x)=>Math.max(n,x.sira||0),v.sonNo);const a=d.aktif;if(aktifMi(a))v.aktif={r:sayi(a.r,0,R.length-1)?Math.floor(a.r):undefined,bas:a.bas,maas:a.maas,saat:a.saat,n:sayi(a.n,0,A.length)?Math.floor(a.n):0};
if(v.aktif&&(d.surum??0)<5){
 const n=Math.max(0,Math.min(A_V18.length,Math.floor(Number(a.n)||0)));
 const r=Number.isInteger(a.r)?Math.max(0,Math.min(R_V18.length-1,a.r)):null;
 v.aktif.n=n?A.filter(x=>x[0]<=A_V18[n-1]).length:0;
 if(r!==null)v.aktif.r=R.findIndex(x=>x[0]===R_V18[r]);
}
if(kati&&v.aktif){
 const elapsed=gecen(a.bas)
 v.aktif.n=Math.min(v.aktif.n,A.filter(x=>elapsed>=x[0]*60).length)
 v.aktif.r=Math.min(v.aktif.r??rank(v.log.reduce((n,x)=>n+x.sn,0)),rank(elapsed+v.log.reduce((n,x)=>n+x.sn,0)))
}
return v}
function veriYukle(){let ham;try{ham=localStorage.getItem(ANAHTAR)}catch(e){salt=true;return}
if(ham===null){D=bos();return};let d=null,v=null;try{d=JSON.parse(ham);v=temizle(d)}catch(e){}
try{if(!v||v.log.length<d.log.length)localStorage.setItem('bm_bozuk',ham);
else if(!d.surum&&!localStorage.getItem('bm_v1'))localStorage.setItem('bm_v1',ham)}catch(e){salt=true}
if(v){D=v;}else{salt=true;alert('Kayıtlar okunamadı. Üzerine yazılmaması için kayıt durduruldu.')}}
// Her değişiklik güncel veriyi okur, uygular, yazar (sekmeler birbirini ezmez)
function degistir(fn,protect=true){veriYukle();const once=JSON.stringify(D);if(salt){alert('Kayıt yapılamıyor.');return false}
if(fn(D)===false)return false;
try{localStorage.setItem(ANAHTAR,JSON.stringify(D));if(protect)protectChanges(JSON.parse(once).log,D.log);return true}catch(e){D=JSON.parse(once);alert('Kayıt yapılamadı. Depolama alanını kontrol edin.');return false}}
function indir(t,ad,tip){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:tip}));a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function yedek(){
 const now=Date.now()
 indir(JSON.stringify(D),'Beklemetre-'+new Date(now).toISOString().slice(0,16).replace(/:/g,'-')+'Z.json','application/json')
 try{localStorage.setItem('bm_export',String(now))}catch{}
 const status=$('#backupStatus');if(status)status.textContent=backupStatus()
}
function backupStatus(){
 let last=0;try{last=Number(localStorage.getItem('bm_export'))}catch{}
 return (last?'Son indirme isteği · '+new Date(last).toLocaleString('tr-TR'):'Henüz yedek istenmedi.')+' Dosyayı iCloud Drive gibi ayrı bir konumda saklayın. Yedek maaş ve profil bilgilerini de içerir.'
}
const hucre=s=>'"'+String(s||'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
const csv=()=>indir('\ufeffbaslangic;sure_sn;kayip_tl;maas;haftalik_saat;durum;not\n'+D.log.map(x=>[new Date(x.bas).toISOString(),x.sn,(x.sn*rate(x)).toFixed(2),x.maas,x.saat,x.geldi?'geldi':'vazgecildi',hucre(x.not)].join(';')).join('\n'),'beklemetre.csv','text/csv');
async function yukle(f){let v=null;try{v=temizle(JSON.parse(await f.text()),true)}catch(e){}
if(!v)return alert('Yedek okunamadı. Kayıtların tarihlerini, çakışmaları ve ücret ayarlarını kontrol edin.');
veriYukle();if(D.aktif)return alert('Önce aktif oturumu bitirin.');
if(!confirm(v.log.length+' kayıt yüklenecek. Mevcut veriler değiştirilsin mi?'))return
if(salt){
 try{localStorage.setItem(ANAHTAR,JSON.stringify(v));salt=false;D=v}catch{return alert('Yedek kaydedilemedi.')}
}else if(!degistir(d=>{if(d.aktif)return false;v.sonNo=Math.max(v.sonNo,d.sonNo);D=v}))return
draw();sayac()}
function sifirla(){if(D.aktif)return alert('Önce aktif oturumu bitirin.');if(confirm('Tüm kayıtlar silinecek. Emin misiniz?')&&confirm('Yerel geçmiş kopyaları korunacak. Devam edilsin mi?')){degistir(d=>{d.log=[]});draw()}}

let vaultConnection, vaultWarning=false
function vault(){
 if(!vaultConnection)vaultConnection=new Promise((resolve,reject)=>{
  const req=indexedDB.open('beklemetre-history',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('history',{autoIncrement:true})
  req.onerror=req.onblocked=()=>reject(Error('storage'))
  req.onsuccess=()=>resolve(req.result)
 }).catch(e=>{vaultConnection=null;throw e})
 return vaultConnection
}
async function historyStore(action,payload){
 const db=await vault()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('history',action==='read'?'readonly':'readwrite')
  const table=tx.objectStore('history'),rows=[]
  tx.oncomplete=()=>resolve(rows)
  tx.onabort=()=>reject(tx.error)
  if(action==='clear'){table.clear();return}
  if(action==='write')table.add(payload)
  const cursor=table.openCursor(null,'prev')
  cursor.onsuccess=()=>{
   const item=cursor.result
   if(!item)return
   if(rows.length>=12){if(action==='write')item.delete()}
   else rows.push({...item.value,key:item.key})
   item.continue()
  }
 })
}
function snapshot(log,label){
 if(!log.length||typeof window==='undefined')return
 const copy=JSON.parse(JSON.stringify(log))
 historyStore('write',{log:copy,time:Date.now(),label}).then(()=>{vaultWarning=false;listHistory()}).catch(()=>{
 if(!vaultWarning)alert('Yerel geçmiş kopyası oluşturulamadı. Profil üzerinden JSON yedeği alın.')
 vaultWarning=true;listHistory()
 })
}
function protectChanges(before,after){
 if(JSON.stringify(before)===JSON.stringify(after))return
 if(before.length&&!after.slice(1).every((x,i)=>JSON.stringify(x)===JSON.stringify(before[i])))snapshot(before,'Değişiklik öncesi')
 else if(before.length&&after.length!==before.length+1)snapshot(before,'Değişiklik öncesi')
 snapshot(after,'Güncel geçmiş')
}
async function listHistory(){
 const root=$('#copies')
 if(!root)return
 try{
 const rows=await historyStore('read')
 root.replaceChildren()
 if(vaultWarning)root.append('Son kopya kaydedilemedi. ')
 if(!rows.length)root.append('Henüz kopya yok.')
 for(const row of rows){
 const btn=document.createElement('button')
 btn.className='mt'
 btn.textContent=new Date(row.time).toLocaleString('tr-TR')+' · '+row.log.length+' kayıt · '+row.label
 btn.onclick=()=>recoverHistory(row)
 root.append(btn)
 }
 }catch{root.textContent='Tarayıcı yerel kopyalara erişemiyor. JSON yedeği kullanın.'}
}
function recoverHistory(row){
 const data=temizle({...bos(),log:row.log},true)
 if(!data)return alert('Bu kopya doğrulanamadı.')
 veriYukle()
 if(D.aktif)return alert('Önce beklemeyi bitirin.')
 if(!confirm(D.log.length+' kayıt yerine '+data.log.length+' kayıt geri yüklenecek. Profil ve ayarlar korunacak. Devam edilsin mi?'))return
 if(salt){
 try{localStorage.setItem(ANAHTAR,JSON.stringify({...D,log:data.log}));salt=false;veriYukle()}catch{return alert('Geri yükleme başarısız.')}
 }else if(!degistir(d=>{if(d.aktif)return false;d.log=data.log}))return
 draw();alert('Bekleme geçmişi geri yüklendi.')
}
