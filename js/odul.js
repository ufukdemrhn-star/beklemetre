let queue=[],ctx;
const SES={kucuk:[660,880],buyuk:[523,659,784,1047],terfi:[392,523,659,784,1047,1319],rekor:[784,784,784,1047,1319],ozel:[880,660,1100]};
function pop(h,t='bilgi'){if(t=='kucuk'&&!D.uyari)return;queue.push({h,t});if(queue.length==1)next()}
function next(){const o=$('#over');if(!queue.length)return o.style.display='none';const{h,t,demo}=queue[0];o.className=t;o.innerHTML=(SES[t]?maskot(9):'')+h+'<button onclick="queue.shift();next()">'+(demo?"Ön izlemeyi kapat":"Tamam")+'</button>';o.style.display='grid';o.scrollTop=0;beep(t);if(D.titresim&&SES[t])navigator.vibrate?.(t=='kucuk'?60:[80,40,120])}
const selam=()=>{const h=new Date().getHours();return h>=5&&h<12?'Günaydın. Zamanınızı verimli kaybetmeye hazır mısınız?':h>=18||h<5?'İyi akşamlar. Bekleme mesainize hoş geldiniz.':'Bekleme sistemleri aktif. Tüm göstergeler hazır.'};
function unlockSound(){
 if(!D.ses)return
 try{const Audio=window.AudioContext||window.webkitAudioContext
 if(Audio){ctx??=new Audio();ctx.resume().catch(()=>{})}}catch{}
}
function beep(t){
 if(!ctx||!D.ses||!SES[t])return
 const start=ctx.currentTime+.02
 SES[t].forEach((f,i)=>{
  const at=start+i*(t==='rekor'?.083:.115),end=at+(i===SES[t].length-1?.68:.31)
  for(const [ratio,volume] of [[1,.083],[2,.014],[.5,.029]]){
   const osc=ctx.createOscillator(),gain=ctx.createGain()
   osc.frequency.value=f*ratio
   gain.gain.setValueAtTime(.0001,at)
   gain.gain.exponentialRampToValueAtTime(volume,at+.014)
   gain.gain.exponentialRampToValueAtTime(.0001,end)
   osc.connect(gain).connect(ctx.destination)
   osc.start(at);osc.stop(end+.01)
  }
 })
}
const effects={kucuk:'Anlık başarım',buyuk:'Büyük başarım',terfi:'Terfi',rekor:'Kişisel rekor',ozel:'Özel başarım'}
function previews(){
 return `<details class="c gallery"><summary>Ödül efektlerini dene</summary><small>Ön izleme kayıtlarını ve rütbeni etkilemez.</small><div class="poses">${Object.entries(effects).map(([key,name])=>`<button onclick="previewReward('${key}')">${name}</button>`).join('')}</div></details>`
}
function previewReward(t){
 const art={kucuk:anlikIkon(0,88),buyuk:anlikIkon(5,98),terfi:icon(13,110),rekor:icon(8,96),ozel:icon(9,96)}
 queue.push({t,h:(['terfi','buyuk','rekor'].includes(t)?konfeti():'')+art[t]+'<h1>'+effects[t]+'</h1><p>Efekt ön izlemesi</p>',demo:true})
 if(queue.length===1)next()
}
