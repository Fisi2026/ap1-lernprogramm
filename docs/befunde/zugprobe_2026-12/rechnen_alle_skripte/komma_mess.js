// Messung Nutzer-Entscheid 11.12.2026 (Komma ≠ Tausender, Zahlengleich) über die echte Bewertung, Muster bewertung_alle.js.
// Aufruf im Worktree: node <pfad>/komma_mess.js  – zaehlt je Klasse Felder und angenommene Eingaben.
const path=require('path');const B=require(path.resolve('neu/src/kern/bewertung.ts'));
const {alle,klassifiziere}=require('./auswahl.js');
function felder(f){const o=[];
 if(f.typ==='lueckentext')f.luecken.forEach((l,i)=>{const a=Array.isArray(l)?l:[l];o.push(['L'+(i+1),a,e=>B.gradeLueckeTolerant(a,e)]);});
 if(f.typ==='dropdown')f.luecken.forEach((l,i)=>{const a=B.dropdownAkzeptiert(l);o.push(['D'+(i+1),a,e=>B.gradeLuecke(a,e)]);});
 if(f.typ==='trace')f.zeilen.forEach((r,ri)=>r.forEach((c,ci)=>o.push(['Z'+ri+'S'+ci,[String(c)],e=>B.gradeLuecke([String(c)],e)])));
 if(f.typ==='kalkulation')f.zeilen.forEach((r,ri)=>r.forEach((c,ci)=>{if(!c||!Array.isArray(c.loesung))return;o.push(['K'+ri+','+ci,c.loesung,e=>{const ein={};f.zeilen.forEach((rr,a)=>rr.forEach((cc,b)=>{if(cc&&Array.isArray(cc.loesung))ein[a+','+b]=cc.loesung[0];}));ein[ri+','+ci]=e;return B.gradeKalkulation(f,ein);}]);}));
 return o;}
const F=alle();const nurRechnen=process.argv.includes('--rechnen');const sel=new Set(F.filter(f=>!nurRechnen||klassifiziere(f).r.length).map(f=>f.id));
const st={s2:{felder:0,fragen:new Set(),komma_angenommen:0,punkt_angenommen:0,ohne_angenommen:0},s3:{felder:0,fragen:new Set(),punkt_angenommen:0,punkt_null_angenommen:0,komma_null_angenommen:0,komma_angenommen:0}};const bsp=[];
for(const f of F){if(!sel.has(f.id))continue;for(const [n,akz,g] of felder(f)){const mu=String(akz[0]).trim();
 let m=/^([1-9]\d{0,2}(?:\.\d{3})+)(,\d+)?$/.exec(mu);
 if(m){const s=st.s2;s.felder++;s.fragen.add(f.id);const komma=m[1].replace(/\./g,',');const ohne=mu.replace(/\./g,'');
  if(g(komma)){s.komma_angenommen++;if(bsp.length<6)bsp.push(f.id+' '+n+' „'+komma+'“ für '+mu);} if(g(mu))s.punkt_angenommen++; if(g(ohne))s.ohne_angenommen++; continue;}
 m=/^(\d+),(\d+)$/.exec(mu);
 if(m){const s=st.s3;const ganz=m[1],dez=m[2];const kurz=dez.replace(/0+$/,'');s.felder++;s.fragen.add(f.id);
  const punkt=ganz+(kurz?'.'+kurz:''), punktNull=ganz+'.'+dez+'0', kommaNull=ganz+','+dez+'0', komma=ganz+(kurz?','+kurz:'');
  // Punkt-Variante, die wie eine Tausendergruppe aussieht (3 Nachkommastellen), gehoert nicht zur Klasse S3
  if(/^[1-9]\d{0,2}\.\d{3}$/.test(punkt)){s.felder--;continue;}
  if(g(punkt))s.punkt_angenommen++; if(g(punktNull))s.punkt_null_angenommen++; if(g(kommaNull))s.komma_null_angenommen++; if(g(komma))s.komma_angenommen++;}}}
for(const k of Object.keys(st))st[k].fragen=st[k].fragen.size;console.log(JSON.stringify(st));bsp.forEach(x=>console.log(x));
