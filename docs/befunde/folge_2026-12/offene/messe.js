// node messe.js <antworten.json> [vorschlag.json] [--alles]  Punkte je Antwort, heute und mit Vorschlag. Liest nur, der Pool bleibt unveraendert.
const g=require("./gem.js"),fs=require("fs"),W=g.W;
const L=require(W+"/tools/kern.js");const {PUNKTELISTE}=require(W+"/neu/src/kern/neutypen/punkteliste.ts");
const punkte=(f,a)=>{ if(!f.punkteliste){const s=L.einschaetzen(String(a),f).stufe;return {p:s==="richtig"?1:s==="teilweise"?.5:0,kp:{}};}
 const u=PUNKTELISTE.bewerte(f.punkteliste,a,f.musterloesung);return {p:Math.round(100*Math.min(1,u.reduce((n,e)=>n+(e.vorschlag?e.punkte:0),0)/PUNKTELISTE.maximum(f.punkteliste)))/100,kp:Object.fromEntries(u.map(e=>[e.id,!!e.vorschlag]))};};
const wende=(f,v)=>{const n=structuredClone(f);for(const x of v||[]){
 let m,ziel,k; if(m=/^punkteliste\.punkte\[(\w+)\]\.begriffe\[(\d+)\]$/.exec(x.feld)){const p=n.punkteliste.punkte.find(p=>p.id===m[1]);if(!p)throw Error(f.id+" "+x.feld);ziel=p.begriffe;k=+m[2];}
 else if(m=/^schluesselbegriffe\.pflicht\[(\d+)\]$/.exec(x.feld)){ziel=n.schluesselbegriffe.pflicht;k=+m[1];} else throw Error("Feld unbekannt "+f.id+" "+x.feld);
 if(ziel[k]===undefined)throw Error("Gruppe fehlt "+f.id+" "+x.feld);
 let l=[].concat(ziel[k]);for(const e of x.entferne||[]){if(!l.includes(e))throw Error("nicht da "+f.id+" "+e);l=l.filter(y=>y!==e);}
 ziel[k]=[...new Set([...l,...(x.ergaenze||[])])];}return n;};
exports.punkte=punkte;exports.wende=wende;
if(require.main===module){const a=process.argv.slice(2).filter(x=>!x.startsWith("--")),alles=process.argv.includes("--alles");
const ant=JSON.parse(fs.readFileSync(a[0])),v=a[1]?JSON.parse(fs.readFileSync(a[1])):{};const pool=Object.fromEntries(g.alle().map(f=>[f.id,f]));
for(const [id,l] of Object.entries(ant)){const f=pool[id],n=wende(f,v[id]?.vorschlag);
 const ft=f.punkteliste?.nennungen?String(f.frage).split(/(?<=[.!?])\s+/):f.frage;
 for(const x of [...l,{nr:"FRAGETEXT",art:"falsch",a:ft}]){const h=punkte(f,x.a),d=punkte(n,x.a);
 const fehlt=(x.kp||[]).filter(k=>!d.kp[k]),zuviel=x.kp?Object.keys(d.kp).filter(k=>d.kp[k]&&!x.kp.includes(k)):[];
 const schlecht=x.art==="richtig"?d.p<1:d.p>h.p||d.p>=1;
 if(alles||schlecht)console.log(`${id} ${x.nr} ${x.art} ${h.p} -> ${d.p}${d.p>h.p&&x.art==="falsch"?" !! FALSCHE STEIGT":""}${x.kp?` fehlt:${fehlt} zuviel:${zuviel}`:""} | ${x.nr==="FRAGETEXT"?"":JSON.stringify(x.a)}`);}}}
