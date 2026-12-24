// XP is derived from completed history. Import, delete and edit automatically recalculate it.
const XP_RULES=Object.freeze({session:30,milestone:20,rank:50})
function xpAtLevel(level){
 const n=Math.max(0,Math.floor(level)-1)
 return 100*n+25*n*(n-1)
}
function xpInfo(rows=D.log){
 let seconds=0,longest=0,sessionCount=0
 for(const x of rows){
  const s=Math.max(0,Math.floor(x.sn))
  seconds+=s;longest=Math.max(longest,s);if(s>=60)sessionCount++
 }
 const milestones=A.filter(x=>longest>=x[0]*60).length
 const ranks=rank(seconds)
 const parts={sessions:sessionCount*XP_RULES.session,milestones:milestones*XP_RULES.milestone,ranks:ranks*XP_RULES.rank}
 const xp=parts.sessions+parts.milestones+parts.ranks
 let level=1
 while(xp>=xpAtLevel(level+1))level++
 const start=xpAtLevel(level),needed=xpAtLevel(level+1)-start
 return {xp,level,needed,current:xp-start,progress:(xp-start)/needed*100,sessionCount,milestones,ranks,parts}
}
const numberTR=n=>n.toLocaleString('tr-TR')
function xpFrame(info){
 const tone=info.level>=10?'elite':info.level>=5?'advanced':info.level>=3?'silver':'base'
 return `<span class="lv-chip ${tone}">Sev. ${info.level}</span>`
}
function xpMini(info=xpInfo()){
 return `<div class="xp-mini"><div class="xp-track" role="progressbar" aria-label="Seviye ilerlemesi" aria-valuemin="0" aria-valuenow="${info.current}" aria-valuemax="${info.needed}"><i style="width:${info.progress}%"></i></div><small>${numberTR(info.current)}/${numberTR(info.needed)} XP</small></div>`
}
function careerPanel(){
 const x=xpInfo()
 return `<section class="c career-panel" id="career"><div class="career-heading"><span class="level-orb">${x.level}</span><div><h2>Seviye ${x.level}</h2><p>${numberTR(x.xp)} toplam XP</p></div></div>
 <div class="progress-label"><b>Sonraki seviye ${x.level+1}</b><small>${numberTR(x.needed-x.current)} XP kaldı</small></div>
 ${xpMini(x)}
 <details><summary>XP nasıl kazanılır?</summary><dl class="xp-rules"><dt>En az 1 dakikalık kayıt</dt><dd>${XP_RULES.session} XP · ${numberTR(x.parts.sessions)}</dd><dt>İlk kez ulaşılan oturum eşiği</dt><dd>${XP_RULES.milestone} XP · ${numberTR(x.parts.milestones)}</dd><dt>Kazanılan zaman rütbesi</dt><dd>${XP_RULES.rank} XP · ${numberTR(x.parts.ranks)}</dd></dl><small>XP, tamamlanmış geçmişten hesaplanır. Kayıt düzenlenir veya silinirse yeniden hesaplanır. Aktif bekleme bitirildiğinde puanlara eklenir.</small></details>
 </section>`
}
const DIAL_SKINS=Object.freeze({
 midnight:{name:'Midnight',variant:'rings',accent:'#ad9bff',bright:'#d8cbff',dark:'#15112e',face:'#29204d',text:'#faf5ff',level:1},
 classic:{name:'Classic',variant:'analog',accent:'#69edbf',bright:'#c9ffec',dark:'#102823',face:'#1b4a3b',text:'#f0fff8',level:1},
 ice:{name:'Ice',variant:'crystal',accent:'#78d9ff',bright:'#d9f7ff',dark:'#122638',face:'#205b86',text:'#f0fbff',level:1},
 luxury:{name:'Luxury',variant:'roman',accent:'#e9c77d',bright:'#fff0ba',dark:'#241c12',face:'#584426',text:'#fff6df',level:1},
 cyberpunk:{name:'Cyberpunk',variant:'tech',accent:'#ff66d9',bright:'#80fcf5',dark:'#190e2a',face:'#511d61',text:'#fdf1ff',level:1},
 inferno:{name:'Inferno',variant:'pulse',accent:'#ff895f',bright:'#ffcf77',dark:'#301316',face:'#702e21',text:'#fff0e4',level:1},
 aurora:{name:'Aurora',variant:'crystal',accent:'#72fddd',bright:'#e5a1ff',dark:'#0b242c',face:'#25526b',text:'#f0ffff',level:3},
 royal:{name:'Royal',variant:'roman',accent:'#f0cc78',bright:'#bc9fff',dark:'#1c183c',face:'#4b327d',text:'#fff9e6',level:5},
 singularity:{name:'Singularity',variant:'tech',accent:'#a0b5ff',bright:'#e5faff',dark:'#090f24',face:'#302f73',text:'#f0f4ff',level:8}
})
function skinVars(s){return `--dial-accent:${s.accent};--dial-bright:${s.bright};--dial-dark:${s.dark};--dial-face:${s.face};--dial-text:${s.text}`}
function effectiveSkin(level=xpInfo().level){
 const key=D.sayacTema
 return Object.prototype.hasOwnProperty.call(DIAL_SKINS,key)&&DIAL_SKINS[key].level<=level?key:'midnight'
}
function selectSkin(key){
 if(!Object.prototype.hasOwnProperty.call(DIAL_SKINS,key))return
 if(!degistir(d=>{if(xpInfo(d.log).level<DIAL_SKINS[key].level)return false;d.sayacTema=key}))return
 draw()
}
function themePanel(){
 const x=xpInfo(),chosen=effectiveSkin(x.level)
 return `<section class="c theme-panel"><div class="progress-label"><h2>Sayaç teması</h2><small>${DIAL_SKINS[chosen].name}</small></div>
 <div class="skin-grid">${Object.entries(DIAL_SKINS).map(([k,s])=>{
  const locked=x.level<s.level,active=chosen===k
  return `<button type="button" class="skin-tile ${active?'selected':''} ${locked?'skin-locked':''}" aria-pressed="${active}" aria-label="${s.name}${locked?', seviye '+s.level+' gerekli':''}" ${locked?'disabled':`onclick="selectSkin('${k}')"`}>
   <span class="skin-preview" data-variant="${s.variant}" style="${skinVars(s)}"><span class="preview-face">00:32<small>₺96,52</small></span></span>
   <b>${s.name}</b><small>${locked?'🔒 Seviye '+s.level:active?'Seçili':'Kullanılabilir'}</small>
  </button>`
 }).join('')}</div><small>Tema sadece sayaç görünümünü değiştirir. Süre ve tarife aynı kalır.</small></section>`
}
function levelScene(before,after,earned){
 const unlocked=Object.values(DIAL_SKINS).filter(s=>s.level>before.level&&s.level<=after.level)
 return `<div class="level-celebration"><div class="level-orb level-hero">${after.level}</div><p class="level-caps">SEVİYE ATLADIN</p><h1>Seviye ${before.level} → ${after.level}</h1><p class="xp-gain">+${numberTR(earned)} XP</p>${xpMini(after)}
 ${unlocked.length?`<div class="unlock-list"><span>Yeni sayaç teması</span>${unlocked.map(s=>`<div class="unlock-item"><i style="background:linear-gradient(135deg,${s.accent},${s.dark})"></i><b>${s.name}</b><small>Açıldı</small></div>`).join('')}</div>`:''}</div>`
}
