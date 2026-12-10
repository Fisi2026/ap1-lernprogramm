const L=require(process.argv[2]+'/tools/kern.js');
const F=require(process.argv[3]);const by={};for(const f of F)by[f.id]=f;
const A=require(process.argv[4]);const st={};
for(const [id,arr] of Object.entries(A)){arr.forEach((a,i)=>{const r=L.gradeTeilpunkte(a,by[id]);st[r.stufe]=(st[r.stufe]||0)+1;
if(r.stufe!=='richtig')console.log(id,'#'+(i+1),r.stufe,r.prozent+'%','P',r.pflichtTreffer+'/'+r.pflichtGesamt,'fehlt:',r.fehlendPflicht.join(' | '));});}
console.log(JSON.stringify(st));
