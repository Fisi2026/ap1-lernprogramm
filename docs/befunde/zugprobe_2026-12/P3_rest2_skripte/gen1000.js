// P3-Rest2: 1000 Läufe je Generator (fester Seed), eigene Nachrechnung aus dem FRAGETEXT, Bewertung über die echte bewerteZufall.
// Aufruf (im Worktree): node docs/befunde/zugprobe_2026-12/P3_rest2_skripte/gen1000.js
const path=require('path');const L=require(path.resolve('tools/kern.js'));
const {bewerteZufall}=require(path.resolve('neu/src/kern/generator.ts'));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
const N=1000;const zahl=s=>Number(String(s).replace(/\./g,'').replace(',','.'));
const fehl={};const auff={};const add=(o,k,b)=>{(o[k]=o[k]||[]);if(o[k].length<3)o[k].push(b);o[k+'#']=(o[k+'#']||0)+1;};
const ok=(f,eing)=>bewerteZufall(f,eing).every(Boolean);
const nanCheck=(art,f)=>{const s=JSON.stringify([f.antwort??[],f.antwort2??[],f.weg??[],f.frage??'']);if(/NaN|undefined|Infinity|null/.test(s))add(fehl,art+': NaN/undefined in Antwort/Weg',f.frage);
 for(const a of (f.antwort2||[f.antwort]))for(const x of a)if(/^-/.test(String(x)))add(fehl,art+': negative Antwort',x);};
