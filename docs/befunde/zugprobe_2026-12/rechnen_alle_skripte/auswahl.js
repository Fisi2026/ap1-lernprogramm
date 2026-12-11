// Auswahl ALLER Rechenfragen (Zugprobe „rechnen alle“, 10.12.2026). Aufruf im Worktree:
//   node docs/befunde/zugprobe_2026-12/rechnen_alle_skripte/auswahl.js [--probe]
// Quelle: node tools/pool_laden.js --json fragen|faelle (kein eigener Pool-Leser).
// Regel R (Rechenfrage), eine genügt:
//   R1 typ rechenassistent | kalkulation          R2 Feld rechner: true
//   R3 die Lösung enthält eine Zahl, die im Fragetext (inkl. svg/code/kopf/zeilen-Festwerte) NICHT steht,
//      und der Fragetext enthält mindestens eine Zahl  (= Zahl aus einer Rechnung)
// Gegenprobe G: Lösung enthält Ziffern, aber nicht ausgewählt → eigene Liste, je Zeile gelesen.
const {execFileSync}=require('child_process');const path=require('path');
const lade=w=>JSON.parse(execFileSync('node',[path.resolve('tools/pool_laden.js'),'--json',w],{maxBuffer:1<<28}).toString());
function loesungTexte(f){const o=[];const opt=f.optionen||[];
 if(typeof f.loesungIndex==='number')o.push(opt[f.loesungIndex]);
 if(Array.isArray(f.loesungIndizes))f.loesungIndizes.forEach(i=>o.push(opt[i]));
 if(Array.isArray(f.luecken))f.luecken.forEach(l=>{if(Array.isArray(l))o.push(...l);else if(l&&l.optionen)o.push(l.optionen[l.loesung],...(l.akzeptiert||[]));else if(l&&l.akzeptiert)o.push(...l.akzeptiert);else o.push(l);});
 if(Array.isArray(f.zeilen))f.zeilen.forEach(r=>Array.isArray(r)&&r.forEach(c=>{if(c&&Array.isArray(c.loesung))o.push(...c.loesung);else if(f.typ==='trace')o.push(c);}));
 if(Array.isArray(f.schritte))f.schritte.forEach(s=>{if(s.loesung)o.push(...[].concat(s.loesung));if(s.formel)o.push('FORMEL '+s.formel);});
 if(f.musterloesung)o.push(f.musterloesung);
 for(const k of ['schritt1','schritt2'])if(f[k]&&f[k].optionen)o.push(f[k].optionen[f[k].loesungIndex??f[k].loesung]);
 if(Array.isArray(f.aussagen))f.aussagen.forEach(a=>a&&a.wahr&&o.push(a.text));
 if(Array.isArray(f.zonen))f.zonen.forEach(z=>z&&z.richtig&&o.push(z.text||z.label||''));
 if(Array.isArray(f.ziele))f.ziele.forEach(z=>o.push(z.loesung));
 if(Array.isArray(f.aufgaben))f.aufgaben.forEach(a=>o.push(...[].concat(a.loesung||a.akzeptiert||[])));
 if(f.loesung!==undefined&&typeof f.loesung!=='number')o.push(...[].concat(f.loesung));
 return o.filter(x=>x!=null).map(String);}
function frageText(f){let t=(f.frage||'')+' '+(f.svg||'')+' '+(f.code||'')+' '+JSON.stringify(f.kopf||'')+' '+(f.szenario||'');
 if(Array.isArray(f.zeilen))f.zeilen.forEach(r=>Array.isArray(r)&&r.forEach(c=>{if(c&&c.v!==undefined)t+=' '+c.v;}));
 if(f.variablen)t+=' '+JSON.stringify(f.variablen);return t;}
const zahlen=s=>(String(s).match(/\d+(?:[.,]\d+)*/g)||[]).map(z=>z.replace(/\.(?=\d{3}\b)/g,'').replace(',','.')).map(Number).filter(n=>isFinite(n));
function klassifiziere(f){const L=loesungTexte(f),T=frageText(f);const lz=[...new Set(L.flatMap(zahlen))],tz=new Set(zahlen(T));
 const r=[];if(['rechenassistent','kalkulation'].includes(f.typ))r.push('R1');if(f.rechner)r.push('R2');
 const neu=lz.filter(z=>!tz.has(z));if(tz.size&&neu.length)r.push('R3');
 return {r,neu,hatZiffer:L.some(x=>/\d/.test(x)),L};}
function alle(){const F=lade('fragen').map(f=>({...f,_quelle:'pool'}));const out=[...F];
 for(const fall of lade('faelle'))(fall.teilaufgaben||[]).forEach((t,i)=>out.push({...t,id:fall.id+'/'+String.fromCharCode(97+i),modul:fall.modul,_quelle:'fall',szenario:fall.szenario}));return out;}
module.exports={loesungTexte,frageText,zahlen,klassifiziere,alle};
if(require.main===module){
 if(process.argv.includes('--probe')){ // bekannte Antworten: M03-006 (200 s aus 2,5 GB/100 Mbit) ja; M01-500 (R1) ja; reine Wissensfrage ohne Zahl nein
  const F=alle();const by=id=>F.find(f=>f.id===id);const c=[['M03-006',true],['M01-500',true],['M01-503',true],['M03-723',true]];
  let ok=0;for(const[id,soll] of c){const k=klassifiziere(by(id));const ist=k.r.length>0;console.log(id,k.r.join('+')||'-',ist===soll?'OK':'FALSCH');ok+=ist===soll;}
  const ohne=F.find(f=>f.typ==='mc'&&!/\d/.test(f.frage+JSON.stringify(f.optionen)));const k=klassifiziere(ohne);console.log(ohne.id,'(ohne Ziffer) ->',k.r.join('+')||'-',k.r.length===0?'OK':'FALSCH');ok+=k.r.length===0;
  console.log('probe',ok+'/5');process.exit(ok===5?0:1);}
 const F=alle();const sel=[],geg=[];const nTyp={};
 for(const f of F){const k=klassifiziere(f);if(k.r.length){sel.push([f.id,f.typ,k.r.join('+'),k.neu.slice(0,6).join(' ')]);nTyp[f.typ]=(nTyp[f.typ]||0)+1;}else if(k.hatZiffer)geg.push([f.id,f.typ,k.L.join(' | ').slice(0,140)]);}
 console.log('Fragen+Fall-Teilaufgaben',F.length,'| ausgewählt',sel.length,'| Gegenprobe (Ziffer, nicht ausgewählt)',geg.length);console.log('je Typ',JSON.stringify(nTyp));
 const fs=require('fs');const d=path.dirname(__filename)+'/..';
 fs.writeFileSync(d+'/rechnen_alle_auswahl.txt',sel.map(x=>x.join('\t')).join('\n')+'\n');fs.writeFileSync(d+'/rechnen_alle_gegenprobe.txt',geg.map(x=>x.join('\t')).join('\n')+'\n');}
