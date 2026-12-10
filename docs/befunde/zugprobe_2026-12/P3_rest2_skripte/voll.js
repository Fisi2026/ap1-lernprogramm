// Gibt die 48 offenen Rechenfragen vollständig aus (Frage, Optionen, Lösung, Erklärung). Aufruf: node voll.js pool.json offen48.txt
const F=require(require('path').resolve(process.argv[2]));const arr=Array.isArray(F)?F:(F.fragen||Object.values(F));
const ids=[...require('fs').readFileSync(process.argv[3],'utf8').matchAll(/^## (M\d\d-\d+)/gm)].map(m=>m[1]);
const by={};for(const f of arr)by[f.id]=f;
for(const id of ids){const f={...by[id]};for(const k of ['quelle','tags','gebiet','modul','herkunft','schwierigkeit','lf','id_alt'])delete f[k];
console.log('=== '+id);console.log(JSON.stringify(f));}
