const fs=require('fs'),path=require('path')
const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8')
const scripts=[...read('index.html').matchAll(/src="(js\/[^"]+)"/g)].slice(0,-1).map(m=>read(m[1])).join('\n').replace(/^document.addEventListener.*$/gm,'')
new Function('require',scripts+'\n'+fs.readFileSync(__filename,'utf8').split('// TESTS\n')[1])(require)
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
const active={...row,bas:Date.now()-301000,n:1,r:0}
raw=JSON.stringify({...dataset,aktif:active})
D={...dataset,aktif:{...active,n:0}}
tick();assert.equal(D.aktif.n,1);assert.equal(queue.length,0)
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
