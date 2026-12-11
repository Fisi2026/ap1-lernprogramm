// Erzeugt aenderungen_pool_c_rest.json (alt = Ist-Wert aus dem Pool). Aufruf im Repo-Wurzelordner:
//   node docs/befunde/zugprobe_2026-12/aenderungen_pool_c_rest_quelle.js
const path=require("path"),fs=require("fs");const {laden}=require(path.resolve("tools/pool_laden.js"));
const {fragen}=laden();const A=[];const hol=(id,p)=>p.reduce((o,k)=>o[k],fragen.find(x=>x.id===id));
const setze=(id,pfad,neu,fund)=>A.push({id,pfad,alt:hol(id,pfad),neu,fund});
const dazu=(id,pfad,mehr,fund)=>setze(id,pfad,[...hol(id,pfad),...mehr],fund);
// 1) Freitext-Synonyme (P3_rest_freitext_lauf.txt)
const FT=[["M01-008",0,["über Plan","teurer als geplant","Mehrkosten"]],["M01-008",2,["zu niedrig geschätzt","Altdaten"]],
["M01-013",0,["gut und was schlecht lief","gut und schlecht lief"]],["M01-013",1,["Erfahrungen schriftlich","Erfahrungen festhalten","Erfahrungen dokumentieren"]],["M01-013",2,["Folgeprojekte","Fehler nicht wiederholt"]],
["M01-106",0,["Konkret"]],["M01-106",2,["mit Termin","Stichtag","Deadline"]],
["M01-111",0,["der Bot"]],["M01-111",1,["Kategorie zu","kategorisiert"]],["M01-111",2,["Kunden ärgern","Kundenzufriedenheit","braucht einen Menschen"]],
["M01-604",1,["Verantwortlichkeiten"]],["M02-006",0,["gewichtete Bewertung","gewichteten Bewertung"]],["M02-011",2,["Endpunktzahl","addiert"]],
["M02-115",1,["wie viele Seiten","Seiten drucken"]],["M03-012",2,["Einsatzzeit","Einsatzdauer"]],["M03-117",3,["gegen Spiegelungen"]],
["M03-840",0,["eigenen Broadcast-Bereich","eigenes Netz"]],
["M04-229",2,["bleiben im eigenen Haus"]],["M04-316",2,["keinem Gerät","keinem vertraut"]],["M04-750",1,["Dauerping"]],
["M05-005",0,["Anmeldung an der Domäne","Netzlaufwerke"]],["M06-546",2,["Wiederaufbau"]],
["M08-610",0,["Ausbildungsziel"]],["M08-338",2,["Billigpreis"]]];
for(const [id,i,m] of FT)dazu(id,["schluesselbegriffe","pflicht",i],m,"P3_rest Fund 1: Synonym");
// 2) Lückentext-Alternativen
for(const [id,i,m] of [["M03-311",0,["Einkauf"]],["M03-311",1,["Fertigung","Herstellung"]],["M03-311",2,["Vertrieb","Verkauf"]],["M03-311",3,["unterstützende Prozesse"]],
["M04-121",0,["Netz-ID","Netzwerk-ID","Netz-ID (Netzanteil)"]],["M04-121",1,["Host-ID","Hostteil"]],["M04-121",2,["Präfix","Präfixnotation","Präfix-Notation"]],
["M02-207",0,["Gliederung"]],["M02-207",1,["Lösungskonzept"]],["M02-207",2,["Varianten"]],["M05-114",1,["Fehlerentdeckungskosten"]],
["M07-418",1,["Organisationsplan"]],["M07-224",1,["schlüssige","schlüssig"]],
["M05-113",0,["DIN ISO 9000","EN ISO 9000","DIN EN ISO 9000:2015"]],["M05-113",1,["DIN ISO 9001","EN ISO 9001"]],["M05-113",2,["KVP-Prozess"]]])
 dazu(id,["luecken",i],m,"P3_rest Fund 5: Schreibweise");
// 3) Rechenassistent-Textschritte (M02-535, M04-538 samt Varianten)
const schritt=(id,pre,i,m)=>dazu(id,[...pre,"schritte",i,"loesung"],m,"P3: Eingabeformat");
for(const [pre,v,p] of [[[],"0,45","0.45"],[["varianten",0],"0,60",null],[["varianten",1],"0,50",null]]){
 const m=[`B ${v}`,`${v} Punkte`,`B, ${v} Punkte`,`B ${v} Punkte`,`Dienstleister B, ${v} Punkte`,`Dienstleister B mit ${v} Punkten`];if(p)m.push(p);schritt("M02-535",pre,2,m)}
for(const [pre,maske,hosts,netz,schr] of [[[],"255.255.255.224",30,"192.168.10",32],[["varianten",0],"255.255.255.192",62,"192.168.20",64],[["varianten",1],"255.255.255.240",14,"172.16.5",16]]){
 schritt("M04-538",pre,1,[maske]);schritt("M04-538",pre,2,[`${hosts} Hosts`,`${hosts} Adressen`]);
 const n=[0,1,2,3].map(k=>`${netz}.${k*schr}`);schritt("M04-538",pre,3,[n.join(" "),n.join("; "),n.join(",")])}
// 4) M06-542: Vollbackup wöchentlich statt täglich (sonst wäre das differenzielle Backup sinnlos)
const ers=(pfad,von,nach)=>{const alt=hol("M06-542",pfad);if(alt.split(von).length!==2)throw new Error("nicht genau einmal: "+von);
 const z=A.find(x=>x.id==="M06-542"&&x.pfad.join()===pfad.join());if(z)z.neu=z.neu.replace(von,nach);else setze("M06-542",pfad,alt.replace(von,nach),"P3: Szenario unsinnig")};
ers(["frage"],"Täglich wird ein Vollbackup von {vollMB} MB durchgeführt.","Jeden Sonntag wird ein Vollbackup von {vollMB} MB durchgeführt.");
ers(["schritte",0,"text"],"({tage} Tage × {vollMB} MB pro Tag)","({tage} ÷ 7 Wochen × {vollMB} MB je Sonntag)");
setze("M06-542",["schritte",0,"formel"],"tage/7*vollMB","P3: Szenario unsinnig");
ers(["erklaerungLang"],"• Schritt 1: {tage} Tage × {vollMB} MB = {s1} MB für alle Vollbackups.","• Schritt 1: {tage} ÷ 7 Wochen × {vollMB} MB je Sonntags-Vollbackup = {s1} MB für alle Vollbackups.");
ers(["erklaerungLang"],"Merke: Bei täglicher Vollsicherung sparen die zusätzlichen differenziellen Sicherungen keinen Speicher – sie senken den möglichen Datenverlust zwischen zwei Vollsicherungen","Merke: Ein differenzielles Backup sichert alles seit der letzten Vollsicherung; zur Wiederherstellung genügen die letzte Vollsicherung und das letzte differenzielle Backup. Die werktäglichen Läufe senken den möglichen Datenverlust zwischen zwei Vollsicherungen");
fs.writeFileSync(path.join(__dirname,"aenderungen_pool_c_rest.json"),"[\n"+A.map(z=>" "+JSON.stringify(z)).join(",\n")+"\n]\n");
console.log(A.length,"Zeilen");
