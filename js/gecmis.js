let secili=null,ara='',sirala='yeni',zamanF='tum';
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const yerel=t=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,19);
const sec=(deger,liste,f)=>`<select onchange="${f}">${liste.map(([k,a])=>`<option value="${k}" ${k==deger?'selected':''}>${a}</option>`).join('')}</select>`;
const SIRA={yeni:(a,b)=>b.bas-a.bas,eski:(a,b)=>a.bas-b.bas,uzun:(a,b)=>b.sn-a.sn,kisa:(a,b)=>a.sn-b.sn,pahali:(a,b)=>b.sn*rate(b)-a.sn*rate(a)};
function liste(){const[a,b]=aralik(zamanF),q=ara.toLocaleLowerCase('tr');
const l=D.log.filter(x=>x.bas>=a&&x.bas<b&&(!q||`${new Date(x.bas).toLocaleString('tr-TR',{dateStyle:'long',timeStyle:'short'})} ${x.not||''} ${x.geldi?'geldi':'vazgeçildi'}`.toLocaleLowerCase('tr').includes(q))).sort(SIRA[sirala]);
return l.map(x=>`<button class="c" onclick="secili=${x.bas};draw()"><small>${tarih(x.bas)} · ${x.geldi?'Geldi':'Vazgeçildi'}</small><b>${sure(x.sn)} · ${tl(x.sn*rate(x))}</b>${x.not?`<small>📝 ${esc(x.not)}</small>`:''}</button>`).join('')||'<div class="c">Bu ölçütlere uyan kayıt yok.</div>'}
function gecmisEkran(){const x=D.log.find(o=>o.bas==secili);if(x)return detayEkran(x);
return `<h1>Beklemelerim</h1><input type="search" placeholder="Tarih ya da not ara" value="${esc(ara)}" oninput="ara=this.value;$('#liste').innerHTML=liste()"><div class="g">${sec(zamanF,Object.entries(DONEM),'zamanF=this.value;draw()')}${sec(sirala,[['yeni','En yeni'],['eski','En eski'],['uzun','En uzun'],['kisa','En kısa'],['pahali','En maliyetli']],'sirala=this.value;draw()')}</div><div id="liste">${liste()}</div>`}
function detayEkran(x){const once=D.log.filter(o=>o.bas<x.bas),rk=[['en uzun oturum',o=>o.sn],['en maliyetli oturum',o=>o.sn*rate(o)]].filter(([,f])=>x.sn>=60&&f(x)>Math.max(0,...once.map(f))).map(r=>r[0]),bit=x.bas+x.sn*1000;
return `<button onclick="secili=null;draw()">‹ Listeye dön</button><h1>Oturum raporu</h1>${kartlar([['Süre',sure(x.sn)],['Ekonomik kayıp',tl(x.sn*rate(x))],['Maaş',tl(x.maas)],['Haftalık çalışma',x.saat+' saat'],['Durum',x.geldi?'Tamamlandı':'Vazgeçildi'],['Kırılan rekor',rk.join(', ')||'Yok']])}<div class="c"><small>Başarımlar</small><div class="serit">${A.map((a,i)=>x.sn>=a[0]*60?anlikIkon(i,40):'').join('')||'Yok'}</div></div><div class="c"><label>Başlangıç<input id="eb" type="datetime-local" step="1" value="${yerel(x.bas)}" onchange="bagla('b')"></label><label>Bitiş<input id="es" type="datetime-local" step="1" value="${yerel(bit)}" onchange="bagla('s')"></label><label>Süre (SS:DD:SN)<input id="ed" value="${sure(x.sn)}" onchange="bagla('d')"></label><label>Kişisel not<input id="en" maxlength="300" value="${esc(x.not||'')}"></label>${dugme('kaydet()','Değişiklikleri kaydet')}${dugme(`sil(${x.bas});secili=null;draw()`,'Kaydı sil')}</div>`}
const okuSure=v=>{const m=/^(\d{1,5}):([0-5]\d):([0-5]\d)$/.exec(v);return m?m[1]*3600+m[2]*60+ +m[3]:NaN};
// Başlangıç, bitiş ve süre birbirine bağlı: çelişki oluşamaz
function bagla(k){const b=+new Date($('#eb').value),s=+new Date($('#es').value);if(k=='s'){if(s>=b)$('#ed').value=sure((s-b)/1000)}else{const d=okuSure($('#ed').value);if(d>=0&&b)$('#es').value=yerel(b+d*1000)}}
function kaydet(){const eski=secili,x=D.log.find(o=>o.bas==eski),ham=+new Date($('#eb').value),bas=$('#eb').value==yerel(eski)?eski:ham,sn=okuSure($('#ed').value),son=bas+sn*1000,not=$('#en').value.slice(0,300);
if(!x||!zaman(bas)||!(sn>=0)||Math.abs(new Date($('#es').value)-son)>1000)return alert('Başlangıç, bitiş ve süre geçerli ve tutarlı olmalı.');
const degisti=bas!=eski||sn!=x.sn;
if(degisti&&(son>Date.now()+1000||(D.aktif&&son>D.aktif.bas)||D.log.some(o=>o.bas!=eski&&(o.bas==bas||(bas<o.bas+o.sn*1000&&son>o.bas)))))return alert('Bu aralık geleceğe taşıyor ya da başka bir oturumla çakışıyor.');
if(degistir(d=>{const o=d.log.find(o=>o.bas==eski);if(!o)return false;Object.assign(o,{bas,sn,not});d.log.sort((a,b)=>b.bas-a.bas)})){secili=bas;alert('Kayıt güncellendi.')}draw()}
