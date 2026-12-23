veriYukle();draw();sayac();
if(D.log.length)historyStore("read").then(rows=>{if(!rows.length)snapshot(D.log,"İlk kopya")}).catch(()=>{vaultWarning=true})
for(const o of ['pageshow','focus'])addEventListener(o,()=>{if(!document.hidden){veriYukle();draw();sayac()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){veriYukle();draw()}sayac()})
addEventListener('storage',e=>{if(e.key==ANAHTAR||e.key===null){veriYukle();draw();sayac()}});
for(const event of ["pointerdown","keydown"])document.addEventListener(event,unlockSound)
document.body.insertAdjacentHTML('beforeend',`<div id="splash">${maskot(0)}<h1>Beklemetre</h1><p style="color:#cdd8e4">${selam()}</p></div>`);
setTimeout(()=>{const s=$('#splash');s.style.opacity=0;setTimeout(()=>s.remove(),400)},1800);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
