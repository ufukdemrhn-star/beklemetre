let queue=[],rewardFocus=null,rewardClosing=false;
const effects={kucuk:'Anlık başarım',buyuk:'Büyük başarım',terfi:'Terfi',rekor:'Kişisel rekor',ozel:'Özel başarım',seviye:'Seviye atlama',rapor:'Oturum raporu'}
const motionOn=()=>D.anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches
function pop(h,t='bilgi'){if(t==='kucuk'&&!D.uyari)return;queue.push({h,t});if(queue.length===1&&!rewardClosing)next()}
function rewardArt(t){
 const big=['buyuk','terfi','rekor','ozel','seviye'].includes(t)
 if(!big)return ''
 return '<div class="ceremony" aria-hidden="true"><i class="orbit-ring r1"></i><i class="orbit-ring r2"></i><i class="orbit-ring r3"></i><i class="reward-flare"></i>'+Array.from({length:32},(_,i)=>{
  const angle=i*Math.PI*2/32,r=95+(i*29%125)
  return '<i class="spark" style="--dx:'+Math.round(Math.cos(angle)*r)+'px;--dy:'+Math.round(Math.sin(angle)*r)+'px;--delay:'+i%6*.025+'s;--spin:'+(i%2?1:-1)+';--spark:'+['var(--shine)','#fff','#c8baff','#ffce79'][i%4]+'"></i>'
 }).join('')+'</div>'
}
function next(){
 rewardClosing=false
 const o=$('#over'),m=$('#m'),nav=$('#n')
 stopRewardAudio()
 if(!queue.length){o.style.display='none';o.innerHTML='';m.inert=false;nav.inert=false;if(rewardFocus?.isConnected)rewardFocus.focus({preventScroll:true});rewardFocus=null;return}
 const {h,t,demo}=queue[0]
 if(!rewardFocus)rewardFocus=document.activeElement
 m.inert=true;nav.inert=true
 o.className='reward '+t;o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',effects[t]||'Bilgi')
 o.innerHTML=rewardArt(t)+'<div class="reward-sheet"><div class="reward-body">'+h+'</div><button id="reward-close" onclick="closeReward()">'+(demo?'Ön izlemeyi kapat':'Kayda geçti')+'</button></div>'
 o.querySelectorAll('.kf').forEach(n=>n.remove())
 o.style.display='grid';o.scrollTop=0
 $('#reward-close').focus({preventScroll:true})
 playRewardSound(t)
 if(D.titresim&&effects[t])navigator.vibrate?.(t==='kucuk'||t==='rapor'?45:[80,45,120])
}
function closeReward(){
 if(rewardClosing||!queue.length)return
 rewardClosing=true;stopRewardAudio()
 const o=$('#over'),b=$('#reward-close')
 if(b)b.disabled=true
 const finish=()=>{queue.shift();next()}
 if(motionOn()){o.classList.add('reward-out');setTimeout(finish,150)}else finish()
}
document.addEventListener('keydown',e=>{if($('#billDialog'))return;if(queue.length&&e.key==='Escape'){e.preventDefault();closeReward()}else if(queue.length&&e.key==='Tab'){e.preventDefault();const btn=$('#over .bill-btn');(btn&&document.activeElement!==btn?btn:$('#reward-close'))?.focus()}})
const selam=()=>{const h=new Date().getHours();return h>=5&&h<12?'Günaydın. Zamanınızı verimli kaybetmeye hazır mısınız?':h>=18||h<5?'İyi akşamlar. Bekleme mesainize hoş geldiniz.':'Bekleme sistemleri aktif. Tüm göstergeler hazır.'};
function previews(){
 return `<details class="c gallery"><summary>Ödül efektlerini dene</summary><small>Sesleri ve sahneleri kayıtlarını değiştirmeden ön izle.</small><div class="poses">${Object.entries(effects).map(([key,name])=>`<button onclick="previewReward('${key}')">${name}</button>`).join('')}</div></details>`
}
function previewReward(t){
 const art={kucuk:anlikIkon(0,88),buyuk:anlikIkon(A.findIndex(x=>x[0]===60),98),terfi:icon(R.findIndex(x=>x[0]===7),110),rekor:rozet(OZ.find(z=>z[0]==='rekor')[4],'#ffcf68',96),ozel:rozet(OZ.find(z=>z[0]==='cuzdan')[4],'#d9a520',96)}
 if(!effects[t])return
 let h=t==='seviye'?levelScene({level:2},{level:3,current:30,needed:200,progress:15},40):t==='rapor'?'<h1>Oturum raporu</h1><p>00:30:00 · 89,74 ₺</p><div class="xp-gain">+160 XP</div>':art[t]+'<h1>'+effects[t]+'</h1><p>Efekt ön izlemesi</p>'
 queue.push({t,h,demo:true})
 if(queue.length===1&&!rewardClosing)next()
}
