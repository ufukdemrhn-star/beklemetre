let tg='yil',ty=new Date().getFullYear(),ta=new Date().getMonth();
function rekorGunleri(){let mx=0;const r=new Set();sirali().forEach(x=>{if(x.sn>=60&&x.sn>mx){mx=x.sn;r.add(new Date(x.bas+x.sn*1000-1).toDateString())}});return r}
const renk=s=>!s?'#8884':s<900?'#a7e3b0':s<1800?'#3fae5a':s<3600?'#e8c547':s<7200?'#f08a3c':s<14400?'#e0484d':'#8b5cf6';
function takvim(){const g=gunVeri(),rk=rekorGunleri(),yil=tg=='yil',ilk=new Date(ty,yil?0:ta,1),son=yil?new Date(ty+1,0,1):new Date(ty,ta+1,1),kay=(ilk.getDay()+6)%7;
let h=yil?GUNAD.map((a,i)=>`<small style="grid-area:${i+2}/1">${i%2?'':a}</small>`).join(''):GUNAD.map(a=>`<small>${a}</small>`).join('')+'<i></i>'.repeat(kay),i=kay;
for(let d=new Date(ilk);d<son;d.setDate(d.getDate()+1),i++){const k=d.toDateString(),s=g[k]?g[k].sn:0,sut=Math.floor(i/7)+2;
if(yil&&d.getDate()==1)h+=`<small style="grid-area:1/${sut}">${d.toLocaleDateString('tr-TR',{month:'short'})}</small>`;
h+=`<button style="background:${renk(s)};${yil?`grid-area:${i%7+2}/${sut}`:''}" aria-label="${d.toLocaleDateString('tr-TR')}, ${Math.round(s/60)} dakika" onclick="gunAc('${k}')">${yil?'':d.getDate()}${rk.has(k)?'★':''}</button>`}
const lejant=[['Yok',0],['<15 dk',1],['15–30',900],['30–60',1800],['1–2 sa',3600],['2–4 sa',7200],['4+ sa',14400]].map(([a,s])=>`<span><i style="background:${renk(s)}"></i>${a}</span>`).join('');
return `<h1>Takvim</h1><div class="c"><div class="tk-ust"><button onclick="git(-1)" aria-label="Önceki">‹</button><b>${yil?ty:ilk.toLocaleDateString('tr-TR',{month:'long',year:'numeric'})}</b><button onclick="git(1)" aria-label="Sonraki">›</button></div><div class="${yil?'tk-yil':'tk-ay'}">${h}</div><div class="lejant">${lejant}<span>★ rekor günü</span></div><button onclick="tg=tg=='yil'?'ay':'yil';draw()">${yil?'Aylık görünüm':'Yıllık görünüm'}</button></div>`}
function git(n){if(tg=='yil')ty+=n;else{const d=new Date(ty,ta+n);ty=d.getFullYear();ta=d.getMonth()}draw()}
function gunAc(k){const o=gunVeri()[k];pop(`<h1>${new Date(k).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}</h1><p>${o?`Toplam: ${sure(o.sn)}<br>Kayıp: ${tl(o.tl)}<br><br>${o.kayit.map(([t,p])=>`${new Date(t).toLocaleTimeString('tr-TR')}, ${sure(p)}`).join('<br>')}`:'Bu gün bekleme yok.'}</p>`)}
