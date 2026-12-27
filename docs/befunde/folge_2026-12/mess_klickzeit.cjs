#!/usr/bin/env node
/* mess_klickzeit.cjs (V1bb): Wie lange blockiert ein Klick auf „trifft zu“ in der Auswertung die Seite? Simulation mit den genannten Fragen und
   der ersten richtigen Antwort aus d3/V1.json. Ausgabe je Klick: Dauer/lange Aufgaben des Browsers in ms.
     node docs/befunde/folge_2026-12/mess_klickzeit.cjs <Wurzel mit gebautem v2/> [IDs] [1 = Profil]   27.12.2026, Zweig: 1.200 bis 1.700 ms */
const {chromium}=require("playwright");const {spawn}=require("child_process");const fs=require("fs");const W=require("path").resolve(__dirname,"../../.."),[root,ids="M08-610,M03-111,M01-007",prof]=process.argv.slice(2),port=String(9800+process.pid%150);
require(W+"/tools/kern.js");const {laden}=require(root+"/tools/pool_laden.js");const F=laden().fragen;const karten=ids.split(",").map(i=>F.find(f=>f.id===i));
const D=require(W+"/docs/befunde/pruefung_2026-12/d3/V1.json");
(async()=>{fs.writeFileSync("/tmp/kl.z"+port,root+"/v2");const d=spawn("python3",[root+"/tools/sichtpruefung/dienst.py","/tmp/kl.z"+port,port],{stdio:"ignore"});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:1280,height:850}});await p.goto(`http://127.0.0.1:${port}/#sim`);await p.getByRole("button",{name:"Prüfung starten"}).click();await p.getByLabel("Restzeit").waitFor();await p.waitForTimeout(400);
await p.evaluate(([k,a])=>{const l=JSON.parse(sessionStorage.fisi_ap1_simlauf);l.fragen=k;l.punkte=k.map(()=>100/k.length);l.antworten=a;l.idx=0;delete l.zeit;window.__l=JSON.stringify(l)},[karten,Object.fromEntries(karten.map((k,i)=>{const a=D[k.id].antworten[0].a;return [i,Array.isArray(a)?{felder:a}:{text:a}]}))]);
await p.evaluate(()=>sessionStorage.setItem("fisi_ap1_simlauf",window.__l));await p.reload();await p.getByRole("button",{name:"Weitermachen"}).click();await p.getByLabel("Restzeit").waitFor();
// echte Eingabe
for(let i=0;i<karten.length;i++){const a=D[karten[i].id].antworten[0].a;if(Array.isArray(a))for(let j=0;j<a.length;j++)await p.getByLabel(`Nennung ${j+1}`,{exact:true}).fill(a[j]);else await p.getByLabel("Deine Antwort",{exact:true}).fill(a);if(i<karten.length-1)await p.getByRole("button",{name:"Weiter →"}).click()}
await p.getByRole("button",{name:"Abgeben",exact:true}).click();await p.getByRole("button",{name:"Jetzt abgeben"}).click();
const k=p.locator('[data-slot="accordion-trigger"]');await k.first().waitFor();await p.waitForTimeout(500);
await p.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({entryTypes:["longtask"]})});
const c=prof&&await p.context().newCDPSession(p);if(c){await c.send("Profiler.enable");await c.send("Profiler.start")}
for(let i=0;i<karten.length;i++){await k.nth(i).click();await p.waitForTimeout(400);const n=await p.locator('[data-state=open] button[aria-label$=": trifft zu"]').count();
const aus=[];for(let j=0;j<Math.min(n,4);j++){aus.push(await p.evaluate(async(j)=>{const e=[...document.querySelectorAll('[data-state=open] button[aria-label$=": trifft zu"]')][j];window.__lt.length=0;const t=performance.now();e.click();let last=performance.now();for(let q=0;q<400;q++){await new Promise(r=>setTimeout(r,5));const n=performance.now();if(n-last>40){last=n;q=0;window.__z=n}else last=n;if(n-t>400&&n-(window.__z??t)>300)break}return Math.round((window.__z??t)-t)+"ms/"+window.__lt.map(x=>x[1]).join("+")},j))}
console.log(root.split("/").pop(),karten[i].id,"Punkte",n,aus.join("  "));await k.nth(i).click();await p.waitForTimeout(250)}
if(c){const {profile}=await c.send("Profiler.stop");const self={};const dt=profile.timeDeltas;const by=new Map(profile.nodes.map(n=>[n.id,n]));profile.samples.forEach((s,i)=>{const n=by.get(s).callFrame;const key=n.functionName+" "+n.url.split("/").pop()+":"+n.columnNumber;self[key]=(self[key]||0)+dt[i]/1000});console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>Math.round(x[1])+" "+x[0]).join("\n"))}
}finally{await b.close();d.kill()}})().catch(e=>{console.error(e.message.slice(0,400));process.exit(1)})
