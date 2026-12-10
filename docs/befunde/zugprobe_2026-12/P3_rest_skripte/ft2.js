const L=require(process.argv[2]+'/tools/kern.js');
const F=require(process.argv[3]);const by={};for(const f of F)by[f.id]=f;
const T=[
["M08-325","Hoffmann ist kein Istkaufmann nach § 1 HGB, er ist Kleingewerbetreibender und kann Kannkaufmann nach § 2 HGB werden."],
["M08-325","Hoffmann ist Istkaufmann? Nein. Er ist Kleingewerbetreibender und kann Kannkaufmann nach § 2 HGB werden."],
["M08-014","Die Tätigkeit ist nicht zulässig, sie ist ausbildungsfremd und verstößt gegen § 14 BBiG. Ansprechpartner: IHK oder Betriebsrat."],
["M08-014","Die Tätigkeit ist unzulässig, sie ist ausbildungsfremd und verstößt gegen § 14 BBiG. Ansprechpartner: IHK oder Betriebsrat."],
["M02-016","Skonto ist ein Nachlass für schnelles Zahlen; hochgerechnet ca. 24,5 % Jahreszins."],
["M03-840","Jedes VLAN ist eine eigene Broadcastdomäne. Innerhalb wird über Schicht 2 (MAC) vermittelt, zwischen den VLANs routet der Layer-3-Switch."],
["M03-840","Jedes VLAN ist eine eigene Broadcastdomäne. Innerhalb wird anhand der MAC-Adressen vermittelt, zwischen den VLANs routet der Layer-3-Switch."],
["M04-566","Der Router ist ein Rogue-DHCP-Server. DHCP-Snooping aktivieren, Uplink als trusted markieren."],
["M04-566","Der Router ist ein unerlaubter DHCP-Server. DHCP-Snooping aktivieren, Uplink als trusted markieren."],
["M07-007","Ein SLA ist eine Vereinbarung über die Servicequalität mit Kennzahlen wie Verfügbarkeit."],
["M07-007","Ein SLA ist ein Vertrag über die Servicequalität mit messbaren Werten wie Verfügbarkeit."],
["M06-007","Namen werden durch Kennungen ersetzt; über eine getrennt gespeicherte Zuordnungsliste ist die Person wieder bestimmbar. Es bleiben personenbezogene Daten."],
["M01-007","R1: Vermindern durch Vertretungsregelung. R2: Vermindern durch zweiten Lieferant."],
["M01-007","R1: Risiko verringern durch eine Stellvertreterin. R2: Risiko senken durch einen Ausweich-Lieferanten."],
["M04-112","Ein VPN baut eine verschlüsselte Verbindung (Tunnel) über das Internet auf."],
["M05-001","PDCA: Plan, Do, Check, Act – ein Kreislauf, der sich ständig wiederholt."],
["M01-115","Ein Sprint ist eine Timebox von 2-4 Wochen, am Ende steht ein lauffähiges Produktinkrement; Sprints wiederholen sich."],
["M01-115","Ein Sprint ist ein fester Zeitraum von 2-4 Wochen, in dem ein lauffähiges Teilprodukt entsteht; danach folgt der nächste Sprint."],
];
for(const [id,a] of T){const r=L.gradeTeilpunkte(a,by[id]);console.log(id,r.stufe,r.prozent+'%','fehlt:',r.fehlendPflicht.join(' | '),' ::',a.slice(0,60));}
