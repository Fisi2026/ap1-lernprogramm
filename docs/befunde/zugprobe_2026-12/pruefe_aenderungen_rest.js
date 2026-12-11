// Prüft aenderungen_pool_c_rest.json: (1) alt stimmt exakt, (2) Wirkprobe mit tools/kern.js, (3) Gegenproben.
// Aufruf im Repo-Wurzelordner: node docs/befunde/zugprobe_2026-12/pruefe_aenderungen_rest.js [--probe|--einspielen]
// --einspielen schreibt pool/*.json (nur zum Probelauf, danach `git checkout -- pool`).
const path=require("path"),fs=require("fs");const {laden}=require(path.resolve("tools/pool_laden.js"));const L=require(path.resolve("tools/kern.js"));
const {fragen}=laden();const hol=id=>fragen.find(x=>x.id===id);const j=JSON.stringify;
const A=JSON.parse(fs.readFileSync(path.join(__dirname,"aenderungen_pool_c_rest.json"),"utf8"));
const probe=process.argv.includes("--probe");if(probe)A[0]={...A[0],alt:[...A[0].alt,"X"]};
const setze=(f,z)=>{const e=z.pfad.slice(0,-1).reduce((o,k)=>o&&o[k],f),k=z.pfad[z.pfad.length-1];if(!e||j(e[k])!==j(z.alt))return false;e[k]=JSON.parse(j(z.neu));return true};
let fehler=0;for(const z of A){const f=hol(z.id);if(!f||!setze(f,z)){console.log("FEHLER",z.id,j(z.pfad),"alt stimmt nicht");fehler++}}
console.log(`alt-Abgleich: ${A.length-fehler} von ${A.length} ok`);
if(probe){console.log(fehler===1?"PROBE ok":"PROBE FEHLGESCHLAGEN");process.exit(fehler===1?0:1)}
const AN=require("./P3_rest_freitext_antworten.json");const st={};
for(const id of new Set(A.filter(z=>z.pfad[0]==="schluesselbegriffe").map(z=>z.id))){const r=L.gradeTeilpunkte(AN[id][0],hol(id));st[r.stufe]=(st[r.stufe]||[]).concat(r.stufe==="richtig"?id:`${id}(${r.fehlendPflicht.join(" + ")})`)}
for(const k in st)console.log("FT",k,st[k].length,st[k].join(" "));
const GP=[["M01-106","Das Netzwerk soll konkret schneller werden."],["M04-112","Ein VPN ist eine unverschlüsselte Verbindung über das Internet."],
["M04-750","Den Server einmal neu starten und kurz anpingen."],["M06-546","RAID 5 hat Parität, RAID 10 spiegelt."],["M03-012","TCO ist der Kaufpreis eines Geräts."],
["M04-316","Zero Trust heißt, dass man allen im Firmennetz vertraut."],["M01-111","Ein Chatbot ist praktisch."]];
for(const [id,a] of GP){const r=L.gradeTeilpunkte(a,hol(id));console.log("GP",id,r.stufe);if(r.stufe==="richtig")fehler++}
let n=0,ok=0;for(const z of A.filter(z=>z.pfad[0]==="luecken"||z.pfad.includes("loesung")))for(const x of z.neu.slice(z.alt.length)){n++;if(L.gradeLuecke(z.neu,x))ok++;else console.log("FEHLER nimmt nicht an",z.id,x)}
console.log(`Lücken/Schritte: ${ok} von ${n} neuen Schreibweisen angenommen`);if(ok!==n)fehler++;
for(const [id,i,x] of [["M04-121",0,"Netzteil"],["M04-121",1,"Netz-ID"],["M03-311",0,"Verkauf"],["M07-224",0,"schlüssige"],["M05-113",0,"ISO 9001"]]){const r=L.gradeLuecke(hol(id).luecken[i],x);console.log("GP",id,i,x,r?"ANGENOMMEN":"abgelehnt");if(r)fehler++}
if(process.argv.includes("--einspielen")){let g=0;for(const d of fs.readdirSync("pool").filter(d=>d.endsWith(".json"))){const p="pool/"+d,roh=JSON.parse(fs.readFileSync(p,"utf8"));if(!Array.isArray(roh))continue;let hat=false;
for(const z of A){const f=roh.find(x=>x&&x.id===z.id);if(f&&setze(f,JSON.parse(j(z)))){g++;hat=true}}if(hat)fs.writeFileSync(p,JSON.stringify(roh,null,2)+"\n")}
console.log("eingespielt",g,"von",A.length);
}
process.exit(fehler?1:0);
