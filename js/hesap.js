const toplam=()=>D.log.reduce((a,x)=>a+x.sn,0),kayip=()=>D.log.reduce((a,x)=>a+x.sn*rate(x),0);
const rank=s=>R.reduce((a,r,i)=>s>=r[0]*H?i:a,0);
function gunVeri(){const g={};D.log.forEach(x=>{let t=x.bas;const son=t+x.sn*1000;while(t<son){const d=new Date(t),b=Math.min(son,new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime()),k=d.toDateString(),o=g[k]||(g[k]={sn:0,tl:0,kayit:[]}),p=(b-t)/1000;o.sn+=p;o.tl+=p*rate(x);o.kayit.push([t,p]);t=b}});return g}
const gunler=()=>Object.fromEntries(Object.entries(gunVeri()).map(([k,v])=>[k,v.sn]));
