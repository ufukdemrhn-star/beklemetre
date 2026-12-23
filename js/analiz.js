let donem='hafta';
const DONEM={gun:'Günlük',hafta:'Haftalık',ay:'Aylık',yil:'Yıllık',tum:'Tümü'};
const GUNAD=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
function aralik(k,geri=0){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),g=n.getDate(),p=g-(n.getDay()+6)%7;
const f={gun:i=>new Date(y,m,g-i),hafta:i=>new Date(y,m,p-7*i),ay:i=>new Date(y,m-i,1),yil:i=>new Date(y-i,0,1)}[k];
return f?[+f(geri),+f(geri-1)]:[0,Date.now()+1]}
// Oturumları döneme göre kırpar; kayıp kırpılan süre üzerinden hesaplanır
const dilim=([a,b])=>D.log.map(x=>{const t=Math.max(a,x.bas),s=Math.min(b,x.bas+x.sn*1000);return{x,t,sn:(s-t)/1000,tl:(s-t)/1000*rate(x)}}).filter(o=>o.sn>0);
const topla=(l,k)=>l.reduce((a,o)=>a+o[k],0);
function saatlik(l){const p=[];for(const o of l){let t=o.t;const son=t+o.sn*1000;while(t<son){const b=Math.min(son,new Date(t).setMinutes(60,0,0));p.push({t,sn:(b-t)/1000,tl:(b-t)/1000*rate(o.x)});t=b}}return p}
function kovalar(parca){const[a]=aralik(donem),d=new Date(a),ay=t=>new Date(t).getFullYear()*12+new Date(t).getMonth();
if(donem=='gun')return[[...Array(24).keys()].map(String),t=>new Date(t).getHours()];
if(donem=='hafta')return[GUNAD,t=>(new Date(t).getDay()+6)%7];
if(donem=='ay')return[[...Array(new Date(d.getFullYear(),d.getMonth()+1,0).getDate())].map((_,i)=>String(i+1)),t=>new Date(t).getDate()-1];
const ilk=donem=='yil'?ay(a):Math.min(...parca.map(p=>ay(p.t))),n=donem=='yil'?12:ay(Date.now())-ilk+1;
return[[...Array(n)].map((_,i)=>new Date(Math.floor((ilk+i)/12),(ilk+i)%12).toLocaleDateString('tr-TR',{month:'short',year:donem=='tum'?'2-digit':undefined})),t=>ay(t)-ilk]}
const dagit=(p,n,f,k='sn')=>p.reduce((v,o)=>(v[f(o.t)]+=o[k],v),Array(n).fill(0));
function pointPick(btn){
 const root=btn.closest('.plot');
 root.querySelectorAll('[aria-pressed=true]').forEach(el=>el.setAttribute('aria-pressed','false'));
 btn.setAttribute('aria-pressed','true');
 root.querySelector('output').textContent=btn.getAttribute('aria-label')
}
function cubuk(ad,labels,v){
 const max=Math.max(...v), peak=v.indexOf(max);
 return `<section class="c plot"><b>${glyph(3,18)} ${ad}</b><output>${max?labels[peak]+' · '+sure(max):'Kayıt yok'}</output>
 <div class="columns">${v.map((x,i)=>`<button aria-pressed="${i===peak}" aria-label="${labels[i]} · ${sure(x)}" onclick="pointPick(this)"><i style="height:${max?100*x/max:0}px;animation-delay:${Math.min(i,14)*25}ms"></i>${labels[i]}</button>`).join('')}</div></section>`
}
function cizgi(v,labels){
 let sum=0;
 const ys=v.map(x=>sum+=x),w=Math.max(300,v.length*42),dx=(w-20)/v.length;
 const pts=ys.map((y,i)=>[10+dx*(i+1),115-100*y/(sum||1)]);
 const path='M10 115 '+pts.map(([x,y])=>'L'+x+' '+y).join(' ');
 return `<section class="c plot"><b>${glyph(9,18)} Birikimli ekonomik kayıp</b><output>${tl(sum)}</output>
 <div class="scroll"><div style="min-width:${w}px;position:relative"><svg width="100%" style="display:block" viewBox="0 0 ${w} 140">
 <defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
 <path d="${path}V115Z" fill="url(#area)"/><path class="trace" pathLength="1" d="${path}" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
 ${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3" fill="var(--card)" stroke="currentColor" stroke-width="2"/><text x="${x-4}" y="134" text-anchor="middle" font-size="10" fill="var(--mut)">${labels[i]}</text>`).join('')}</svg>
 <div class="targets" style="inset:0 ${(10-dx/2)*100/w}% 0 ${(10+dx/2)*100/w}%">${ys.map((x,i)=>`<button aria-label="${labels[i]} · ${tl(x)}" onclick="pointPick(this)"></button>`).join('')}</div></div></div></section>`
}
function kiyas(sn,para){if(donem=='tum')return'';const l=dilim(aralik(donem,1)),os=topla(l,'sn'),op=topla(l,'tl'),y=(a,b,ad)=>b?`${ad}: önceki döneme göre %${Math.round(Math.abs(a-b)/b*100)} ${a>=b?'artış':'azalış'}.`:`${ad}: önceki dönemde kayıt yok, yüzde hesaplanmadı.`;
return `<div class="c"><small>Karşılaştırma</small><p>${y(sn,os,'Süre')}<br>${y(para,op,'Kayıp')}</p></div>`}
const say=(v,o=1)=>`<span data-say="${v}" data-o="${o}">${v.toLocaleString('tr-TR',{maximumFractionDigits:o})}</span>`;
function canlandir(){if(!D.anim||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const l=document.querySelectorAll('[data-say]'),t0=performance.now();
const adim=t=>{const p=Math.max(0,Math.min(1,(t-t0)/700));l.forEach(e=>e.textContent=(e.dataset.say*p).toLocaleString('tr-TR',{maximumFractionDigits:+e.dataset.o}));if(p<1)requestAnimationFrame(adim)};requestAnimationFrame(adim)}
function hayat(){const sn=toplam(),h=sn/H,para=kayip(),yil=new Date().getFullYear(),ys=topla(dilim(aralik('yil')),'sn'),f=D.fiyat||{};
const fiyat=[['kahve','Kahve'],['yemek','Yemek'],['benzin','Litre benzin']];
return '<h1>Kaybedilen hayat</h1>'+kartlar([['🎬 İki saatlik film',say(h/2)],['📺 Bir saatlik dizi bölümü',say(h)],['😴 Sekiz saatlik uyku',say(h/8)],['💼 Tam iş günü',say(h/8)],['🏋️ Bir saatlik antrenman',say(h)],['🍽️ Yarım saatlik yemek',say(h*2)],['🚶 Yürüyüş (km)',say(h*5)],['Gün',say(h/24,3)],['Hafta',say(h/168,3)],['Ay',say(h/730.5,3)],['Yıl',say(h/8766,4)],[yil+' yılının payı','%'+say(ys/((new Date(yil+1,0)-new Date(yil,0))/1000)*100,3)]])+
(ys>=604800?`<p>${yil} sizin için 52 değil, ${52-Math.floor(ys/604800)} haftadan oluşuyor.</p>`:'')+
`<div class="c"><small>Kayıpla alınabilecekler (fiyatı siz girin)</small>${fiyat.map(([k,ad])=>`<label>${ad} fiyatı (₺)<input type="number" min="1" value="${f[k]||''}" onchange="fiyatAyar('${k}',this.value)">${f[k]?`<b>${Math.floor(para/f[k])} adet</b>`:''}</label>`).join('')}</div><p><b>Ancak siz beklemeyi tercih ettiniz.</b></p>`}
function fiyatAyar(k,v){v=+v;if(sayi(v,1,1e6))degistir(d=>{d.fiyat={...d.fiyat,[k]:v}});draw()}
function analiz(){if(!D.log.length)return '<h1>Analiz</h1><div class="c">Rapor için en az bir tamamlanmış bekleme gerekiyor.</div>';
const sekme=`<h1>Analiz</h1><div class="filtre">${Object.entries(DONEM).map(([k,a])=>`<button class="${k==donem?'sec':''}" onclick="donem='${k}';draw()">${a}</button>`).join('')}</div>`;
const l=dilim(aralik(donem)),sn=topla(l,'sn'),para=topla(l,'tl');setTimeout(canlandir);
if(!l.length)return sekme+'<div class="c">Bu dönemde bekleme yok. Kurum şaşkın.</div>'+kiyas(0,0)+hayat();
const p=saatlik(l),[et,f]=kovalar(p),v=dagit(p,et.length,f),hg=dagit(p,7,t=>(new Date(t).getDay()+6)%7),st=dagit(p,24,t=>new Date(t).getHours()),tepe=a=>a.indexOf(Math.max(...a));
const ilk=Math.min(...D.log.map(x=>x.bas)),gun=Math.max(1,(Date.now()-ilk)/864e5),s=seri(),ozel=Object.keys(ozelDurum()).filter(k=>OZ.some(z=>z[0]==k)).length,anlik=A.filter(a=>D.log.some(x=>x.sn>=a[0]*60)).length;
return sekme+cubuk("Bekleme süresi",et,v)+kartlar([['Toplam süre',sure(sn)],['Ekonomik kayıp',tl(para)],['Oturum',l.length],['Ortalama',sure(sn/l.length)],['En uzun',sure(Math.max(...l.map(o=>o.sn)))],['En kısa',sure(Math.min(...l.map(o=>o.sn)))],['En maliyetli',tl(Math.max(...l.map(o=>o.tl)))],['Tamamlanan / vazgeçilen',`${l.filter(o=>o.x.geldi).length} / ${l.filter(o=>!o.x.geldi).length}`],['En çok beklenen gün',GUNAD[tepe(hg)]],['En yoğun saat',`${tepe(st)}:00–${tepe(st)+1}:00`]])+kiyas(sn,para)+cizgi(dagit(p,et.length,f,'tl'),et)+cubuk('Haftanın günleri',GUNAD,hg)+cubuk('Günün saatleri',[...Array(24).keys()],st)+
'<h1>Kariyer geneli</h1>'+kartlar([['Günlük ortalama',sure(toplam()/gun)],['Haftalık ortalama',sure(toplam()/Math.max(1,gun/7))],['Aylık ortalama',sure(toplam()/Math.max(1,gun/30.44))],['Başarım (anlık + özel)',anlik+ozel],['Açılan rozet',rank(toplam())+1+Object.keys(s.acilis).length],['Seri / en uzun',`${s.simdi} / ${s.en} gün`]])+hayat()}
