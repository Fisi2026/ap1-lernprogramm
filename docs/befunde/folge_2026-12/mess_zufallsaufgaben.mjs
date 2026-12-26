/* Rechnet die Zufallsaufgaben unabhaengig von der App nach (Leitung, 26.12.2026): je 5.000 Ziehungen, Angaben nur aus dem Fragetext, beim Netzplan aus den Vorgaengen.
   Aufruf: node docs/befunde/folge_2026-12/mess_zufallsaufgaben.mjs ; eine Zeile ROT = Abweichung. RAID, USV und Netzteil prueft schon generatoren.k3.test.ts. */
import {GENERATOREN as G} from "../../../neu/src/kern/generatoren.ts";
function plan(v){const M=Object.fromEntries(v.map(x=>[x.id,x])),f={};const FEZ=i=>f[i]??=(Math.max(0,...M[i].vorgaenger.map(FEZ))+M[i].dauer);const T=Math.max(...v.map(x=>FEZ(x.id)));const l={};const SEZ=i=>l[i]??=Math.min(T,...v.filter(x=>x.vorgaenger.includes(i)).map(x=>SEZ(x.id)-x.dauer));const o={};for(const x of v)o[x.id]={FAZ:FEZ(x.id)-x.dauer,FEZ:FEZ(x.id),SAZ:SEZ(x.id)-x.dauer,SEZ:SEZ(x.id),GP:SEZ(x.id)-FEZ(x.id)};return[T,o]}
function seed(s){let a=s>>>0;return()=>{a=(a+0x6d2b79f5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const N=5000,bad={},ok={},Z=s=>Number(String(s).replace(/\./g,'').replace(',','.'));
const p=(k,q,c,e)=>{c?ok[k]=(ok[k]||0)+1:(bad[k]??=[]).push([e,q.frage.slice(0,220),q.antwort??q.antwort2])};
const ip=s=>s.split('.').reduce((a,b)=>a*256+ +b,0),st=n=>[24,16,8,0].map(b=>Math.floor(n/2**b)%256).join('.');
const B={'Binär':2,'Oktal':8,'Dezimal':10,'Hexadezimal':16}; let m;
for(let s=0;s<N;s++){
 let q=G.uebertragung.fn(seed(s)); m=q.frage.match(/von ([\d.,]+) GB.*mit ([\d.,]+) Mbit/); p('uebertragung',q,Math.abs(Z(q.antwort[0])-Z(m[1])*8000/Z(m[2]))<.01);
 q=G.subnetting.fn(seed(s)); const f=q.frage,a=q.antwort2;
 if(m=f.match(/mindestens (\d+) Hosts/)){let h=2;while(2**h-2<+m[1])h++; p('subnetting-host',q,a[0][0]==st(2**32-2**h)&&a[0][1]=='/'+(32-h)&&a[1][0]==String(2**h-2),h)}
 else if(m=f.match(/Netz ([\d.]+)\/(\d+) wird in (\d+) .*das (\d+)\. Subnetz/)){const g=2**(32- +m[2])/+m[3],n=ip(m[1])+(+m[4]-1)*g; p('subnetting-n',q,a[0][0]==st(n)&&a[1][0]==st(n+g-1),st(n))}
 else {m=f.match(/Netz ([\d.]+)\/(\d+) soll in (\d+)/);const x=+m[2]+Math.log2(+m[3]);p('subnetting-teil',q,a[0][1]==String(x)&&a[1][0]==String(2**(32-x)-2),x)}
 q=G.zahlensysteme.fn(seed(s)); m=q.frage.match(/um: ([0-9A-F]+) \((.+?)\) = \? \((.+?)\)/); p('zahlen',q,q.antwort.every(y=>parseInt(y.replace(/ /g,''),B[m[3]])===parseInt(m[1],B[m[2]])));
 q=G.datenmengen.fn(seed(s)); const d=q.frage,w=Z(d.match(/(?:mit|ist|überträgt|um:|hat) ([\d.,]+) /)[1]); const e=/beschriftet/.test(d)?w*1e9/2**30:/Mbit sind/.test(d)?w*8:/Gibit/.test(d)?w*1e9/2**30:/KiB/.test(d)?w*1024:/GiB \(Gib/.test(d)?w*2**30/1e9:NaN; const nk=/auf (\d)/.exec(d)?.[1]??0; p('datenmengen',q,Math.abs(Z(q.antwort[0])-e)<=.5*10**-nk+1e-9,e);
 for(const k of ['netzplan']){const g=G[k]; if(!g) continue; q=g.fn(seed(s)); const v=q.daten.vorgaenge,[T,o]=plan(v); let c=q.daten.projektdauer===T&&v.every(x=>x.faz===o[x.id].FAZ&&x.fez===o[x.id].FEZ&&x.saz===o[x.id].SAZ&&x.sez===o[x.id].SEZ&&x.gp===o[x.id].GP);
  for(const x of v){const nf=v.filter(y=>y.vorgaenger.includes(x.id)); const fp=(nf.length?Math.min(...nf.map(y=>o[y.id].FAZ)):T)-o[x.id].FEZ; if(x.fp!==fp)c=false}
  if(JSON.stringify(q.daten.kritisch)!==JSON.stringify(v.filter(x=>o[x.id].GP===0).map(x=>x.id)))c=false; if(q.antwort2[0][0]!==String(T))c=false; p(k,q,c,T)}
 q=G.dhcpbereich.fn(seed(s)); const z=[...q.frage.matchAll(/\d+\.\d+\.\d+\.(\d+)(?!\/)/g)].map(x=>+x[1]),r=q.frage; 
 if(/80\/20/.test(r)){const i=r.match(/Bereich [\d.]+\.(\d+) bis [\d.]+\.(\d+)/),n=i[2]-i[1]+1;p('dhcp8020',q,q.antwort2[0][0]==String(n*.8)&&q.antwort2[1][0]==String(n*.2),n)}
 else{const i=r.match(/Bereich [\d.]+\.(\d+) bis [\d.]+\.(\d+)/),x=r.match(/sind [\d.]+\.(\d+) bis [\d.]+\.(\d+)/),y=r.match(/(\d+) Reservierungen/);if(!i||!x||!y){p('dhcp-andere',q,false,'Form');continue}const n=i[2]-i[1]+1;p('dhcp-aus',q,q.antwort2[0][0]==String(n)&&q.antwort2[1][0]==String(n-(x[2]-x[1]+1)-y[1]),n)}
}
console.log(ok); for(const k in bad) console.log('ROT',k,bad[k].length,JSON.stringify(bad[k].slice(0,3)));
