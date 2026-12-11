// Schreibweisen-Prüfung über die ECHTE App-Bewertung (neu/src/kern/bewertung.ts, freitext.ts) für alle
// Rechenfragen aus auswahl.js. Aufruf: node docs/befunde/zugprobe_2026-12/rechnen_alle_skripte/bewertung_alle.js [--probe]
// Je Zahlenwert v einer getippten Lösung: RICHTIG-Varianten (Muster, ohne/mit Tausenderpunkt, Dezimalpunkt statt
// -komma, mit Einheit der Lösung, Einheit ohne Leerzeichen) müssen angenommen werden; FALSCH-Varianten (gekürzt
// „35“ für 35.000, ×1000, /1000, +1, Einheit GB↔GiB/TB↔GB vertauscht) müssen abgelehnt werden.
let SAB=false; // nur --probe: Sabotage-Schalter (Bewertung nimmt alles an)
const path=require('path');const B=require(path.resolve('neu/src/kern/bewertung.ts'));const FT=require(path.resolve('neu/src/kern/freitext.ts'));
const {alle,klassifiziere}=require('./auswahl.js');
const de=(n,tp)=>{const [g,d]=String(n).split('.');const gg=tp?g.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):g;return d?gg+','+d:gg;};
const TAUSCH={gb:'GiB',gib:'GB',tb:'GB',mb:'MiB',mib:'MB',kb:'KiB',kib:'KB',w:'VA',va:'W','€':'%'};
function varianten(s){s=String(s).trim();const m=/^([+-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?|[+-]?\d+(?:,\d+)?)\s*([A-Za-zäöü€%\/]+)?$/.exec(s);if(!m)return null;
 const v=Number(m[1].replace(/\./g,'').replace(',','.'));const e=m[2]||'';const r=[],f=[];
 r.push(['ohne Tausenderpunkt',de(v,false)+(e?' '+e:'')]);if(Math.abs(v)>=1000)r.push(['mit Tausenderpunkt',de(v,true)+(e?' '+e:'')]);
 if(!Number.isInteger(v))r.push(['Dezimalpunkt',String(v)]);if(e){r.push(['ohne Einheit',de(v,false)]);r.push(['Einheit ohne Leerzeichen',de(v,false)+e]);}
 if(Math.abs(v)>=1000&&Number.isInteger(v/1000))f.push(['gekürzt (Tausendergruppe weg)',String(v/1000)]);
 f.push(['×1000',de(v*1000,false)]);if(v!==0)f.push(['/1000',de(v/1000,false)]);f.push(['+1',de(v+1,false)+(e?' '+e:'')]);
 const t=TAUSCH[e.toLowerCase()];if(t)f.push(['falsche Einheit',de(v,false)+' '+t]);return {r,f};}
// Prüfer je getipptem Feld: liefert Liste [feldName, akzeptierteLösungen, grade(eingabe)->bool]
function felder(f){const o=[];
 if(f.typ==='lueckentext')f.luecken.forEach((l,i)=>{const a=Array.isArray(l)?l:[l];o.push(['L'+(i+1),a,e=>SAB||B.gradeLueckeTolerant(a,e)]);});
 if(f.typ==='dropdown')f.luecken.forEach((l,i)=>{const a=B.dropdownAkzeptiert(l);o.push(['D'+(i+1)+'(Freitextmodus)',a,e=>B.gradeLuecke(a,e)]);});
 if(f.typ==='trace')f.zeilen.forEach((r,ri)=>r.forEach((c,ci)=>o.push(['Z'+ri+'S'+ci,[String(c)],e=>B.gradeLuecke([String(c)],e)])));
 if(f.typ==='kalkulation')f.zeilen.forEach((r,ri)=>r.forEach((c,ci)=>{if(!c||!Array.isArray(c.loesung))return;o.push(['K'+ri+','+ci,c.loesung,e=>{const ein={};f.zeilen.forEach((rr,a)=>rr.forEach((cc,b)=>{if(cc&&Array.isArray(cc.loesung))ein[a+','+b]=cc.loesung[0];}));ein[ri+','+ci]=e;return B.gradeKalkulation(f,ein);}]);}));
 return o;}
function pruefe(F,sel){const funde=[],stat={felder:0,richtigOk:0,richtigN:0,falschAbgelehnt:0,falschN:0};
 for(const f of F){if(!sel.has(f.id))continue;
  for(const [name,akz,g] of felder(f)){const mu=String(akz[0]);const V=varianten(mu);if(!V)continue;stat.felder++;
   if(!g(mu))funde.push([f.id,f.typ,name,'Musterlösung selbst abgelehnt',mu]);
   for(const [k,e] of V.r){stat.richtigN++;if(g(e))stat.richtigOk++;else funde.push([f.id,f.typ,name,'RICHTIG abgelehnt: '+k,e+'  (Lösung '+mu+')']);}
   for(const [k,e] of V.f){if(akz.some(a=>String(a)===e))continue;stat.falschN++;if(!g(e))stat.falschAbgelehnt++;else funde.push([f.id,f.typ,name,'FALSCH angenommen: '+k,e+'  (Lösung '+mu+')']);}}
  if((f.typ==='freitext'||f.typ==='erklaeren')&&f.musterloesung&&f.schluesselbegriffe){const p0=FT.einschaetzen(f.musterloesung,f).stufe;
   const ohne=f.musterloesung.replace(/(\d{1,3})\.(\d{3})(?!\d)/g,'$1$2');const p1=FT.einschaetzen(ohne,f).stufe;
   if(p0!=='richtig')funde.push([f.id,f.typ,'Freitext','Musterlösung nicht „richtig“',p0]);
   if(ohne!==f.musterloesung){stat.richtigN++;if(p1===p0)stat.richtigOk++;else funde.push([f.id,f.typ,'Freitext','RICHTIG abgestuft: Musterlösung ohne Tausenderpunkte',p0+' → '+p1]);}}}
 return {funde,stat};}
if(process.argv.includes('--probe')){ // bekannte Antworten: 35.000 → „35000“ richtig, „35“ falsch (Nutzer-Entscheid BUILD_LOG 405); 2 TB vs „2 GB“ falsch
 const F=[{id:'P1',typ:'lueckentext',luecken:[['35.000']]},{id:'P2',typ:'lueckentext',luecken:[['2 TB']]},{id:'P3',typ:'trace',zeilen:[['1,5']]}];
 const {funde,stat}=pruefe(F,new Set(['P1','P2','P3']));console.log(JSON.stringify(stat));funde.forEach(x=>console.log(x.join(' | ')));
 const ok=stat.falschN>=5&&stat.falschAbgelehnt===stat.falschN&&stat.richtigOk===stat.richtigN;console.log('probe',ok?'OK':'FALSCH');
 // Sabotage-Gegenprobe: eine zu weiche Bewertung (nimmt alles an) muss Funde „FALSCH angenommen“ erzeugen
 SAB=true;const weich=pruefe(F,new Set(["P1","P2"]));SAB=false;
 console.log('Gegenprobe weich: Funde',weich.funde.length,weich.funde.length>0?'(muss >0) OK':'FALSCH');process.exit(ok&&weich.funde.length>0?0:1);}
const F=alle();const sel=new Set(F.filter(f=>klassifiziere(f).r.length).map(f=>f.id));const {funde,stat}=pruefe(F,sel);
console.log(JSON.stringify(stat));funde.forEach(x=>console.log(x.join(' | ')));
