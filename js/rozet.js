const HG='M17 13h14M17 35h14M19 13c0 8 10 14 10 22M29 13c0 8-10 14-10 22',O=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const AMB_OLD=[O(24,27,11)+'M24 27v-7M20 11h8M24 11v5',HG,'M24 11l12 5c0 11-5 18-12 21-7-3-12-10-12-21z','M17 12h14l6 10-4 12-9 4-9-4-4-12zM23 18l3 8-5 7',HG+O(24,24,16),
O(24,24,8)+'M24 24v-5M24 24h4M16 22L4 15l4 10-3 1 11 6M32 22l12-7-4 10 3 1-11 6',HG+'M7 17l6 3M41 17l-6 3M7 31l6-3M41 31l-6-3',
'M15 40V23h18v17M11 31h26M16 18l-1-10 5 4 4-6 4 6 5-4-1 10z','M16 7l8 15 8-15'+O(24,31,9)+'M24 26v10M19 31h10',
'M8 29q8-5 16 0 8-5 16 0v10q-8-5-16 0-8-5-16 0zM24 29v10M14 17q10-11 20 0-10 9-20 0z'+O(24,16,2),
'M17 40l15-26'+O(34,11,5)+'M9 12h10M9 24h10M10 12l8 12M18 12l-8 12',
'M20 29l-5 4c-5 4-11-3-6-7l6-5c3-2 5-1 6 0M28 19l5-4c5-4 11 3 6 7l-6 5c-3 2-5 1-6 0M18 11l2 6M30 37l-2-6',
O(24,24,10)+'M24 18v6l5 3M8 9l9 9M40 9l-9 9M8 39l9-9M40 39l-9-9',HG+'M7 33c5 7 36-7 34-17M38 33v8M34 37h8M10 8v6M7 11h6',
'M10 33l-3-19 11 9 6-15 6 15 11-9-3 19zM12 39h24',O(24,17,10)+'M24 17v-6M24 17h5M24 36c-4-7-14-7-14 0s10 7 14 0c4-7 14-7 14 0s-10 7-14 0'];
const RENK_OLD=i=>['#b0773f','#b0773f','#b0773f','#8d8a80','#9aa7b4','#d9a520','#8b5cf6','#d9a520','#d64545','#8b5cf6','#d9a520','#d64545','#d64545','#6366f1','#22b8cf','#e879f9'][i];
const R_NEW_ART={
 .25:'M11 14h26v22H11zM18 14v-4h12v4'+O(19,22,4)+'M14 32q5-8 10 0M27 21h7M27 27h7',
 .75:'M12 12h24v26H12zM17 12V8h14v4'+O(24,20,4)+'M17 31q7-9 14 0M18 34h12',
 2:'M14 30q0-8 4-12v-5a6 6 0 0 1 12 0v5q4 4 4 12zM11 30h26v7H11zM18 23l4 4 8-8',
 4.5:'M10 18h28v19H10zM18 18v-6h12v6M10 26h28M21 24h6v6',
 7:'M15 13q9-7 18 0v18H15zM10 25v12h28V25M15 37v5M33 37v5M18 19h12'
}
const R_NEW_COLOR={.25:'#eeb88b',.75:'#f5a5a1',2:'#c3c7d5',4.5:'#a5cee6',7:'#f0c679'}
const rankArtIndex=i=>{const h=R[i][0],old=R_V18.indexOf(h);return old>=0?old:Math.max(0,R_V18.filter(x=>x<h).length-1)}
const AMB=R.map((r,i)=>R_NEW_ART[r[0]]||AMB_OLD[rankArtIndex(i)])
const RENK=i=>R_NEW_COLOR[R[i][0]]||RENK_OLD(rankArtIndex(i))
let medalSequence=0;
function icon(i,w=56){
 const id='medal'+ ++medalSequence,level=Math.floor(rankArtIndex(i)/4);
 const hue=R_NEW_COLOR[R[i][0]]||['#ffa979','#ffbd78','#ead1a9','#c6daec','#d6efff','#ffd367','#c694ff','#ffcd63','#ff826e','#b69aff','#ffd786','#ff6681','#ff697c','#93a1ff','#67ecff','#e8a6ff'][rankArtIndex(i)];
 const rim=['M24 3a21 21 0 1 1-.01 0','M24 2L45 10V24Q44 38 24 46Q4 38 3 24V10Z','M24 1L44 12V36L24 47 4 36V12Z','M24 1L34 7 44 9 43 20 47 29 37 36 32 44 24 42 16 44 11 36 1 29 5 20 4 9 14 7Z'][level];
 return `<svg class="medal tier${level}" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 48 48" style="color:${hue}" stroke-linejoin="round" stroke-linecap="round">
 <defs><linearGradient id="${id}" x2=".75" y2="1"><stop stop-color="white"/><stop offset=".3" stop-color="${hue}"/><stop offset=".51" stop-color="#534366"/><stop offset=".7" stop-color="${hue}"/><stop offset="1" stop-color="white"/></linearGradient>
 <radialGradient id="${id}bg" cx=".36" cy=".14" r=".9"><stop stop-color="${hue}"/><stop offset=".55" stop-color="#2a2852"/><stop offset="1" stop-color="#0d1026"/></radialGradient></defs>
 <path d="${rim}" fill="url(#${id})" stroke="#191932" stroke-width="1"/>
 <path d="${rim}" transform="translate(3.6 3.6) scale(.85)" fill="url(#${id}bg)" stroke="#161533" stroke-width="1.4"/>
 <path d="${rim}" transform="translate(5 5) scale(.792)" fill="none" stroke="currentColor" stroke-width=".65"/>
 <g transform="translate(6 6) scale(.75)" fill="none"><path d="${AMB[i]}" stroke="#11142e" stroke-width="5"/><path d="${AMB[i]}" stroke="currentColor" stroke-width="2.7"/></g>
 ${level>0?'<path class="glint" d="M37 4l1.5 5.5L44 11l-5.5 1.5L37 18l-1.5-5.5L30 11l5.5-1.5Z" fill="white"/>':''}
 </svg>`
}
const NADIR=i=>['Yaygın','Nadir','Epik','Efsanevi'][Math.floor(rankArtIndex(i)/4)];
function detay(i){pop(`${icon(i,120)}<h1>${R[i][1]}</h1><p>${R[i][2]}<br>Nadirlik: ${NADIR(i)}<br>Koşul: ${R[i][0]<1?Math.round(R[i][0]*60)+' dakika':R[i][0]+' saat'}<br>İlerleme: %${Math.floor(R[i][0]?Math.min(1,(toplam()+(D.aktif?el():0))/(R[i][0]*H))*100:100)}<br>${rutbeAni(i)?'Kazanıldı: '+tarih(rutbeAni(i)):'Henüz kazanılmadı'}</p>`)}
const konfeti=()=>!D.anim||matchMedia('(prefers-reduced-motion:reduce)').matches?'':Array.from({length:46},(_,i)=>`<i class="kf" aria-hidden="true" style="--x:${(Math.random()-.5)*105}vw;--y:${16+Math.random()*32}vh;animation-delay:${Math.random()*.25}s;--spin:${i%2?1:-1};background:${['#ffcf68','#ba9bff','#79f5cb','#ff819e'][i%4]}"></i>`).join('')
