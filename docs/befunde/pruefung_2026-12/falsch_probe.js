// Schickt je Frage viele sicher falsche Eingaben durch die Bewerter der App und meldet, was voll zaehlt.
const fs=require("fs"),path=require("path");const W=process.argv[2];
let s=fs.readFileSync(path.join(W,"docs/befunde/pruefung_2026-12/mess_d3.js"),"utf8");const D=path.join(W,"docs/befunde/pruefung_2026-12");
const M=new module.constructor();M.paths=module.paths;M.filename=path.join(D,"x.js");M._compile(s.slice(0,s.indexOf("/** Fehlende Angaben")).replace(/^#!.*\n/,"").replace(/__dirname/g,JSON.stringify(D))+"\nmodule.exports={punkte,muster,laden};",M.filename);
const {punkte,muster,laden}=M.exports;const st={},treffer=[];
const zahl=t=>[...t.matchAll(/\d+/g)].flatMap(m=>[1,-1,10].map(d=>t.slice(0,m.index)+(d===10?m[0]+"0":String(Number(m[0])+d))+t.slice(m.index+m[0].length)));
const wort=t=>["nicht "+t,"kein "+t,"keine "+t,t+" nicht","falsch","xyz","nie "+t,...zahl(t)];
const kons=t=>{const w=t.split(/\s+/),o=[...zahl(t)];w.forEach((x,i)=>{if(w.length>1)o.push(w.filter((_,j)=>j!==i).join(" "));if(/^[-/][A-Za-z]/.test(x)){o.push(w.map((y,j)=>j===i?x.slice(0,1)+"z":y).join(" "));}else if(i)o.push(w.map((y,j)=>j===i?y+"x":y).join(" "));else o.push(w.map((y,j)=>j===i?y.slice(0,-1):y).join(" "))});return o};
for(const f of laden().fragen){const t=f.typ==="bild"?"bild:"+(f.unterTyp||"mc"):f.typ;const a=st[t]??={fragen:0,muster1:0,proben:0,voll:0,fragenVoll:new Set()};a.fragen++;
 const prob=(x,info)=>{let p=0;try{p=punkte(f,x)}catch{p=0}a.proben++;if(p>=.999){a.voll++;a.fragenVoll.add(f.id);treffer.push([t,f.id,info??x])}};
 if((t==="mc"||t==="bild:mc")&&Array.isArray(f.optionen)){const n=f.optionen.length,ok=f.optionen.map((_,i)=>punkte(f,i));a.muster1+=ok.filter(x=>x===1).length===1;f.optionen.forEach((_,i)=>{if(i!==f.loesungIndex)prob(i)});continue}
 if(t==="mehrfach"){const n=f.optionen.length;a.muster1+=punkte(f,f.loesungIndizes)===1;const so=new Set(f.loesungIndizes);for(let m=0;m<2**n;m++){const w=[...Array(n).keys()].filter(i=>m>>i&1);if(w.length===so.size&&w.every(i=>so.has(i)))continue;prob(w)}continue}
 let mu=null;try{mu=muster(f)}catch{}if(mu===null||mu===undefined||t==="erklaeren"||t==="freitext"){continue}
 let ok=0;try{ok=punkte(f,mu)}catch{}a.muster1+=ok>=.999;
 if(t==="dropdown"&&!f.freitext){f.luecken.forEach((l,i)=>l.optionen.forEach((_,j)=>{if(j!==l.loesung)prob(mu.map((x,k)=>k===i?j:x))}));continue}
 if(Array.isArray(mu)&&mu.every(x=>typeof x==="string")){const g=t==="konsole"?kons:wort;mu.forEach((x,i)=>{for(const y of new Set(g(x)))if(y!==x&&!(f.aufgaben?.[i]?.akzeptiert||[]).includes(y)&&!((f.luecken?.[i]?.optionen||f.luecken?.[i])||[]).includes(y))prob(mu.map((z,k)=>k===i?y:z),(i+1)+": "+y+"   [statt "+x+"]")});continue}
 // neue Typen: Rechenweg-Ergebnis und Felder veraendern
 const w=mu.werte;if(w&&typeof w==="object"&&"ergebnis" in w){for(const y of [...zahl(String(w.ergebnis)),"-"+w.ergebnis,"0"])prob({werte:{...w,ergebnis:y}},"Ergebnis "+y+" [statt "+w.ergebnis+"]");continue}
 if(w&&typeof w==="object"&&!Array.isArray(w)&&t==="felder")for(const k in w){for(const y of typeof w[k]==="number"?[w[k]+1]:wort(String(w[k])))prob({werte:{...w,[k]:y}},k+": "+y+" [statt "+w[k]+"]")}
}
for(const t in st){const a=st[t];console.log(t.padEnd(18),"Fragen",a.fragen,"| Muster voll",a.muster1,"| falsche Proben",a.proben,"| voll gezaehlt",a.voll,"in",a.fragenVoll.size,"Fragen")}
fs.writeFileSync(process.argv[3],JSON.stringify(treffer));
const je={};for(const x of treffer)(je[x[0]]??=[]).push(x[1]+" "+JSON.stringify(x[2]));for(const t in je)console.log("\n## "+t+"\n"+je[t].filter((_,i,l)=>i%Math.max(1,Math.floor(l.length/22))===0).slice(0,24).join("\n"));
