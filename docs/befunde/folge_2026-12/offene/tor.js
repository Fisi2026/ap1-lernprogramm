// node tor.js <vorschlag.json> [ID ...]   Waechter: steigt durch den Vorschlag eine falsche Antwort? rc 1 = ja
const g=require("./gem.js"),m=require("./messe.js"),fs=require("fs"),P=g.W+"/docs/befunde/pruefung_2026-12/";
const lies=p=>JSON.parse(fs.readFileSync(p));
const korpus=()=>{const K={};const add=(id,x)=>(K[id]??=[]).push(x);
for(const [id,l] of Object.entries(lies(g.O+"/w/antworten.json")))for(const x of l)add(id,x);
if(fs.existsSync(g.O+"/w/frisch.json"))for(const [id,l] of Object.entries(lies(g.O+"/w/frisch.json")))for(const x of l)add(id,x);
for(const n of fs.readdirSync(P+"d3").filter(x=>/^(Z\d+|I1\d|DL1|eich_\w+)s?\.json$/.test(x)))for(const [id,e] of Object.entries(lies(P+"d3/"+n))){let i=0;for(const x of Array.isArray(e?.antworten)?e.antworten:[]){i++;add(id,{nr:"alt "+n+"#"+i,art:["falsch","aehnlich"].includes(x.art)?"falsch":["richtig","holprig","tippfehler"].includes(x.art)?"altrichtig":"halb",a:x.a});}}
for(const [i,n] of ["bewertung_testsatz.json","bewertung_testsatz2.json"].entries())for(const [id,e] of Object.entries(lies(P+n).fragen))for(const [k,x] of Object.entries(e))if(x?.text!==undefined)add(id,{nr:`Testsatz${i+1} ${k}`,art:x.gesamt==="keine"?"falsch":x.gesamt==="voll"?"altrichtig":"halb",kp:x.kp?Object.keys(x.kp).filter(y=>x.kp[y]):undefined,a:x.text,geheim:true});
return K;};exports.korpus=korpus;
if(require.main===module){const v=lies(process.argv[2]),ids=process.argv.slice(3);const K=korpus(),pool=Object.fromEntries(g.alle().map(f=>[f.id,f]));let rot=0;
for(const id of ids.length?ids:Object.keys(v)){const f=pool[id],n=m.wende(f,v[id].vorschlag);const l=[...(K[id]||[]),{nr:"FRAGETEXT",art:"falsch",a:f.punkteliste?.nennungen?String(f.frage).split(/(?<=[.!?])\s+/):f.frage}];
let vr=0,nr=0,z=0,sinkt=0;for(const x of l){const h=m.punkte(f,x.a),d=m.punkte(n,x.a);if(x.art==="richtig"){z++;vr+=h.p>=1;nr+=d.p>=1;}
if(["richtig","altrichtig"].includes(x.art)&&d.p<h.p){sinkt++;console.log(`  ${id} ${x.nr} RICHTIGE SINKT ${h.p}->${d.p}`);}
const neu=Object.keys(d.kp).filter(k=>d.kp[k]&&!h.kp[k]&&x.kp&&!x.kp.includes(k));
if(d.p>h.p&&(x.art==="falsch"||(["teil","halb"].includes(x.art)&&(neu.length||d.p>=1)))){rot++;console.log(`  ${id} ${x.nr} ${x.art} STEIGT ${h.p}->${d.p} ${neu} ${x.geheim?"(Text nicht gezeigt, Begriff enger fassen)":JSON.stringify(x.a)}`);}}
console.log(`${id}: richtige mit voller Punktzahl ${vr} -> ${nr} von ${z}${sinkt?" SINKT "+sinkt:""}`);}
console.log(rot?`ROT ${rot} falsche steigen`:"TOR OK");process.exit(rot?1:0);}
