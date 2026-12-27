const g=require("./gem.js"),fs=require("fs");const o=g.o1();let s=20271;const z=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
const schl={};for(let b=1;b<5;b++){const A=JSON.parse(fs.readFileSync(`${g.O}/w/antw_${b}.json`));const out=[];
for(const f of o.slice(b*16-16,b*16)){const l=A[f.id];const k=l.map((x,i)=>[z(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);schl[f.id]=k.map(i=>l[i]);
out.push({id:f.id,frage:f.frage,musterloesung:f.musterloesung,...(f.punkteliste?{nennungen:f.punkteliste.nennungen,kernpunkte:f.punkteliste.punkte.map(p=>({id:p.id,text:p.text,punkte:p.punkte,...(p.paar?{paar:p.paar}:{})}))}:{}),antworten:k.map((i,n)=>({n:n+1,a:l[i].a}))});}
fs.writeFileSync(`${g.O}/w/pruef_${b}.json`,JSON.stringify(out,null,1));}
fs.writeFileSync(g.O+"/w/schluessel.json",JSON.stringify(schl));
