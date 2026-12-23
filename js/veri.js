// Tek veri kapısı: doğrulama, taşıma, kayıt, yedek
const ANAHTAR='bm';
const bos=()=>({surum:2,maas:35000,saat:45,ses:true,ad:'',foto:'',tema:'sistem',titresim:true,anim:true,uyari:true,fiyat:{},log:[],aktif:null});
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
const v=bos();if(sayi(d.maas,1,1e8))v.maas=d.maas;if(sayi(d.saat,.1,168))v.saat=d.saat;v.ses=d.ses!==false;for(const k of ['titresim','anim','uyari'])v[k]=d[k]!==false;if(typeof d.ad=='string')v.ad=d.ad.slice(0,30);if(['acik','koyu'].includes(d.tema))v.tema=d.tema;if(typeof d.foto=='string'&&d.foto.length<2e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.foto))v.foto=d.foto;v.fiyat={};for(const k of ['kahve','yemek','benzin'])if(sayi(d.fiyat?.[k],1,1e6))v.fiyat[k]=d.fiyat[k];
v.log=d.log.filter(kayitMi).map(x=>({bas:x.bas,sn:x.sn,maas:x.maas,saat:x.saat,geldi:x.geldi!==false,not:typeof x.not=='string'?x.not.slice(0,300):''}));
const a=d.aktif;if(aktifMi(a))v.aktif={r:sayi(a.r,0,R.length-1)?Math.floor(a.r):undefined,bas:a.bas,maas:a.maas,saat:a.saat,n:sayi(a.n,0,A.length)?Math.floor(a.n):0};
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
function degistir(fn){veriYukle();const once=JSON.stringify(D);if(salt){alert('Kayıt yapılamıyor.');return false}
if(fn(D)===false)return false;
try{localStorage.setItem(ANAHTAR,JSON.stringify(D));return true}catch(e){D=JSON.parse(once);alert('Kayıt yapılamadı. Depolama alanını kontrol edin.');return false}}
function indir(t,ad,tip){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:tip}));a.download=ad;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
const yedek=()=>indir(JSON.stringify(D),'beklemetre-yedek.json','application/json');
const hucre=s=>'"'+String(s||'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
const csv=()=>indir('\ufeffbaslangic;sure_sn;kayip_tl;maas;haftalik_saat;durum;not\n'+D.log.map(x=>[new Date(x.bas).toISOString(),x.sn,(x.sn*rate(x)).toFixed(2),x.maas,x.saat,x.geldi?'geldi':'vazgecildi',hucre(x.not)].join(';')).join('\n'),'beklemetre.csv','text/csv');
async function yukle(f){let v=null;try{v=temizle(JSON.parse(await f.text()),true)}catch(e){}
if(!v)return alert('Yedek okunamadı. Kayıtların tarihlerini, çakışmaları ve ücret ayarlarını kontrol edin.');
veriYukle();if(D.aktif)return alert('Önce aktif oturumu bitirin.');
if(!confirm(v.log.length+' kayıt yüklenecek. Mevcut veriler değiştirilsin mi?'))return
if(salt){
 try{localStorage.setItem(ANAHTAR,JSON.stringify(v));salt=false;D=v}catch{return alert('Yedek kaydedilemedi.')}
}else if(!degistir(d=>{if(d.aktif)return false;D=v}))return
draw();sayac()}
function sifirla(){if(D.aktif)return alert('Önce aktif oturumu bitirin.');if(confirm('Tüm kayıtlar silinecek. Emin misiniz?')&&confirm('Bu işlem geri alınamaz.')){degistir(d=>{d.log=[]});draw()}}
