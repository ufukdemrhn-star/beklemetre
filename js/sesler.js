// Özgün kaydedilmiş efektler. Web Audio yalnızca hazır dosyaları oynatır.
const SOUND_URLS={small:"assets/sounds/small.mp3",level:"assets/sounds/level.mp3",rank:"assets/sounds/rank.mp3",record:"assets/sounds/record.mp3",special:"assets/sounds/special.mp3",major:"assets/sounds/major.mp3",report:"assets/sounds/report.mp3"}
const SOUND_TYPES={kucuk:'small',buyuk:'major',terfi:'rank',rekor:'record',ozel:'special',seviye:'level',rapor:'report'}
let rewardAudioContext,playingReward, audioToken=0
const decodedSounds=new Map()
function soundBuffer(key){
 if(decodedSounds.has(key))return decodedSounds.get(key)
 const url=SOUND_URLS[key]
 const pending=(async()=>{
  const bytes=url.startsWith('data:')?Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0)).buffer:await fetch(url).then(r=>{if(!r.ok)throw Error('sound');return r.arrayBuffer()})
  return rewardAudioContext.decodeAudioData(bytes)
 })().catch(e=>{decodedSounds.delete(key);throw e})
 decodedSounds.set(key,pending)
 return pending
}
function unlockSound(){
 if(!D.ses||!D.sesSeviyesi)return
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  rewardAudioContext??=new Audio()
  const p=rewardAudioContext.state==='running'?Promise.resolve():rewardAudioContext.resume()
  p.then(()=>{for(const k of Object.keys(SOUND_URLS))soundBuffer(k).catch(()=>{})}).catch(()=>{})
 }catch{}
}
function stopRewardAudio(){
 audioToken++
 if(playingReward){try{playingReward.stop()}catch{}playingReward=null}
}
async function playRewardSound(type){
 stopRewardAudio()
 const token=audioToken, key=SOUND_TYPES[type],ctx=rewardAudioContext
 if(!key||!D.ses||!D.sesSeviyesi||!ctx||ctx.state!=='running')return
 try{
  const buffer=await soundBuffer(key)
  if(token!==audioToken||!D.ses||!D.sesSeviyesi||ctx.state!=='running')return
  const source=ctx.createBufferSource(),gain=ctx.createGain()
  source.buffer=buffer;gain.gain.value=D.sesSeviyesi/100
  source.connect(gain).connect(ctx.destination)
  playingReward=source;source.onended=()=>{if(playingReward===source)playingReward=null};source.start()
 }catch{}
}
function setSoundVolume(v){
 const n=Number(v)
 if(!Number.isFinite(n)||n<0||n>100)return
 if(degistir(d=>{d.sesSeviyesi=Math.round(n)})){draw();if(!n)stopRewardAudio();else playRewardSound('kucuk')}
}
