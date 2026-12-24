let tab=0;
const IK=[
'M12 4a9 9 0 1 1-9 9 9 9 0 0 1 9-9M10 1h4M12 13l4-4',
'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
'M6 3h12v7a6 6 0 0 1-12 0zM6 5H2q0 7 4 7m12-7h4q0 7-4 7M12 16v5M7 21h10',
'M3 3v15q0 3 3 3h15M8 15v-4m5 4V5m5 10V8',
'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 5 0 0 1 16 0v2z',
'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0m5 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
'M8 3v18q11 0 11-10M4 10l11-4M4 14l11-4',
'M3 6h18M3 12h18M3 18h12',
'M8 5v14l12-7z',
'M3 16l6-6 4 4 8-9M15 5h6v6',
'M4 3h16v18H4zM4 8h16M8 3v18M16 3v18M4 16h16',
'M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12',
'M3 7h18v14H3zM8 7V4h8v3M3 12h18M12 11v3',
'M2 12h20M5 6v12M9 8v8m6-8v8m4-10v12',
'M5 3v7q3 4 6 0V3M8 3v18M19 21V3q-5 4-4 10h4',
'M14 4a1 1 0 1 1 0 .1M6 12l3-4 4-1 3 5h4M13 7l-3 8 5 2v5M10 15l-5 6']
const glyph=(i,w=21)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${IK[i]}"/></svg>`
const kartlar=a=>`<div class="g">${a.map(([label,val])=>{
 const keys=['film','dizi','uyku','iş günü','antrenman','yemek','Yürüyüş'],j=keys.findIndex(x=>label.includes(x));
 const i=j>=0?[10,10,11,12,13,14,15][j]:/kayıp|maliyet/.test(label)?6:/rekor|rozet|Başarım/.test(label)?2:/Oturum/.test(label)?7:/ortalama|Seri/.test(label)?3:0;
 return `<div class="c"><small>${glyph(i,17)}${label.replace(/^[^\p{L}\d]+/u,'')}</small><b>${val}</b></div>`}).join('')}</div>`;
const dugme=(f,ad,c='mt')=>`<button class="${c}" onclick="${f}">${ad}</button>`;
const mk=s=>`<div id="mk" data-e="${evre(s)}">${maskot(evre(s))}<small>${EAD[evre(s)]}</small></div>`;
const EKRAN=[
()=>D.aktif?aktifEkran():anaEkran(),
gecmisEkran,
()=>koleksiyon(),
()=>analiz()+takvim(),
()=>profilEkran()+mascotGallery()+previews()];
let lastTab=-1,lastActive=null
function draw(){
 const moved=tab!==lastTab,active=!!D.aktif,modeChanged=tab===0&&lastActive!==active&&lastActive!==null,dir=tab>lastTab?1:-1
 if(moved)window.scrollTo(0,0)
 const root=document.documentElement,main=$('#m'),skin=DIAL_SKINS[effectiveSkin()]
 document.body.classList.toggle('home',tab===0)
 document.body.dataset.kriz=''
 root.dataset.tema=D.tema;root.dataset.anim=D.anim?'':'az';root.dataset.variant=skin.variant;root.dataset.dial=effectiveSkin()
 for(const [key,val] of Object.entries({accent:skin.accent,bright:skin.bright,dark:skin.dark,face:skin.face,text:skin.text}))root.style.setProperty('--dial-'+key,val)
 main.innerHTML=EKRAN[tab]()
 if(tab===4)listHistory()
 $('#n').innerHTML=['Ana Sayfa','Beklemelerim','Başarımlar','Analiz'].map((a,i)=>`<button class="${i===tab?'on':''}" ${i===tab?'aria-current="page"':''} onclick="tab=${i};secili=null;draw()">${glyph(i,23)}${a}</button>`).join('')
 lastTab=tab;lastActive=active
 if((moved||modeChanged)&&motionOn())main.animate?.([{opacity:0,transform:modeChanged?'scale(.97) translateY(9px)':'translateX('+dir*18+'px)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.16,1,.3,1)'})
 tick()
}
