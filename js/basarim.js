const AS_OLD=[O(24,24,10)+'M19 27q5 5 10 0M20 21h.1M28 21h.1','M24 15v9l7 4'+O(24,24,13),O(24,24,12)+'M24 12v12h12',O(24,24,12)+'M24 12v24M24 18h9M24 24h12M24 30h9','M17 31v-9a7 7 0 0 1 14 0v9M14 31h20M22 36h4','M14 20h20v15H14zM20 20v-5h8v5M14 27h20','M13 24h22M29 18l6 6-6 6M13 17v14','M13 15h22v18H13zM19 15v18M29 15v18M13 24h6M29 24h6','M24 36L13 25c-6-8 5-16 11-8 6-8 17 0 11 8z','M13 30a11 11 0 0 1 22 0M10 35h28M24 12v5M13 17l3 3M35 17l-3 3','M9 35l11-18 6 10 4-6 9 14z','M15 37V13h18v24M12 37h24M20 19h2M27 19h2M20 26h2M27 26h2M22 37v-5h4v5','M29 12a13 13 0 1 0 7 22 11 11 0 0 1-7-22z','M13 16h22v20H13zM13 22h22M19 12v7M29 12v7M20 26l8 7M28 26l-8 7',O(21,21,9)+'M28 28l9 9','M9 20l15-7 15 7-15 7zM16 24v8q8 6 16 0v-8M39 20v10'];
const A_NEW_ART={
 1:'M24 10l12 6v11q-4 8-12 11-8-3-12-11V16zM19 23l3 3 7-8',
 3:'M12 16h24v17H24l-8 6v-6h-4zM17 23h14M17 28h8',
 20:'M24 36L12 23q-4-9 5-10 4 0 7 5 4-5 8-5 9 1 5 10zM26 17l-6 9 8 2-4 8',
 75:'M16 35l-5-16q13-12 26 0l-5 16zM13 22h22M20 14l4-4M26 15l4-3M18 28l12 4',
 150:'M12 12h24v24H12zM24 16a6 6 0 1 0 .01 0M16 34q8-13 16 0M8 40h32'
}
const AS=A.map(a=>A_NEW_ART[a[0]]||AS_OLD[A_V18.indexOf(a[0])])
// [anahtar, ad, koşul, gizli, sembol, mizahi mesaj]
const OZ=[['ilk','İlk Mesai','İlk beklemeyi tamamla',0,'M15 38V11h19l-5 6 5 6H15'],['o10','Müdavim','10 oturum tamamla',0,'M15 32V18M21 32V18M27 32V18M33 32V18M11 30l26-12'],['o50','Daimi Müşteri','50 oturum tamamla',0,'M24 10l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z'],['o100','Yüzler Kulübü','100 oturum tamamla',0,'M12 34l-2-18 9 8 5-12 5 12 9-8-2 18z'],['gece','Gece Kuşu','Gece yarısından sonra bekle',1,O(18,20,5)+O(30,20,5)+'M21 28l3 4 3-4M14 31q10 12 20 0'],['erken','Erken Mesai','07.00’den önce beklemeye başla',1,'M14 33a10 10 0 0 1 20 0M9 33h30M24 22V10M18 15l6-6 6 6'],['cift','Çifte Mesai','Aynı gün iki oturum',0,O(19,24,9)+O(29,24,9)],['uclu','Üçleme','Aynı gün üç oturum',1,O(24,17,7)+O(17,30,7)+O(31,30,7)],['k1','Ekonomik Kriz','Toplam 1.000 ₺ kayıp',0,'M19 10v28c10 0 16-6 16-14M13 22l15-7M13 29l15-7'],['k10','Büyük Buhran','Toplam 10.000 ₺ kayıp',0,'M11 14l10 11 6-5 11 14M38 26v8h-8'],['maas','Bir Maaşlık Sabır','Kayıp bir aylık maaşa ulaşsın',0,'M11 17h26v19H11zM11 17l20-6v6M29 26h8'],['pes','Pes Etmedim','Tek oturumda 3 saat bekle',0,'M12 17v14M17 20v8M31 20v8M36 17v14M17 24h14'],['ozgur','Özgürlük','Beklemekten vazgeç',1,'M14 37V11h14v26M24 24h14M33 19l5 5-5 5'],['rekor','Kendi Rekorunu Kır','En uzun beklemeni geç',0,'M17 12h14v9a7 7 0 0 1-14 0zM17 15h-6q0 8 8 8M31 15h6q0 8-8 8M24 28v8M17 37h14'],['ay','Ayın Çalışanı','Bir takvim ayında 30 farklı gün bekle',0,'M24 9l15 8v14l-15 8-15-8V17zM18 24l4 4 8-9'],['yil','Yılın Bekleyicisi','Bir yılda 100 saat bekle',0,'M24 24c-5-9-15-9-15 0s10 9 15 0c5-9 15-9 15 0s-10 9-15 0']];
OZ.push(
 ['cuzdan','Cüzdan Ağlıyor','Toplam 100 ₺ ekonomik kayba ulaş',0,'M10 16h28v20H10zM10 16l22-5v5M28 23h10v7H28zM32 26h.1M21 33q-6 5-2 9','Henüz hiçbir hizmet almadınız ancak ekonomik kaybınız başlamıştır.'],
 ['ogle','Aç Karnına Mesai','12.00–14.00 arasında en az 10 dakika bekle',0,O(24,24,10)+'M8 12v14M5 12v7h6v-7M8 26v12M40 12q-5 5-5 15h5v11','Yemek molanız kurumumuz tarafından iptal edilmiştir.'],
 ['yine','Ulan Yine Mi?','Bir beklemeyi bitirdikten sonraki 1 saat içinde yeniden beklemeye başla',0,'M12 23a12 12 0 1 1 4 10M12 15v8h8M24 17v8l5 3','Yaşanan olaylardan ders çıkarılmadığı tespit edilmiştir.'],
 ['akillan','Akıllanmayan Vatandaş','İki gün üst üste bekle (her gün en az 1 dakika)',0,'M10 15h28v23H10zM10 21h28M17 10v8M31 10v8M15 28l3 3 5-6M26 34l3 3 5-6','Dünkü mağduriyetiniz bugünkü kararlarınızı etkilememiştir.'],
 ['dakik','Şüpheli Dakiklik','Arkadaşınız 1–3 dakika içerisinde gelsin',0,'M24 10l14 5v12q-4 8-14 11-10-3-14-11V15zM24 17v10M24 32h.1','Olağan dışı bir durum tespit edildi. Sistem inceleme başlattı.']
);
const sirali=()=>[...D.log].sort((a,b)=>a.bas-b.bas);
// Açılma anları geçmişten hesaplanır: kayıt silinir ya da düzelirse kendiliğinden güncellenir
function ozelDurum(){const o={},gun={},ay={},yil={};let n=0,para=0,en=0,seriN=0,once=null,prevEnd=null;
for(const x of sirali()){const d=new Date(x.bas),bit=x.bas+x.sn*1000,an=s=>x.bas+Math.ceil(s)*1000,ac=(k,t=bit)=>o[k]||(o[k]=t),k=d.toDateString();
if(prevEnd!==null&&x.bas>=prevEnd&&x.bas-prevEnd<=3600000)ac('yine',x.bas);
prevEnd=bit;
if(x.geldi&&x.sn>=60&&x.sn<=180)ac('dakik');
if(!o.ogle&&x.sn>=600){
 let day=new Date(d.getFullYear(),d.getMonth(),d.getDate());
 while(day.getTime()<bit){
  const noon=new Date(day.getFullYear(),day.getMonth(),day.getDate(),12).getTime(),end=new Date(day.getFullYear(),day.getMonth(),day.getDate(),14).getTime();
  const overlapStart=Math.max(x.bas,noon);
  if(Math.min(bit,end)-overlapStart>=600000){ac('ogle',overlapStart+600000);break}
  day.setDate(day.getDate()+1)
 }
}
n++;ac('ilk');if(n>=10)ac('o10');if(n>=50)ac('o50');if(n>=100)ac('o100');
const gy=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime();
if(d.getHours()<5)ac('gece',x.bas);else if(bit>gy)ac('gece',gy);if(d.getHours()<7)ac('erken',x.bas);
gun[k]=(gun[k]||0)+1;if(gun[k]>=2)ac('cift');if(gun[k]>=3)ac('uclu');
const kayipX=x.sn*rate(x);for(const[key,h]of[['cuzdan',100],['k1',1000],['k10',10000],['maas',x.maas]])if(para+kayipX>=h)ac(key,an((h-para)/rate(x)));para+=kayipX;
if(x.sn>=10800)ac('pes',an(10800));if(!x.geldi)ac('ozgur');if(en&&x.sn>en&&x.sn>=60)ac('rekor',an(en+1));if(x.sn>=60)en=Math.max(en,x.sn);
if(x.sn>=60){const g=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),fark=once==null?0:Math.round((g-once)/864e5);if(once==null||fark){seriN=fark==1?seriN+1:1;once=g}
const m=d.getFullYear()+'-'+d.getMonth();(ay[m]||(ay[m]=new Set())).add(k);if(ay[m].size>=30)ac('ay')}
const y=d.getFullYear(),ilkSn=Math.min(x.sn,(new Date(y+1,0,1)-x.bas)/1000),t=yil[y]||0;if(t+ilkSn>=360000)ac('yil',an(360000-t));yil[y]=t+ilkSn;if(x.sn>ilkSn)yil[y+1]=x.sn-ilkSn}
// Günlük birikim: gece yarısını aşan beklemeler doğru günlere bölünür.
const days=Object.entries(gunVeri()).filter(([,v])=>v.sn>=60).sort((a,b)=>new Date(a[0])-new Date(b[0]));
let lastDay=null;
for(const [key,day] of days){
 const d=new Date(key),dayNo=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5;
 if(lastDay!==null&&dayNo===lastDay+1){
  let accumulated=0;
  for(const [start,duration] of day.kayit.sort((a,b)=>a[0]-b[0])){
   if(accumulated+duration>=60){o.akillan=start+Math.ceil(60-accumulated)*1000;break}
   accumulated+=duration
  }
  break
 }
 lastDay=dayNo
}
return o}
function rutbeAni(i){let t=0;for(const x of sirali()){if(t+x.sn>=R[i][0]*H)return x.bas+Math.max(0,R[i][0]*H-t)*1000;t+=x.sn}if(D.aktif&&t+el()>=R[i][0]*H)return D.aktif.bas+Math.max(0,R[i][0]*H-t)*1000}
const tarih=t=>t?new Date(t).toLocaleString('tr-TR',{dateStyle:'medium',timeStyle:'short'}):'';
const rozet=(yol,c,w=56)=>`<svg width="${w}" height="${w}" viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 2l19 11v22L24 46 5 35V13z" fill="#0e1b2a" stroke="${c}" stroke-width="2"/><path d="${yol}" stroke="${c}" stroke-width="2.3"/></svg>`;
const anlikIkon=(i,w)=>rozet(AS[i],A[i][0]<60?'#35c98a':A[i][0]<240?'#e8c547':A[i][0]<1440?'#f08a3c':'#e879f9',w);
let kol=1;
function koleksiyon(){const sekme='<h1>Başarımlar</h1><div class="kol">'+['Anlık','Rütbeler','Özel','Seri','Rekorlar'].map((a,i)=>`<button class="${i==kol?'sec':''}" onclick="kol=${i};draw()">${a}</button>`).join('')+'</div>';if(kol>2)return sekme+(kol==3?seriListe():rekorListe());const o=ozelDurum(),T=toplam()+(D.aktif?el():0),r=rank(T),mx=Math.max(D.aktif?el():0,...D.log.map(x=>x.sn));
const kutu=(acik,svg,ad,f)=>`<button class="${acik?'':'lock'}" onclick="${f}">${svg}${ad}</button>`;
const liste=[()=>A.map((a,i)=>kutu(mx>=a[0]*60,anlikIkon(i),a[1],`anlikDetay(${i})`)),()=>R.map((x,i)=>kutu(i<=r,icon(i),x[1],`detay(${i})`)),()=>OZ.map((z,i)=>{const gizli=z[3]&&!o[z[0]];return kutu(o[z[0]],rozet(gizli?'M19 19q0-7 6-6 8 3-1 11v4M24 35h.1':z[4],'#d9a520'),gizli?'Gizli':z[1],`ozelDetay(${i})`)})][kol]();
return sekme+`<p>${liste.filter(x=>!x.startsWith('<button class="lock"')).length} / ${liste.length} açık</p><div class="kol">${liste.join('')}</div>`}
function anlikDetay(i){const a=A[i],x=sirali().find(x=>x.sn>=a[0]*60);pop(`${anlikIkon(i,110)}<h1>${a[1]}</h1><p>${a[2]}<br>Koşul: tek oturumda ${a[0]} dakika<br>${x?'İlk kazanım: '+tarih(x.bas+a[0]*6e4):'Henüz kazanılmadı'}</p>`)}
function ozelDetay(i){const z=OZ[i],t=ozelDurum()[z[0]];if(z[3]&&!t)return pop('<h1>Gizli başarım</h1><p>Koşul, kazanılana kadar kurum sırrıdır.</p>');pop(`${rozet(z[4],'#d9a520',110)}<h1>${z[1]}</h1><p>${z[2]}${z[5]?'<br>'+z[5]:''}<br>${t?'Kazanıldı: '+tarih(t):'Henüz kazanılmadı'}</p>`)}
