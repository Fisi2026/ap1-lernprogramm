// Prüft aenderungen_pool_c.json gegen den aktuellen Pool: (1) alt stimmt exakt, (2) Wirkprobe mit echten
// Bewertungsfunktionen (tools/kern.js) am in-memory geänderten Pool. Aufruf im Repo-Wurzelordner:
//   node docs/befunde/zugprobe_2026-12/pruefe_aenderungen.js [--probe]
// --probe: verfälscht eine alt-Zeile im Speicher und verlangt, dass sie als FEHLER gemeldet wird (Gegenprobe).
const path=require("path");const {laden}=require(path.resolve("tools/pool_laden.js"));const L=require(path.resolve("tools/kern.js"));
const {fragen,faelle}=laden();const hol=id=>fragen.find(x=>x.id===id)||faelle.find(x=>x.id===id);
const A=JSON.parse(require("fs").readFileSync(path.join(__dirname,"aenderungen_pool_c.json"),"utf8"));
if(process.argv.includes("--probe")){A[0]=Object.assign({},A[0],{alt:A[0].alt+"X"})}
const gleich=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let fehler=0;
for(const z of A){const f=hol(z.id);if(!f){console.log("FEHLER",z.id,"fehlt");fehler++;continue}
 const eltern=z.pfad.slice(0,-1).reduce((o,k)=>o&&o[k],f),k=z.pfad[z.pfad.length-1];
 const ist=eltern?eltern[k]:undefined;const ok=z.alt===null?ist===undefined:gleich(ist,z.alt);
 if(!ok){console.log("FEHLER",z.id,JSON.stringify(z.pfad),"alt stimmt nicht");fehler++;continue}
 eltern[k]=JSON.parse(JSON.stringify(z.neu))}
console.log(`alt-Abgleich: ${A.length-fehler} von ${A.length} ok`);
// Wirkprobe (vorher am Ur-Pool falsch/teilweise gemessen: P3_rest_freitext_lauf.txt, P3_rest_konsole_lauf.txt)
const FT=[["M08-325","Hoffmann ist kein Istkaufmann, er ist Kleingewerbetreibender und kann Kannkaufmann nach § 2 HGB werden."],
["M08-014","Die Tätigkeit ist nicht zulässig, sie ist ausbildungsfremd und verstößt gegen § 14 BBiG. Ansprechpartner: IHK oder Betriebsrat."],
["M02-016","Skonto ist ein Nachlass für schnelles Zahlen; hochgerechnet ca. 24,5 % Jahreszins."],
["M04-566","Der Router ist ein unerlaubter DHCP-Server. DHCP-Snooping aktivieren, Uplink als trusted markieren."],
["M07-007","Ein SLA ist ein Vertrag über die Servicequalität mit messbaren Werten wie Verfügbarkeit."],
["M06-007","Namen werden durch Kennungen ersetzt; über eine getrennt gespeicherte Zuordnungsliste ist die Person wieder bestimmbar. Es bleiben personenbezogene Daten."],
["M01-007","R1: Risiko verringern durch eine Stellvertreterin. R2: Risiko senken durch einen Ausweich-Lieferanten."],
["M01-115","Ein Sprint ist ein fester Zeitraum von 2-4 Wochen, in dem ein lauffähiges Teilprodukt entsteht; danach beginnt der nächste Sprint."],
// Gegenproben, die NICHT richtig werden dürfen
["M08-325","Hoffmann ist Istkaufmann, weil er ein Gewerbe betreibt."],["M08-014","Die Tätigkeit ist zulässig."]];
for(const [id,a] of FT){const r=L.gradeTeilpunkte(a,hol(id));console.log("FT",id,r.stufe,r.prozent+"%","fehlt:",r.fehlendPflicht.join(" | ")||"-","::",a.slice(0,50))}
const KO=[["M04-982",0,"nmcli device"],["M04-982",1,"nmcli connection"],["M04-916",2,"kill -15 4321"],["M04-916",2,"kill -term 4321"],["M04-916",2,"kill -9 4321"]];
for(const [id,i,e] of KO){const f=hol(id);const ok=f.aufgaben[i].akzeptiert.some(x=>L.befehlSchluessel(x)===L.befehlSchluessel(e));console.log("KO",id,i,JSON.stringify(e),ok?"richtig":"falsch")}
if(process.argv.includes("--probe")){console.log(fehler===1?"PROBE ok (verfälschte Zeile erkannt)":"PROBE FEHLGESCHLAGEN");process.exit(fehler===1?0:1)}
// Gegenproben aus der pruefer-Runde 10.12. (falsche Antworten dürfen NICHT „richtig“ werden)
for(const [id,a] of [["M01-007","R1: Vertretungsregelung, Typ Vermeiden, senkt das Risiko; R2: zweiter Lieferant, Typ Übertragen."],
["M06-007","Es bleiben personenbezogene Daten, aber die Zuordnungstabelle wird gelöscht, die Person ist nicht mehr bestimmbar."],
["M04-566","DHCP-Snooping einschalten, nur trusted Ports dürfen Offers senden, an anderen Ports nicht erlaubt."],
["M07-007","Ein SLA regelt vertrauliche Kennzahlen wie Verfügbarkeit."]]){const r=L.gradeTeilpunkte(a,hol(id));console.log("GP",id,r.stufe,r.prozent+"%")}
process.exit(fehler?1:0);
