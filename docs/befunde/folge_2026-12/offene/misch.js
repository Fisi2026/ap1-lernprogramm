const g=require("./gem.js"),m=require("./messe.js"),fs=require("fs");const o=g.o1();const sch=JSON.parse(fs.readFileSync(g.O+"/w/schluessel.json"));
const aus={},liste={};let wechsel=[];
for(let b=1;b<5;b++){const U=JSON.parse(fs.readFileSync(`${g.O}/w/urteil_${b}.json`));for(const [id,e] of Object.entries(U)){if(e.liste)liste[id]=e.liste;
aus[id]=sch[id].map((x,i)=>{const u=e.urteile[i+1];const art=u.gesamt==="voll"?"richtig":u.gesamt==="keine"?"falsch":"teil";if(art!==x.art)wechsel.push(`${id} ${x.nr} ${x.art}->${art}: ${u.grund}`);return {nr:x.nr,art,kp:u.kp,a:x.a,...(u.grund?{grund:u.grund}:{})};}).sort((a,b)=>(a.nr<b.nr)?1:-1).sort((a,b)=>(b.nr[0]>a.nr[0]?1:-1)*0||0);}}
fs.writeFileSync(g.O+"/w/antworten.json",JSON.stringify(aus,null,1));fs.writeFileSync(g.O+"/w/liste.json",JSON.stringify(liste,null,1));
const T={richtig:0,rvoll:0,r75:0,r0:0,falsch:0,fvoll:0,f50:0,teil:0,tvoll:0};let qm=0,qmk=0;const Z=[];
for(const f of o){const l=aus[f.id];let r=0,v=0,fa=0,fv=0,fh=0,mis=0;for(const x of l){const p=m.punkte(f,x.a).p;if(x.art==="richtig"){r++;T.richtig++;if(p>=1){v++;T.rvoll++;}if(p>=.75)T.r75++;if(p<.5)T.r0++;}else if(x.art==="falsch"){fa++;T.falsch++;if(p>=1){fv++;T.fvoll++;}if(p>=.5){fh++;T.f50++;}}else{T.teil++;if(p>=1)T.tvoll++;}}
if(v<r)qm++;Z.push(`${f.id} ${v}/${r} falsch voll ${fv} ab halb ${fh} /${fa}${f.punkteliste?"":" S"}`);}
if(require.main===module){console.log(T,"Fragen mit nicht voller richtiger:",qm);console.log(Z.join("\n"));console.log("WECHSEL",wechsel.length+"\n"+wechsel.join("\n"));console.log(liste);}
