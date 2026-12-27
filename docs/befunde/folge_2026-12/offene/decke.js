const g=require("./gem.js"),m=require("./messe.js"),fs=require("fs");const A=JSON.parse(fs.readFileSync(g.O+"/w/antworten.json")),V=JSON.parse(fs.readFileSync(g.O+"/v/gekuerzt.json"));
const {PUNKTELISTE}=require(g.W+"/neu/src/kern/neutypen/punkteliste.ts");let r=0,ideal=0,heute=0,fragen=0;const je=[];
for(const f of g.o1()){if(!f.punkteliste)continue;let n=0,i=0;for(const x of A[f.id])if(x.art==="richtig"){n++;const s=f.punkteliste.punkte.filter(p=>x.kp.includes(p.id)).reduce((a,p)=>a+p.punkte,0);if(s>=PUNKTELISTE.maximum(f.punkteliste))i++;heute+=m.punkte(f,x.a).p>=1;}
r+=n;ideal+=i;if(i<n/2){fragen++;je.push(f.id+" "+i+"/"+n);}}
console.log({r,heute,ideal,fragen_unter_halb:fragen},je.join(", "));
