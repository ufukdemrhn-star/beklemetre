const C='bm-v23';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png','css/stil.css','css/Manrope_400Regular.ttf','css/Manrope_700Bold.ttf','js/icerik.js','js/veri.js','js/motor.js','js/hesap.js','js/rozet.js','js/basarim.js','js/rekor.js','js/maskot.js','js/kariyer.js','js/sesler.js','assets/sounds/small.mp3','assets/sounds/level.mp3','assets/sounds/rank.mp3','assets/sounds/record.mp3','assets/sounds/major.mp3','assets/sounds/special.mp3','assets/sounds/report.mp3','js/odul.js','js/fatura.js','assets/logo.webp','assets/imza.webp','assets/muhur.webp','js/oturum.js','js/analiz.js','js/takvim.js','js/ekran-ana.js','js/gecmis.js','js/profil.js','js/ekranlar.js','js/uygulama.js']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^bm-v[0-9]+$/.test(x)&&x!=C).map(x=>caches.delete(x))))));
// Sabit sürüm dosyalarını birlikte sun; yeni sürüm yeniden açılışta etkinleşir.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  if(hit)return hit;
  if(e.request.mode==='navigate'){const page=await c.match('index.html');if(page)return page}
  return fetch(e.request)
 }))
});