const eig={
 uebertragung(f){const m=f.frage.match(/von ([\d,]+) GB .* mit (\d+) Mbit/);return [[zahl(m[1])*8000/Number(m[2])]];},
 raid(f){const m=f.frage.match(/Ein (RAID \d+)-Verbund besteht aus (\d+) Festplatten mit je (\d+) GB/);const n=+m[2],s=+m[3],t=m[1];
  return [[t==='RAID 0'?n*s:t==='RAID 1'?s:t==='RAID 5'?(n-1)*s:n/2*s]];},
 raidk3(f){const m=f.frage.match(/Ein (RAID [\d+]+)-Verbund besteht aus (\d+) Festplatten mit je (\d+) GB/);const n=+m[2],s=+m[3],t=m[1];
  const T={'RAID 0':[n*s,0,2],'RAID 1':[s,1,2],'RAID 5':[(n-1)*s,1,3],'RAID 6':[(n-2)*s,2,4],'RAID 10':[n/2*s,1,4],'RAID 0+1':[n/2*s,1,4]}[t];return [[T[0]],[T[1]],[T[2]]];},
 zahlensysteme(f){const m=f.frage.match(/um: (\S+) \(([^)]+)\) = \? \(([^)]+)\)/);const B={Dezimal:10,Binär:2,Oktal:8,Hexadezimal:16};
  const w=parseInt(m[1],B[m[2]]);if(!(w>=16&&w<=255))add(auff,'zahlensysteme: Wert außerhalb 16..255',w);return [[w.toString(B[m[3]]).toUpperCase()]];},
 datenmengen(f){let m;
  if(m=f.frage.match(/hat (\d+) GiB/))return [[Math.round(+m[1]*2**30/1e7)/100]];
  if(m=f.frage.match(/mit (\d+) GB \(dezimal\)/))return [[Math.round(+m[1]*1e9/2**30*100)/100]];
  if(m=f.frage.match(/: (\d+) MiB = \? KiB/))return [[+m[1]*1024]];
  if(m=f.frage.match(/ist (\d+) MB groß/))return [[+m[1]*8]];
  m=f.frage.match(/überträgt (\d+) Gbit/);return [[Math.round(+m[1]*1e9/2**30*1000)/1000]];},
 subnetting(f){let m;
  if(m=f.frage.match(/mindestens (\d+) Hosts/)){let h=1;while(2**h-2<+m[1])h++;return [['255.255.255.'+(256-2**h)],[2**h-2]];}
  if(m=f.frage.match(/\/24 soll in (\d+) gleich/)){const x=+m[1];return [['/'+(24+Math.log2(x))],[256/x-2]];}
  m=f.frage.match(/Das Netz (\d+\.\d+\.\d+)\.0\/24 wird in (\d+) gleich .* für das (\d+)\. Subnetz/);const sz=256/+m[2],k=+m[3];
  if(k<1||k>+m[2])add(fehl,'subnetting: k außerhalb',k);return [[m[1]+'.'+(k-1)*sz],[m[1]+'.'+((k-1)*sz+sz-1)]];},
 netzplan(f){const zeilen=[...f.frage.matchAll(/^([A-F]) – .* \(Dauer (\d+), Vorgänger: ([^)]*)\)$/gm)];const V={};
  for(const z of zeilen)V[z[1]]={d:+z[2],v:z[3]==='–'?[]:z[3].split(', ')};
  const ids=Object.keys(V);for(const i of ids){const x=V[i];x.faz=x.v.length?Math.max(...x.v.map(p=>V[p].fez)):0;x.fez=x.faz+x.d;}
  const P=Math.max(...ids.map(i=>V[i].fez));for(const i of [...ids].reverse()){const x=V[i];const n=ids.filter(j=>V[j].v.includes(i));x.sez=n.length?Math.min(...n.map(j=>V[j].saz)):P;x.saz=x.sez-x.d;}
  const pv=f.frage.match(/Gesamtpuffer von Vorgang ([A-F])/)[1];const gp=V[pv].saz-V[pv].faz;if(gp===0)add(auff,'netzplan: gefragter Vorgang hat GP 0 (kein Puffer-Fall)',pv);
  if(ids.every(i=>V[i].saz-V[i].faz===0))add(auff,'netzplan: alle 6 kritisch',f.frage.slice(-80));return [[P],[gp]];},
 usv(f){const w=[...f.frage.split('. Geplant')[0].matchAll(/: (\d+) W/g)].map(m=>+m[1]);const res=+f.frage.match(/mit (\d+) % Reserve/)[1];const pf=zahl(f.frage.match(/Leistungsfaktor der USV ist ([\d,]+)/)[1]);
  const p=w.reduce((a,b)=>a+b,0)*(100+res)/100;const va=p/pf;if(!Number.isInteger(p)||Math.abs(va-Math.round(va))>1e-9)add(auff,'usv: nicht ganzzahlig (Fallback nach 200 Versuchen)',p+' W / '+va+' VA');return [[p],[Math.round(va*1000)/1000]];},
 dhcpbereich(f){const m=f.frage.match(/(?:Bereich|DHCP-Bereich) \d+\.\d+\.\d+\.(\d+) bis \d+\.\d+\.\d+\.(\d+)/);const s=+m[1],e=+m[2],g=e-s+1;if(e>254)add(fehl,'dhcp: Bereich über .254',e);
  if(/Split-Scope/.test(f.frage))return [[g*0.8],[g*0.2]];
  const x=f.frage.match(/Ausgeschlossen sind \d+\.\d+\.\d+\.(\d+) bis \d+\.\d+\.\d+\.(\d+)/);const ex=+x[2]-+x[1]+1;if(+x[2]>e)add(fehl,'dhcp: Ausschluss über Bereichsende',x[2]);
  const r=+f.frage.match(/gibt es (\d+) Reservierungen/)[1];return [[g],[g-ex-r]];},
 netzteil(f){const t=f.frage.split('. Geplant')[0];const w=[...t.matchAll(/(?<!à) (\d+) W/g)].map(m=>+m[1]);const res=+f.frage.match(/mit (\d+) % Reserve/)[1];
  const p=w.reduce((a,b)=>a+b,0)*(100+res)/100;if(!Number.isInteger(p))add(auff,'netzteil: nicht ganzzahlig',p);const G=[400,450,550,650,750,850,1000,1200];const g=G.find(x=>x>=p);if(g===undefined)add(fehl,'netzteil: über 1200',p);
  return [[p],[g]];},
};
const out=[];const varianten={};
for(const [art,e] of Object.entries(L.GENERATOREN)){if(art==='gantt')continue;const rng=mulberry(4711+art.length);let abw=0,laeufe=0;
 for(let i=0;i<N;i++){const f=e.fn(rng);laeufe++;nanCheck(art,f);const soll=eig[art](f);
  const eing=soll.map(x=>String(x[0]).replace('.',art==='subnetting'||art==='dhcpbereich'?'.':','));
  if(!ok(f,eing)){abw++;add(fehl,art+': eigene Rechnung ≠ App-Lösung',f.frage.slice(0,160)+' | eigen '+JSON.stringify(soll)+' | app '+JSON.stringify(f.antwort2||f.antwort));}
  // Eingabe-Varianten, die ein Lerner tippt
  const V=[];const a0=soll.map(x=>String(x[0]));
  if(['uebertragung','raid','datenmengen','raidk3','usv','netzteil'].includes(art)){const ein={uebertragung:'s',raid:'GB',raidk3:'GB',datenmengen:f.einheit,usv:'W',netzteil:'W'}[art];V.push(['Zahl+Einheit',[a0[0]+' '+ein,...a0.slice(1)]]);}
  if(art==='zahlensysteme'&&/Binär\)$/.test(f.frage.trim().replace(/\?\s*/,''))){const b=a0[0];if(b.length<8&&b.length>4){const r=b.length%4;V.push(['Nibbles von rechts',[b.slice(0,r)+' '+b.slice(r)]]);V.push(['mit führenden Nullen auf 8 Bit',[b.padStart(8,'0')]]);}}
  if(art==='zahlensysteme'&&/Hexadezimal\)$/.test(f.frage.trim().replace(/\?\s*/,'')))V.push(['Hex mit h',[a0[0]+'h']]);
  if(art==='subnetting'&&/Maske/.test(f.frage))V.push(['Präfix statt Maske',['/'+(32-Math.log2(+a0[1]+2)),a0[1]]]);
  if(art==='uebertragung'){const s=+a0[0];if(s>=60)V.push(['Minuten',[ (s/60).toString().replace('.',',')+' min']]);}
  for(const [nm,ev] of V){const k=art+' | '+nm;varianten[k]=varianten[k]||{n:0,ok:0,bsp:''};varianten[k].n++;if(ok(f,ev))varianten[k].ok++;else if(!varianten[k].bsp)varianten[k].bsp=ev.join(' / ')+' (App: '+JSON.stringify(f.antwort2||f.antwort)+')';}
 }
 out.push(art+': '+laeufe+' Läufe, Abweichungen '+abw);}
// Gantt separat
{const rng=mulberry(99);let nan=0;for(let i=0;i<N;i++){const g=L.GENERATOREN.gantt?L.GENERATOREN.gantt.fn(rng):L.genGantt(rng);const d=g.daten;if(!Number.isFinite(d.projektdauer)||d.vorgaenge.some(v=>!Number.isFinite(v.puffer)||v.puffer<0))nan++;}out.push('gantt: '+N+' Läufe, NaN/negativer Puffer '+nan);}
console.log(out.join('\n'));console.log('\n== FEHLER ==');for(const[k,v]of Object.entries(fehl))if(!k.endsWith('#'))console.log(k,'×'+fehl[k+'#'],'\n   ',v.join('\n    '));
console.log('\n== AUFFÄLLIG ==');for(const[k,v]of Object.entries(auff))if(!k.endsWith('#'))console.log(k,'×'+auff[k+'#'],'|',v.join(' ; '));
console.log('\n== EINGABE-VARIANTEN (richtig gewertet / gezogen) ==');for(const[k,v]of Object.entries(varianten))console.log(k,v.ok+'/'+v.n,v.bsp?'| z. B. falsch: '+v.bsp:'');
