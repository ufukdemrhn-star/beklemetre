const SERI=[[3,'Düzenli Mağdur'],[7,'Haftalık Mesai'],[14,'İstikrarlı Bekleyici'],[30,'Ayın Çalışanı (Seri)'],[60,'Kurumsal Sadakat'],[100,'Adanmışlık'],[365,'Yılın Personeli']];
const gunNo=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
function seri(){const g=gunVeri(),gunler_=Object.keys(g).filter(k=>g[k].sn>=60).map(k=>new Date(k)).sort((a,b)=>a-b),acilis={};let en=0,n=0,once;
for(const d of gunler_){const no=gunNo(d);n=no-once==1?n+1:1;once=no;en=Math.max(en,n);for(const[h]of SERI)if(n>=h&&!acilis[h])acilis[h]=d}
return{en,simdi:once>=gunNo(new Date())-1?n:0,acilis,g}}
const alev=(n,w=56)=>{const k=SERI.filter(x=>n>=x[0]).length,c=['#f08a3c','#f08a3c','#e8c547','#e0484d','#d946ef','#8b5cf6','#22b8cf','#60a5fa'][k];return `<svg class="alev ${n?'':'sonuk'}" width="${w}" height="${w}" viewBox="0 0 48 48"><path d="M24 3c2 10 15 14 15 27a15 15 0 0 1-30 0c0-7 4-11 7-14 0 5 2 7 4 8-1-8 1-15 4-21z" fill="${c}"/><path d="M24 25c5 5 8 8 8 13a8 8 0 0 1-16 0c0-5 4-8 8-13z" fill="#fff3b0"/>${k>3?`<circle cx="24" cy="24" r="22" fill="none" stroke="${c}" stroke-dasharray="3 6"/>`:''}</svg>`};
function seriKart(){const s=seri(),d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);
const hafta=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(a=>{const v=s.g[d.toDateString()]?.sn>=60;d.setDate(d.getDate()+1);return `<div class="${v?'dolu':''}"><i></i>${a}</div>`}).join('');
return `<div class="c"><div class="badge">${alev(s.simdi)}<div><b>Seri: ${s.simdi} gün</b><small>En uzun: ${s.en} gün</small></div></div><div class="hafta">${hafta}</div>${!s.simdi&&s.en?'<small>Bekleme seriniz sona erdi. Nihayet zamanında gelen biri oldu.</small>':''}</div>`}
const REKOR={oturum:['En uzun oturum',sure],para:['En maliyetli oturum',tl],gun:['Bir günde en uzun bekleme',sure],hafta:['Bir haftada en uzun',sure],ay:['Bir ayda en uzun (en çok beklenen ay)',sure],yil:['En çok beklenen yıl',sure],adet:['Bir günde en fazla oturum',v=>v+' oturum'],seri:['En uzun seri',v=>v+' gün']};
function rekorlar(){const r={},koy=(k,v,t)=>{if(v>0&&(!r[k]||v>r[k].v))r[k]={v,t}},top={},adet={};
for(const x of sirali()){koy('oturum',x.sn,new Date(x.bas).toLocaleDateString('tr-TR'));koy('para',x.sn*rate(x),new Date(x.bas).toLocaleDateString('tr-TR'));const k=new Date(x.bas).toLocaleDateString('tr-TR');adet[k]=(adet[k]||0)+1;koy('adet',adet[k],k)}
const ekle=(tur,ad,v)=>{const o=top[tur+ad]=(top[tur+ad]||0)+v;koy(tur,o,ad)};
for(const[k,o]of Object.entries(gunVeri())){const d=new Date(k),p=new Date(d);p.setDate(d.getDate()-(d.getDay()+6)%7);ekle('gun',d.toLocaleDateString('tr-TR'),o.sn);ekle('hafta',p.toLocaleDateString('tr-TR')+' haftası',o.sn);ekle('ay',d.toLocaleDateString('tr-TR',{month:'long',year:'numeric'}),o.sn);ekle('yil',String(d.getFullYear()),o.sn)}
koy('seri',seri().en,'');return r}
const rekorListe=()=>{const r=rekorlar();return Object.entries(REKOR).map(([k,[ad,f]])=>`<div class="c"><small>${ad}</small><b>${r[k]?f(r[k].v):'Henüz yok'}</b><small>${r[k]?.t||''}</small></div>`).join('')};
const seriListe=()=>{const s=seri();return seriKart()+'<div class="kol">'+SERI.map(([h,ad],i)=>`<button class="${s.acilis[h]?'':'lock'}" onclick="seriDetay(${i})">${alev(h)}${ad}</button>`).join('')+'</div>'};
function seriDetay(i){const[h,ad]=SERI[i],t=seri().acilis[h];pop(`${alev(h,110)}<h1>${ad}</h1><p>Koşul: ${h} gün üst üste<br>${t?'Kazanıldı: '+t.toLocaleDateString('tr-TR'):'Henüz kazanılmadı'}</p>`)}
function rekorOdul(once){const r=rekorlar(),y=Object.keys(REKOR).filter(k=>r[k]&&(once[k]?r[k].v>once[k].v:k=='oturum'&&r[k].v>=60));
if(y.length)pop(konfeti()+`<div class="kupa">${rozet(OZ.find(z=>z[0]=='rekor')[4],'#ffc23d',110)}</div><h1>YENİ KİŞİSEL REKOR</h1>${y.map(k=>`<p>${REKOR[k][0]}<br>${once[k]?REKOR[k][1](once[k].v):'İlk kayıt'} → <b>${REKOR[k][1](r[k].v)}</b></p>`).join('')}`,'rekor')}
