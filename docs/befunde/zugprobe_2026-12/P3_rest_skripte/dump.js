const F=require(process.argv[2]);const arr=Array.isArray(F)?F:(F.fragen||Object.values(F));
const ids=require('fs').readFileSync(process.argv[3],'utf8').split('\n').map(l=>l.split(' ')[0]).filter(x=>/^M\d\d-\d+$/.test(x));
const byId={};for(const f of arr)byId[f.id]=f;
for(const id of ids){const f=byId[id];if(!f){console.log(id,'FEHLT');continue;}
const sb=f.schluesselbegriffe;
console.log(`## ${id} ${f.typ} | ${String(f.frage).replace(/\s+/g,' ').slice(0,230)}`);
console.log(' P:',JSON.stringify(sb&&sb.pflicht),' K:',JSON.stringify(sb&&sb.kuer));
if(!sb)console.log(' ML:',String(f.musterloesung).replace(/\s+/g,' ').slice(0,300));}
console.log(ids.length);
