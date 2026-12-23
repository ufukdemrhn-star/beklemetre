const evre=s=>[300,900,1800,3600,7200,14400,28800,86400].filter(x=>s>=x).length;
const EAD=['Hazır ve neşeli','Saatine bakıyor','Kahve molasında','Sabırsız','Sinirli','Uyuyakaldı','Yaşlandı','İskelet','Ruhani formda'];
let mascotSequence=0;
function maskot(e){
 const id="glass"+ ++mascotSequence;
 const party=e===9, bone=e===7, ghost=e===8, sleep=e===5;
 const face=bone?'#fff7df':ghost?'#bce9ff':e===4?'#ff8565':'#ffcc59';
 const eyes=sleep||party?'<path d="M54 46q6 7 12 0m12 0q6 7 12 0"/>':
 [60,84].map(x=>`<g class="blink"><circle cx="${x}" cy="45" r="${bone?8:5}" fill="#17283e" stroke="none"/><circle cx="${x+1}" cy="43" r="1.6" fill="white" stroke="none"/></g>`).join('');
 return `<svg class="mas stage${e}" viewBox="0 0 144 144" role="img" aria-label="${EAD[e]||'Kutlama'}" fill="none" stroke="#17283e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
 <defs>
 <radialGradient id="${id}" cx=".32" cy=".2" r=".78"><stop stop-color="#fffce1"/><stop offset=".45" stop-color="${face}"/><stop offset="1" stop-color="${ghost?'#81a6ff':bone?'#c6b9ac':'#ef8436'}"/></radialGradient>
 <linearGradient id="${id}cap" x2="1" y2=".2"><stop stop-color="#353083"/><stop offset=".33" stop-color="#a99cff"/><stop offset=".68" stop-color="#655ae6"/><stop offset="1" stop-color="#37298e"/></linearGradient></defs>
 <ellipse cx="72" cy="135" rx="43" ry="5" fill="#68849c" opacity=".22" stroke="none"/>
 <g class="persona" opacity="${ghost?.72:1}">
 ${ghost?'':'<path d="M57 110v20H45m42-20v20h12" stroke-width="8"/>'}
 <path d="M40 73Q22 81 22 97" stroke-width="7"/><circle cx="22" cy="98" r="8" fill="white"/>
 <path d="M33 18H111Q110 52 87 66Q110 84 111 112H33Q34 84 57 66Q34 52 33 18" fill="url(#${id})"/>
 <path d="M43 27l-1 7" stroke="white" stroke-width="5"/>
 <path d="M31 18H113M31 112H113" stroke-width="14"/><path d="M31 16H113M31 110H113" stroke="url(#${id}cap)" stroke-width="9"/>
 <path d="M31 13h47m-47 94h47" stroke="white" opacity=".5" stroke-width="1.6"/>
 <path d="M55 69Q39 82 37 105h70Q105 82 89 69L72 84Z" fill="#303769" stroke="none"/>
 <path d="M54 73l-7 10 8 2-3 5 15 13m23-30 7 10-8 2 3 5-15 13" stroke="#897dff" stroke-width="2"/>
 <path d="M55 70l17 31 17-31-17 6z" fill="white"/><path d="M72 74l-5 6 3 4-4 12 6 6 6-6-4-12 3-4z" fill="#ed6352" stroke-width="2"/>
 ${bone||ghost?'':'<path d="M51 51h5m32 0h5" stroke="#fc7c57" stroke-width="5" opacity=".65"/>'}
 ${e===1||e===6?'<circle cx="84" cy="45" r="11" fill="#ffffff42" stroke-width="2"/><path d="M95 45q7 15 0 27" stroke-width="1.5"/>':''}
 ${eyes}${e===4?'<path d="M53 32l13 6m12 0 13-6"/>':''}
 <path d="${bone?'M62 57h20m-14-3v6m8-6v6':e>=3&&e<=6?'M65 59q7-7 14 0':e===1?'M66 56h12':'M65 55q7 8 14 0'}"/>
 ${e===6?'<path d="M54 54q7 11 18 5 11 6 18-5-2 19-18 32-16-13-18-32" fill="#fff"/>':''}
 ${sleep?'<text class="steam" x="104" y="39" font-size="21" fill="#599cbb" stroke="none">Zz</text>':''}
 <g class="arm"><path d="M104 77q18 5 20 19" stroke-width="7"/><circle cx="124" cy="96" r="8" fill="white"/>
 ${e===1?'<circle cx="117" cy="84" r="10" fill="white"/><path d="M117 78v6l5 2"/>':e===2?'<path d="M132 79q14 5 0 11M111 76h22v13q-11 10-22 0z" fill="white"/><path class="steam" d="M116 70q6-5 0-9m9 9q6-5 0-9" stroke="#69afbb"/>':''}</g></g></svg>`;
}
function mascotGallery(){
 return `<details class="c gallery"><summary>Maskotun 10 hâli</summary><div id="showcase"></div><div class="poses">${[...EAD,'Kutlama'].map((ad,i)=>`<button type="button" onclick="showPose(${i})">${ad}</button>`).join('')}</div></details>`
}
function showPose(i){
 const label=['Başlangıç','5 dakika','15 dakika','30 dakika','1 saat','2 saat','4 saat','8 saat','24 saat','Ödül zamanı'][i]
 $('#showcase').innerHTML=maskot(i)+'<b>'+label+'</b>';
 document.querySelectorAll('.poses button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)))
}
document.addEventListener('toggle',ev=>{if(ev.target.matches?.('.gallery[open]'))showPose(0)},true)
