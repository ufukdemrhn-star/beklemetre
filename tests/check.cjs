const fs=require('fs'),path=require('path')
const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8')
const scripts=[...read('index.html').matchAll(/src="(js\/[^"]+)"/g)].slice(0,-1).map(m=>read(m[1])).join('\n').replace(/^document.addEventListener.*$/gm,'')
new Function('require','read','root',scripts+'\n'+fs.readFileSync(__filename,'utf8').split('// TESTS\n')[1])(require,read,path.join(__dirname,'..'))
return
// TESTS
const matchMedia=()=>({matches:true});
const assert=require('assert');
assert(anaEkran().includes("BEKLE"));
assert.equal(tl(rate(D)*3600),"179,49 ₺");
D.log=[{bas:Date.now()-7200000,sn:3600,maas:35000,saat:45,geldi:true}];
for(const k in DONEM){donem=k;const html=analiz();assert(!/NaN|undefined/.test(html));console.log(k,html.length)}
assert(analiz().includes('179,49 ₺'));
for(const f of EKRAN)assert(f().length>0);
D.aktif={bas:Date.now(),maas:35000,saat:45,n:0};assert(aktifEkran().includes("NİHAYET"));
const row={bas:Date.now()-7200000,sn:3600,saat:45,maas:35000}
const dataset={...bos(),log:[row]}
assert(temizle(dataset,true))
for(const x of [{bas:Date.now()+60000},{saat:169},{sn:-1},{maas:0},{sn:9000}])assert.equal(temizle({...dataset,log:[{...row,...x}]},true),null)
assert(!temizle({...dataset,log:[row,{...row,bas:row.bas+3000}]},true))
assert(!temizle({...dataset,aktif:row},true))
for(const [i,a] of A.entries()){assert.equal(A.filter(x=>x[0]*60<=a[0]*60-1).length,i)}
for(const [i,r] of R.entries())assert.equal(rank(r[0]*3600),i)
let raw=JSON.stringify(dataset),fail=true
const localStorage={getItem:()=>raw,setItem:(k,v)=>{if(fail)throw Error();raw=v}},alert=()=>{}
assert(!degistir(d=>d.log=[]));assert.equal(D.log.length,1)
fail=false
const active={...row,bas:Date.now()-301000,n:3,r:0}
raw=JSON.stringify({...dataset,aktif:active})
D={...dataset,aktif:{...active,n:0}}
tick();assert.equal(D.aktif.n,3);assert.equal(queue.length,0)
const document={hidden:true};sayac();assert.equal(sayacNo,undefined)
document.hidden=false;D.aktif=null;sayac();assert.equal(sayacNo,undefined)
console.log('PASS')
assert(anaEkran().includes('Profil ve ayarlar'))
D.aktif=active
assert(aktifEkran().includes('Profil ve ayarlar'))
assert(profilEkran().includes('backupStatus'))
const copies=[]
snapshot=(log,label)=>{if(log.length)copies.push(log)}
protectChanges([row],[])
assert.deepEqual(copies.pop(),[row])
const changed={...row,sn:10}
protectChanges([row],[changed])
assert.deepEqual(copies.splice(0),[[row],[changed]])
protectChanges([row],[row])
assert.equal(copies.length,0)
protectChanges([row],[changed,row])
assert.deepEqual(copies.splice(0),[[changed,row]])
assert(profilEkran().includes('Geçmişi kurtar'))
console.log('History checks passed')
// V15 kariyer, ayarlar, tema kilitleri, geçmişe dönük XP ve oturum sonu
D=bos()
assert.equal(xpInfo().xp,0)
assert.equal(xpInfo().level,1)
assert.equal(xpInfo([{sn:59}]).xp,0)
assert.equal(xpInfo([{sn:300}]).xp,90)
assert.equal(xpInfo([{sn:1800}]).xp,270)
assert.equal(xpInfo([{sn:3600}]).xp,410)
assert.equal(xpInfo([{sn:3600}]).level,3)
assert.equal(xpInfo([{sn:300},{sn:300}]).xp,120)
assert.equal(xpInfo([{sn:1800},{sn:1800}]).parts.milestones,140)
assert.equal(xpAtLevel(2),100)
assert.equal(xpAtLevel(3),250)
assert.equal(xpAtLevel(5),700)
assert.equal(temizle({surum:2,log:[row],maas:35000,saat:45},true).sayacTema,'midnight')
assert.equal(temizle({surum:2,log:[row],maas:35000,saat:45},true).sesSeviyesi,75)
assert.equal(temizle({...bos(),sayacTema:'constructor'}).sayacTema,'midnight')
assert.equal(temizle({...bos(),sayacTema:'royal',sesSeviyesi:45}).sayacTema,'royal')
assert.equal(temizle({...bos(),sayacTema:'royal',sesSeviyesi:45}).sesSeviyesi,45)
D.sayacTema='aurora';assert.equal(effectiveSkin(),'midnight')
D.log=[row];assert.equal(effectiveSkin(),'aurora')
assert.equal(Object.keys(DIAL_SKINS).length,9)
assert(themePanel().includes('Seviye 8'))
assert(levelScene({level:2},xpInfo(),100).includes('Aurora'))
assert(!levelScene({level:2},xpInfo(),100).includes('Royal'))
assert(careerPanel().includes('410 toplam XP'))
assert(anaEkran().includes('Sev. 3'))
assert(!read('js/odul.js').includes('createOscillator'))
assert(!read('js/sesler.js').includes('createOscillator'))
for(const url of Object.values(SOUND_URLS)){
 assert(require('fs').statSync(require('path').join(root,url)).size>2000)
}
raw=JSON.stringify({...bos(),aktif:{bas:Date.now()-1805000,maas:35000,saat:45,n:4,r:1}})
veriYukle()
const events=[]
tick=()=>{}
pop=(h,t)=>events.push({h,t})
draw=()=>{}
D.aktif.n=4
bitir(true)
assert(!D.aktif)
assert.equal(D.log.length,1)
assert.equal(xpInfo().level,3)
assert(events.some(x=>x.t==='rapor'&&x.h.includes('+270 XP')))
assert(events.some(x=>x.t==='seviye'&&x.h.includes('Seviye 1 → 3')))
assert(events.some(x=>x.t==='seviye'&&x.h.includes('Aurora')))
selectSkin('royal');assert.equal(D.sayacTema,'midnight')
selectSkin('ice');assert.equal(D.sayacTema,'ice')
console.log('V15 XP, theme unlock, migration, actual session completion and assets passed')
assert(events.find(e=>e.t==='rapor').h.includes('Fatura kes'))
const sample={...bos(),log:[{...row,sn:2700,geldi:true}]}
assert(issueBill(sample,row.bas))
assert.equal(billData(sample.log[0]).base,'134,62 ₺')
assert.equal(billData(sample.log[0]).price,'179,49 ₺')
assert.equal(billData(sample.log[0]).state,'Nihayet geldi')
const copy=temizle(JSON.parse(JSON.stringify(sample)),true)
assert(issueBill(copy,row.bas));assert.equal(copy.sonNo,1)
assert.deepEqual(billData(copy.log[0]),billData(sample.log[0]))
copy.log.push({...row,bas:row.bas-7200000,geldi:false})
issueBill(copy,copy.log[1].bas)
assert.equal(copy.log[1].sira,2)
assert.equal(billData(copy.log[1]).state,'Vazgeçildi')
assert(detayEkran(copy.log[1]).includes('Faturayı aç'))
console.log('Invoice tests passed')
assert.deepEqual(billAmounts(10000),{base:10000,fees:[2000,2500,4000,6000],subtotal:24500,discount:14700,net:9800,saved:200})
assert.notEqual(copy.log[0].indirim,copy.log[1].indirim)
assert.equal(billData(sample.log[0]).total,'131,93 ₺')
assert.equal(billData(sample.log[0]).saved,'2,69 ₺')
for(let n=0;n<100000;n++){
 const v=billAmounts(n)
 assert(v.saved>=0 && v.net+v.discount===v.subtotal)
}
assert.equal(billPairs.length,4)
for(let i=0;i<4;i++){
 const x={...sample.log[0],bindirme:i}
 const text=billData(x)
 assert.deepEqual(text.feeLabels.slice(2),billPairs[i])
 assert.equal(text.total,'131,93 ₺')
 assert.equal(text.saved,'2,69 ₺')
 assert.equal(temizle({...sample,log:[x]},true).log[0].bindirme,i)
}
assert.notEqual(copy.log[0].bindirme,copy.log[1].bindirme)
assert.deepEqual(billData({...sample.log[0],bindirme:undefined}).feeLabels,['KDV','ÖTV','vize','final'])
console.log('V18 paired fee labels and unchanged calculations passed')
assert.equal(new Set([SOUND_TYPES.kucuk,SOUND_TYPES.terfi,SOUND_TYPES.rekor,SOUND_TYPES.ozel]).size,4)
assert.equal(new Set(Object.values(SOUND_TYPES)).size,Object.keys(SOUND_TYPES).length)
assert.equal(new Set(Object.values(SOUND_URLS)).size,7)
console.log('V18 distinct sound routes passed')
assert.equal(A.length,21);assert.equal(R.length,21);assert.equal(OZ.length,21);
assert.equal(AS.length,A.length);assert.equal(AMB.length,R.length)
for(let i=0;i<R.length;i++){assert(!/undefined|NaN/.test(icon(i)));assert(AMB[i])}
for(let i=0;i<A.length;i++)assert(!/undefined|NaN/.test(anlikIkon(i,96)))
for(const [threshold,name] of [[.25,'Enayi Adayı'],[.75,'Stajyer Mağdur'],[2,'Tescilli Enayi'],[4.5,'Kadrolu Mağdur'],[7,'Bekleme Bakanı']]){
 assert.equal(R[rank(threshold*3600)][1],name)
 assert.notEqual(R[rank(threshold*3600-1)][1],name)
}
const oldActive={...bos(),surum:4,log:[],aktif:{bas:Date.now()-3605000,maas:35000,saat:45,n:6,r:2}}
const migrated=temizle(oldActive,true)
assert.equal(migrated.aktif.n,A.filter(x=>x[0]<=60).length)
assert.equal(R[migrated.aktif.r][1],'Sabırlı Vatandaş')
assert.equal(migrated.aktif.bas,oldActive.aktif.bas)
assert.deepEqual(temizle(migrated,true),migrated)
const sess=(bas,sn,geldi=true)=>({bas,sn,maas:35000,saat:45,geldi})
const t0=new Date(2026,11,20,12,0).getTime()
D={...bos(),log:[sess(t0,600),sess(t0+20*60000,120),sess(t0+864e5,3600)]}
let unlocked=ozelDurum()
for(const k of ['cuzdan','ogle','yine','akillan','dakik'])assert(unlocked[k],k)
assert.equal(unlocked.ogle,t0+600000)
assert.equal(unlocked.yine,t0+20*60000)
assert.equal(unlocked.dakik,t0+22*60000)
D={...bos(),log:[sess(t0,599,false),sess(t0+7200000,59,true)]}
unlocked=ozelDurum()
for(const k of ['cuzdan','ogle','yine','akillan','dakik'])assert(!unlocked[k],k)
D={...bos(),log:[sess(new Date(2026,11,20,23,58).getTime(),240)]}
assert(ozelDurum().akillan)
for(let i=0;i<3;i++){kol=i;const html=koleksiyon();assert(!/undefined|NaN/.test(html));assert(html.includes(' / 21 açık'))}
console.log('V19 15 new rewards, all icons, exact thresholds, historical unlocks and active migration passed')
