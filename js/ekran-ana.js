const KRIZ=[[0,'Normal Bekleme'],[15,'Gecikme Tespit Edildi'],[30,'Operasyonel Aksaklık'],[60,'Kritik Bekleme'],[120,'Ekonomik Kriz'],[240,'Olağanüstü Hal'],[480,'Ulusal Bekleme Krizi']];
const halka=(ic)=>`<div class="halka-kutu themed-dial"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="116" class="dial-bezel"/><circle cx="120" cy="120" r="114" class="tik" pathLength="120"/><circle cx="120" cy="120" r="106" class="dial-inner-rim"/><circle cx="120" cy="120" r="102" class="iz"/><circle id="ilerle" cx="120" cy="120" r="102" class="dolum" pathLength="100"/><circle cx="120" cy="120" r="93" class="dial-face"/><circle cx="120" cy="120" r="86" class="dial-detail" pathLength="12"/></svg><span class="dial-glint" aria-hidden="true"></span>${ic}</div>`;
const yuzde=(a,b,c)=>Math.max(0,Math.min(1,(a-b)/(c-b)))*100;
function rutbeKart(T){const r=rank(T),n=R[r+1],xp=xpInfo();return `<div class="c badge career-rank">${icon(r,56)}<div class="esnek"><div class="rank-line"><b>${R[r][1]}</b>${xpFrame(xp)}</div><div class="cubuk"><i id="rcubuk" style="width:${n?yuzde(T,R[r][0]*H,n[0]*H):100}%"></i></div><small id="rkalan">${n?`${n[1]}: ${sure(n[0]*H-T)} kaldı`:'En yüksek rütbe'}</small>${xpMini(xp)}</div></div>`}
function anaEkran(){const T=toplam(),b=gunVeri()[new Date().toDateString()],rk=Math.max(0,...D.log.map(x=>x.sn));
const days=seri();
return `${barTop(false)}
<div class="welcome">${maskot(0)}<p>${selam()}</p></div>
<div class="dial">${halka('<button id="big" onclick="basla()">'+glyph(8,27)+'BEKLE<small>Oturumu başlat</small></button>')}</div>
<div class="today"><span>Bugün · ${b?sure(b.sn)+' / '+tl(b.tl):'Henüz kayıp yok'}</span><button onclick="tab=2;kol=3;draw()" aria-label="Seri ayrıntıları">${alev(days.simdi,23)}${days.simdi} gün</button></div>
${rutbeKart(T)}
${kartlar([['Toplam süre',sure(T)],['Ekonomik kayıp',tl(kayip())],['Oturum',D.log.length],['Kişisel rekor',sure(rk)]])}`}
function barTop(active){
return `<header>${active?'<h1 id="ciddi"></h1>':'<h1>'+glyph(0,24)+' Beklemetre</h1>'}<button aria-label="Profil ve ayarlar" onclick="tab=4;draw()">${glyph(4,22)}</button></header>`}
function aktifEkran(){return `${barTop(true)}
<div class="dial">${halka('<div class="orta"><span class="dial-live-dot" aria-hidden="true"></span><span id="t"></span><small id="yz"></small></div>')}</div>
<p id="sonraki"></p><div id="tl" class="taksi" role="text"></div>
<small>${tl(rate(D.aktif)*H)} / saat · Başlangıç ${new Date(D.aktif.bas).toLocaleTimeString('tr-TR')}</small>
<div class="live">${mk(el())}<div><p id="rekor"></p><div id="kazanilan" class="serit"></div></div></div>
<div id="rkart"></div>
<div class="finish">${dugme('bitir(true)','NİHAYET GELDİ','ana')}${dugme('bitir(false)','Vazgeçtim','cancel')}</div>`}
// Taksimetre: her rakam kendi makarasında döner
function taksi(kutu,metin){const sablon=metin.replace(/\d/g,'0');if(kutu.dataset.s!=sablon){kutu.dataset.s=sablon;kutu.innerHTML=[...metin].map(c=>/\d/.test(c)?`<span class="makara"><span>${[0,1,2,3,4,5,6,7,8,9].join('<br>')}</span></span>`:`<span>${c}</span>`).join('')}
const m=kutu.querySelectorAll('.makara>span');[...metin.replace(/\D/g,'')].forEach((d,i)=>m[i].style.transform=`translateY(${-d*1.2}em)`);kutu.setAttribute('aria-label',metin)}
function guncelle(s){const k=KRIZ.filter(x=>s>=x[0]*60).length-1,n=A[D.aktif.n],once=D.aktif.n?A[D.aktif.n-1][0]*60:0,p=n?yuzde(s,once,n[0]*60):100,t=$('#t');
if(Date.now()<D.aktif.bas){$('#ciddi').textContent='Cihaz saati geri alınmış';return}
if(document.body.dataset.kriz!=k){document.body.dataset.kriz=k;$('#ciddi').textContent=KRIZ[k][1];if(D.anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#ciddi').animate?.([{opacity:.25,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})}
t.textContent=sure(s);t.style.fontSize=sure(s).length>8?'32px':'40px';
$('#ilerle').style.strokeDashoffset=100-p;$('#yz').textContent=`%${Math.floor(p)}`;
$('#sonraki').textContent=n?`${n[1]} başarımına ${sure(n[0]*60-s)}`:'Tüm anlık başarımlar açıldı.';
taksi($('#tl'),tl(s*rate(D.aktif)));
const rk=Math.max(0,...D.log.map(x=>x.sn));$('#rekor').textContent=!rk?'İlk beklemeniz başlangıç rekoru olacak.':s<=rk?`Kişisel rekorunuza ${sure(rk-s)} kaldı.`:'Kişisel rekor aşıldı.';
const kz=$('#kazanilan');if(kz.dataset.n!=D.aktif.n){kz.dataset.n=D.aktif.n;kz.innerHTML=A.slice(0,D.aktif.n).map((a,i)=>anlikIkon(i,44)).join('')}
const T=toplam()+s,r=rank(T),box=$('#rkart'),nxt=R[r+1];
if(box.dataset.rank!=r){box.dataset.rank=r;box.innerHTML=rutbeKart(T)}
else if(nxt){$('#rcubuk').style.width=yuzde(T,R[r][0]*H,nxt[0]*H)+'%';$('#rkalan').textContent=nxt[1]+' · '+sure(nxt[0]*H-T)+' kaldı'}}
