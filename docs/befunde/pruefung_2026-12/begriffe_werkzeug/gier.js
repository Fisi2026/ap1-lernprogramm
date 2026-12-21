const fs=require("fs");const M=Object.assign({},...[0,1,2,3].map(i=>JSON.parse(fs.readFileSync(process.env.ARB+`/m_${i}.json`))));
function lauf(G,altAuch){const aus={};let S={v:0,f:0,ja:0,nein:0,n:0,wegAlt:0,ml:0};
for(const id in M){const q=M[id];aus[id]={pl:q.pl,k:{}};
 // S-Fragen: fremde Musterloesungen duerfen nie ALLE Begriffe treffen -> pro Kernpunkt nicht trennbar, unten extra
 for(const kp of q.kps){const soll=q.soll.map(s=>s[kp.k]===true);let sl=kp.slots.map(s=>s.slice());
  const wert=(sl)=>{let v=0,x=0;for(let i=0;i<soll.length;i++){const p=sl.every(s=>s.some(a=>a.h[i]));if(soll[i]&&!p)v++;if(!soll[i]&&p)x++}return[v,x]};
  let[v,x]=wert(sl);for(;;){let best=null;sl.forEach((s,si)=>{if(s.length<=2)return;for(const a of s){if(a.o&&!altAuch)continue;const r=s.filter(y=>y!==a);if(!r.some(y=>y.t))continue;
    const t=sl.slice();t[si]=r;const[v2,x2]=wert(t);const g=G*(x-x2)-(v2-v)+(v2===v&&!a.o&&(a.fr>=9||(a.h.some((h,i)=>h&&!soll[i])&&!a.h.some((h,i)=>h&&soll[i])))?0.5:0);if(g>0&&(!best||g>best.g))best={g,si,r,v2,x2,a}}});
    if(!best)break;sl[best.si]=best.r;v=best.v2;x=best.x2;if(best.a.o)S.wegAlt++}
  kp.jetzt=sl;S.v+=v;S.f+=x;S.ja+=soll.filter(Boolean).length;S.nein+=soll.filter(y=>!y).length}
 if(!q.pl){const n=q.kps[0].slots[0][0].ml.length;for(let j=0;j<n;j++){while(q.kps.every(k=>k.jetzt[0].some(a=>a.ml[j]))){ // im Begriff mit den wenigsten treffenden neuen Alternativen streichen
    const c=q.kps.map(k=>({k,t:k.jetzt[0].filter(a=>a.ml[j])})).filter(y=>y.t.every(a=>!a.o)).sort((a,b)=>a.t.length-b.t.length)[0];if(!c){S.ml++;break}
    c.k.jetzt[0]=c.k.jetzt[0].filter(a=>!a.ml[j])}}}
 for(const kp of q.kps){aus[id].k[kp.k]=kp.jetzt.map(s=>s.map(a=>a.x));S.n+=kp.jetzt.reduce((n,s)=>n+s.filter(a=>!a.o).length,0)}}
 return[S,aus]}
for(const[G,a]of[[1,0],[1,1],[2,1],[3,1],[5,1]]){const[S,aus]=lauf(G,a);console.log("G",G,"alte auch",a,JSON.stringify(S));fs.writeFileSync(process.env.ARB+`/aus_${G}_${a}.json`,JSON.stringify(aus))}
