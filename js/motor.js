// Sayaç ve kayıp motoru: süre her zaman başlangıç zaman damgasından hesaplanır
const H=3600;
const aylikSaat=haftalik=>haftalik*52/12;
const rate=x=>x.maas/aylikSaat(x.saat)/H; // ₺/sn, ara yuvarlama yok
const gecen=(bas,simdi=Date.now())=>Math.max(0,Math.floor((simdi-bas)/1000));
const el=()=>gecen(D.aktif.bas);
const tl=v=>v.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₺';
const sure=s=>[s/H,s/60%60,s%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
let sayacNo;
// Tek döngü: her adım oturumun tam saniyesine hizalanır, gecikme birikmez
function sayac(){clearTimeout(sayacNo);if(document.hidden||!D.aktif)return;tick();
sayacNo=setTimeout(sayac,D.aktif?1010-(((Date.now()-D.aktif.bas)%1000)+1000)%1000:1000)}
