function tick(){if(!D.aktif)return;const s=el(),start=D.aktif.bas;
const yeni=A.filter((a,i)=>s>=a[0]*60&&i>=D.aktif.n);if(yeni.length){const target=D.aktif.n+yeni.length;if(!degistir(d=>{if(d.aktif?.bas!==start||d.aktif.n>=target)return false;d.aktif.n=target}))return;const a=yeni[yeni.length-1];pop(yeni.length==1?(a[0]>=60?konfeti():'')+`${anlikIkon(A.indexOf(a),96)}<h1>${a[1]}</h1><p>${a[2]}</p>`:`<h1>Yokluğunuzda ${yeni.length} başarım</h1><div class="halka">${yeni.map(x=>anlikIkon(A.indexOf(x),56)).join('')}</div><p>${yeni.map(x=>x[1]).join(', ')}</p>`,a[0]>=60?'buyuk':'kucuk')}
const top=toplam(),yr=rank(top+s),er=D.aktif.r??rank(top);if(yr>er&&degistir(d=>{if(d.aktif?.bas!==start||d.aktif.r>=yr)return false;d.aktif.r=yr})){const l=R.slice(er+1,yr+1);pop(konfeti()+`${icon(yr,110)}<p>TERFİ ETTİNİZ</p><h1>${R[yr][1]}</h1><p>${l.length>1?l.map(x=>x[1]).join(', '):R[yr][2]}</p>`,'terfi')}
if(D.aktif?.bas!==start)return;const mk=$('#mk');if(mk&&+mk.dataset.e!=evre(s)){mk.dataset.e=evre(s);mk.innerHTML=maskot(evre(s))+`<small>${EAD[evre(s)]}</small>`}
if($('#t'))guncelle(s)}
function basla(){degistir(d=>{if(d.aktif)return false;d.aktif={r:rank(toplam()),bas:Date.now(),maas:d.maas,saat:d.saat,n:0}});draw();sayac()}
function bitir(geldi){if(!D.aktif)return;const id=D.aktif.bas;tick();if(D.aktif?.bas!==id)return draw();const a=D.aktif,sn=el(),beforeXP=xpInfo(),once=ozelDurum(),eskiR=rekorlar(),eskiSeri=seri().en;
if(!degistir(d=>{if(!d.aktif||d.aktif.bas!=a.bas)return false;d.log.unshift({bas:a.bas,sn,maas:a.maas,saat:a.saat,geldi});d.aktif=null}))return draw();
const afterXP=xpInfo(),earned=Math.max(0,afterXP.xp-beforeXP.xp);
pop(`<h1>Oturum raporu</h1><p>${sure(sn)}<br>Ekonomik kayıp: ${tl(sn*rate(a))}<br>${geldi?'Beklenen kişi teşrif etti.':'Oturumdan vazgeçildi.'}</p><div class="xp-gain">+${numberTR(earned)} XP</div>${xpMini(afterXP)}${billButton(a)}`,'rapor');
if(afterXP.level>beforeXP.level)pop(levelScene(beforeXP,afterXP,earned),'seviye');
rekorOdul(eskiR);
const durum=ozelDurum(),yeni=OZ.filter(z=>!once[z[0]]&&durum[z[0]]);if(yeni.length)pop(`<div class="halka">${yeni.map(z=>rozet(z[4],'#d9a520',80)).join('')}</div><h1>${yeni.length>1?yeni.length+' özel başarım':yeni[0][1]}</h1><p>${yeni.map(z=>z[1]+(z[5]?'<br>'+z[5]:'' )).join('<br><br>')}</p>`,'ozel');
for(const[h,ad]of SERI)if(eskiSeri<h&&seri().en>=h)pop(`${alev(h,120)}<h1>${ad}</h1><p>${h} günlük seri tamamlandı.</p>`,'terfi');draw()}
const bul=(d,b)=>d.log.findIndex(x=>x.bas==b);
function sil(b){if(confirm('Bu kayıt silinsin mi?')){degistir(d=>{const i=bul(d,b);if(i<0)return false;d.log.splice(i,1)});draw()}}
function ayar(k,v){v=+v;if(sayi(v,k=='saat'?.1:1,k=='saat'?168:1e8))degistir(d=>{d[k]=v});draw()}
const sesDegis=()=>{degistir(d=>{d.ses=!d.ses});draw()};
