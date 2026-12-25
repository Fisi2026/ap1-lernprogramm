// Trefferliste je Alternative einmal rechnen (parallel je Teil), danach ist jedes Stutzen billig. Muster fuer --teil i/n
const fs=require("fs"),W=require("path").join(__dirname,"../../../..")+"/",B=process.env.ARB+"/";const L=require(W+"tools/kern.js");const {istWortsalat}=require(W+"neu/src/kern/wortsalat.ts");
const [ti,tn]=process.argv[2].split("/").map(Number);const alle={};for(const t of [1,2])for(const f of JSON.parse(fs.readFileSync(B+`auszug_${t}.json`)))alle[f.id]=f;
const Z={...JSON.parse(fs.readFileSync(B+"zusatz_1.json")),...JSON.parse(fs.readFileSync(B+"zusatz_2.json"))};
const D={};for(const p of fs.readdirSync(B).filter(n=>/^(dev|proben|gegen)_\d+\.json$/.test(n)).sort().map(n=>B+n)){const o=JSON.parse(fs.readFileSync(p));for(const i in o)if(alle[i]&&Array.isArray(o[i]))(D[i]??=[]).push(...o[i].filter(r=>r.soll))}
const F=require(W+"tools/pool_laden.js").laden().fragen.filter(f=>f.schluesselbegriffe);const P=Object.fromEntries(F.map(f=>[f.id,f]));
const out={};Object.keys(alle).sort().forEach((id,n)=>{if(n%tn!==ti)return;const f=alle[id],pl=f.punkteliste;
 const m=[f.musterloesung,...(pl?pl.punkte.map(p=>p.text):[])].join("\n");const fremd=Object.entries(D).filter(([i])=>i!==id).flatMap(([,r])=>r.slice(0,11).map(x=>x.text));
 const ml=pl?[]:F.filter(g=>g.id!==id&&g.thema!==P[id].thema).map(g=>g.musterloesung);
 const hit=(t,x)=>(Array.isArray(t)?t:[t]).some(u=>u&&!istWortsalat(u)&&L.gradeTeilpunkte(u,{schluesselbegriffe:{pflicht:[x]},musterloesung:m}).pflichtTreffer===1);
 const kps=pl?pl.punkte.map(p=>({k:p.id,text:p.text,b:p.begriffe,z:(Z[id]||{})[p.id]||[]})):f.schluesselbegriffe.pflicht.map((b,j)=>({k:String(j),text:f.musterloesung,b:[b],z:[((Z[id]||{}).pflicht||[])[j]||[]]}));
 out[id]={pl:!!pl,soll:D[id].map(r=>r.soll),kps:kps.map(kp=>({k:kp.k,slots:kp.b.map((b,s)=>{const alt=Array.isArray(b)?b:[b];return[...alt.map(x=>[x,1]),...(kp.z[s]||[]).filter(x=>!alt.includes(x)).map(x=>[x,0])].map(([x,o])=>({x,o,t:hit(kp.text,x),h:D[id].map(r=>+hit(r.text,x)),fr:fremd.reduce((n,t)=>n+hit(t,x),0),ml:ml.map(t=>+hit(t,x))}))})}))}});
fs.writeFileSync(B+`m_${ti}.json`,JSON.stringify(out));
