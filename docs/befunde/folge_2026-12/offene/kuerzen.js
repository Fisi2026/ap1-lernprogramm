const g=require("./gem.js"),m=require("./messe.js"),fs=require("fs");const lies=p=>JSON.parse(fs.readFileSync(g.O+"/"+p));
const pool=Object.fromEntries(g.alle().map(f=>[f.id,f]));const V={},R={},F={};for(let b=1;b<5;b++){Object.assign(V,lies(`v/vorschlag_${b}.json`));Object.assign(R,lies(`w/neu_r_${b}.json`));Object.assign(F,lies(`w/neu_f_${b}.json`));}
const aus={};let zahl={begriffe:0,weg:0,angriffe:0,steigen:0};
for(const [id,e] of Object.entries(V)){const f=pool[id];let v=structuredClone(e.vorschlag);zahl.begriffe+=v.reduce((n,x)=>n+(x.ergaenze||[]).length,0);const raus=[];
for(const x of F[id]||[]){zahl.angriffe++;const h=m.punkte(f,x.a).p;let erst=true;
 while(m.punkte(m.wende(f,v),x.a).p>h){if(erst){zahl.steigen++;erst=false;}
  const kand=[];v.forEach((y,i)=>(y.ergaenze||[]).forEach(b=>{const w=structuredClone(v);w[i].ergaenze=w[i].ergaenze.filter(z=>z!==b);kand.push([m.punkte(m.wende(f,w),x.a).p,i,b]);}));
  const jetzt=m.punkte(m.wende(f,v),x.a).p;kand.sort((a,b)=>a[0]-b[0]);let k=kand[0];
  if(k[0]>=jetzt){ // mehrere Begriffe treffen: jeden, der allein trifft, streichen
    const allein=kand.filter(([, i,b])=>{const w=structuredClone(v).map((y,j)=>({...y,ergaenze:j===i?[b]:[]}));return m.punkte(m.wende(f,w),x.a).p>h;});if(!allein.length)throw Error("haengt "+id);k=allein[0];}
  v[k[1]].ergaenze=v[k[1]].ergaenze.filter(z=>z!==k[2]);raus.push(k[2]);zahl.weg++;console.log(id,x.nr,"streicht",JSON.stringify(k[2]),"|",JSON.stringify(x.a).slice(0,230));}}
aus[id]={vorschlag:v.filter(x=>x.ergaenze?.length||x.entferne?.length),nicht_aufnehmen:[...new Set([...(e.nicht_aufnehmen||[]),...raus])],liste:e.liste||""};}
fs.writeFileSync(g.O+"/v/gekuerzt.json",JSON.stringify(aus,null,1));
// Stand
const alt=lies("w/antworten.json");const z=(A,VV,art)=>{let n=0,h=0,d=0,hs=0,ds=0;for(const [id,l] of Object.entries(A))for(const x of l)if(x.art===art){n++;const a=m.punkte(pool[id],x.a).p,b=m.punkte(m.wende(pool[id],VV[id].vorschlag),x.a).p;h+=a>=1;d+=b>=1;hs+=a;ds+=b;}return `${n}: voll ${h} -> ${d}, Mittel ${(hs/n).toFixed(3)} -> ${(ds/n).toFixed(3)}`;};
if(require.main===module){console.log(zahl);for(const [n,A] of [["acht",alt],["frisch",R],["angriff",F]])for(const art of ["richtig","teil","falsch"])for(const [k,VV] of [["voll",V],["gekuerzt",aus]])console.log(n,art,k,z(A,VV,art));}
