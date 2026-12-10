// P3-Rest2: Prüfungssimulation messen (echte Funktionen aus neu/src/kern). Aufruf: node sim.js pool.json faelle.json
const path=require('path');const R=p=>require(path.resolve(p));
const P0=R('neu/src/kern/pruefung.ts');const P=P0;const MS=f=>Math.max(1,Math.round(f.reduce((s,x)=>s+(P.metaFuer(x).sek||0),0)/60));
// Nachbau der duennen Huellen aus simulation.ts/simablauf.ts (laden in Node nicht wegen @/-Import): Zeilen simulation.ts:52-57, 69-87, 98-101, 108-113, 122-124
const S={punkteVerteilung:()=>P.wuerfelPunkte(4,20,30,100),ergebnis:(F,t,p)=>P.simErgebnis(F,t,p)};
const A={bereiteLauf:(st,n,pkt,arr,fl)=>{const p=P.baueAP1Pruefung({pool:arr,faelle:fl,benutzt:[],anzahl:Math.max(12,Math.min(80,n||40)),punkte:pkt});const F=p.fragen.filter(f=>typeof f.id==='string'&&typeof f.frage==='string'&&typeof f.thema==='string');return F.length<8?null:{lauf:{fragen:F,dauerMin:MS(F)}};}};
const T=R('neu/src/kern/teilpunkte.ts'),B=R('neu/src/kern/bewertung.ts');
const pool=require(path.resolve(process.argv[2]));const faelle=require(path.resolve(process.argv[3]));
const arr=Array.isArray(pool)?pool:pool.fragen;const fl=Array.isArray(faelle)?faelle:(faelle.faelle||Object.values(faelle));
let seed=7;Math.random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// 1) Punkteverteilung
{let bad=0,min=99,max=0;for(let i=0;i<10000;i++){const p=S.punkteVerteilung();if(p.reduce((a,b)=>a+b,0)!==100||p.length!==4)bad++;min=Math.min(min,...p);max=Math.max(max,...p);}console.log('punkteVerteilung 10000x: Summe≠100',bad,'min',min,'max',max);}
// 2) Notenschlüssel an den Grenzen
console.log('Note:',[100,92,91.9,81,80.9,67,66.9,50,49.9,30,29.9,0,NaN].map(p=>p+'→'+P.note(p).note+(P.note(p).bestanden?'b':'')).join(' '));
// 3) Läufe: Dauer, Anzahl, Anteil offener, Wirkung fehlender Selbstbewertung
const N=300;const st={};const dauer=[],anz=[],offen=[],noteOhne=[],noteMit=[],prozOhne=[],prozMit=[],mitte=[];let rundGrenze=0,fz=0;
for(let i=0;i<N;i++){const pkt=S.punkteVerteilung();const l=A.bereiteLauf({...st,simUsedIds:[]},40,pkt,arr,fl,Date.now());if(!l){console.log('kein Lauf');continue;}
 const F=l.lauf.fragen;dauer.push(l.lauf.dauerMin);anz.push(F.length);const off=F.map((f,j)=>T.istOffen(f)?j:-1).filter(j=>j>=0);offen.push(off.length);
 const voll=F.map(f=>T.istOffen(f)?0:1);           // alle automatisch bewertbaren richtig, Selbstbewertung nicht gesetzt
 const e0=S.ergebnis(F,voll,pkt);noteOhne.push(e0.note.note);prozOhne.push(e0.prozent);
 const e1=S.ergebnis(F,F.map(()=>1),pkt);noteMit.push(e1.note.note);prozMit.push(e1.prozent);
 // gradeSim direkt auf offene Frage mit Musterlösung als Antwort
 for(const j of off){const f=F[j];if(B.gradeSim(f,{text:f.musterloesung||'x',selbst:true})===false)fz++;}
 // Rundung: exakte Summe gegen Summe der auf 0,1 gerundeten Aufgabenpunkte, Anteil 0,7 zufällig
 const teil=F.map(()=>Math.random()<0.5?1:Math.random()*0.99);const je=P.aufgabenPunkte(F,teil,pkt);
 const exakt=je.reduce((s,a)=>{const idx=F.map((f,k)=>P.aufgabeVon(f)===a.aufgabe?k:-1).filter(k=>k>=0);return s+a.maxPunkte*idx.reduce((x,k)=>x+teil[k],0)/idx.length},0);
 const er=S.ergebnis(F,teil,pkt);if(Math.abs(er.punkte-exakt)>0.05)rundGrenze++;
 // Mitte: 70 % der automatisch bewertbaren richtig, offene ohne Selbstbewertung vs. mit 0,5
 const t70=F.map(f=>T.istOffen(f)?0:(Math.random()<0.7?1:0));const t70s=F.map((f,k)=>T.istOffen(f)?0.7:t70[k]);mitte.push([S.ergebnis(F,t70,pkt).prozent,S.ergebnis(F,t70s,pkt).prozent]);
}
const st5=a=>{const s=[...a].sort((x,y)=>x-y);return 'min '+s[0]+' · median '+s[s.length>>1]+' · max '+s[s.length-1];};
const hist=a=>{const h={};a.forEach(x=>h[x]=(h[x]||0)+1);return JSON.stringify(h);};
console.log('Läufe',N,'(40 Fragen angefordert, leerer Stand)');console.log('Fragen je Lauf:',st5(anz));console.log('vorgeschlagene Dauer (min):',st5(dauer));
console.log('offene Aufgaben (freitext/erklaeren) je Lauf:',st5(offen));
console.log('Alles richtig, Selbstbewertung NICHT gesetzt: Prozent',st5(prozOhne),'| Noten',hist(noteOhne));
console.log('Alles richtig, Selbstbewertung 1: Prozent',st5(prozMit),'| Noten',hist(noteMit));
console.log('gradeSim(offene Frage, Musterlösung) = false:',fz,'mal (fließt NICHT in die Note: bewerte() nimmt für offene Typen die Selbstbewertung)');
console.log('Rundungsabweichung Summe gerundeter Aufgabenpunkte vs. exakt > 0,05:',rundGrenze,'von',N);
const d=mitte.map(([a,b])=>b-a);console.log('70 % richtig: ohne vs. mit Selbstbewertung 0,7 – Unterschied Prozentpunkte',st5(d.map(x=>Math.round(x*10)/10)));
const kipp=mitte.filter(([a,b])=>P.note(a).bestanden!==P.note(b).bestanden).length;console.log('davon kippt bestanden/nicht bestanden:',kipp,'von',N);
