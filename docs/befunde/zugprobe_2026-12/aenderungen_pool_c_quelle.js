// Erzeugt aenderungen_pool_c.json aus dem aktuellen Pool (alt = exakter Ist-Wert, neu = Ist-Wert mit Ersetzungen).
// Aufruf im Repo-Wurzelordner: node docs/befunde/zugprobe_2026-12/aenderungen_pool_c_quelle.js
const fs=require("fs"),path=require("path");const {laden}=require(path.resolve("tools/pool_laden.js"));
const {fragen,faelle}=laden();const hol=id=>fragen.find(x=>x.id===id)||faelle.find(x=>x.id===id);
const get=(o,p)=>p.reduce((a,k)=>a[k],o);const clone=x=>JSON.parse(JSON.stringify(x));
const out=[];
function ers(id,pfad,paare,fund,beleg){const f=hol(id);let alt=get(f,pfad),neu=alt;
 for(const [a,b] of paare){const n=neu.split(a).length-1;if(n!==1)throw new Error(`${id} ${JSON.stringify(pfad)}: "${a}" ${n}x`);neu=neu.replace(a,()=>b)}
 out.push({id,pfad,alt,neu,fund,beleg})}
function gruppe(id,mitglied,neueAlt,fund,beleg){const f=hol(id);const P=f.schluesselbegriffe.pflicht;
 const i=P.findIndex(g=>Array.isArray(g)?g.includes(mitglied):g===mitglied);if(i<0)throw new Error(id+" Gruppe "+mitglied);
 const alt=clone(P[i]);const neu=(Array.isArray(alt)?alt:[alt]).concat(neueAlt);
 out.push({id,pfad:["schluesselbegriffe","pflicht",i],alt,neu,fund,beleg})}
function akz(id,prompt,neueAlt,fund,beleg){const f=hol(id);const i=f.aufgaben.findIndex(a=>a.prompt.includes(prompt));if(i<0)throw new Error(id+" "+prompt);
 const alt=clone(f.aufgaben[i].akzeptiert);out.push({id,pfad:["aufgaben",i,"akzeptiert"],alt,neu:alt.concat(neueAlt),fund,beleg})}
const K4="04_IT-Loesungen_Software_Programmierung.md";
// ---- P2, Klasse frage-nutzer ----
ers("M04-945",["frage"],[["den größten Wert der Liste und","den größten Wert der Liste (das erste Element hat den Index 1) und"]],"P2 M04-945",K4+":888 „Index 0..n-1“");
ers("M04-953",["frage"],[["per Schreibtischtest.","per Schreibtischtest (das erste Element hat den Index 1)."]],"P2 M04-953",K4+":888");
ers("M04-954",["frage"],[["trage jeden Schritt ein.","trage jeden Schritt ein (das erste Zeichen hat den Index 1)."]],"P2 M04-954",K4+":888");
ers("M04-310",["distraktorErklaerungen",1],[["Das ist eine proprietäre Lizenz (z. B. Microsoft Windows), nicht GPL.","Verkauf ist erlaubt, aber wer GPL-Software weitergibt, muss den Quellcode mitliefern; ohne Quellcode-Pflicht wäre das eine permissive Lizenz wie MIT."]],"P2 M04-310",K4+":520, :413");
ers("M05-204",["distraktorErklaerungen",1],[["Protokolle sind tatsächlich kostengünstig — die Einsparung ist marginal.","Die Kosten sind nicht der Grund: Auch wenn die Protokolle Geld kosteten, müsste jeder Arbeitsplatz einzeln nachweisbar geprüft sein."]],"P2 M05-204","05_Qualitaetssicherung.md:242");
ers("M06-019",["svg"],[[">Niedrig (0-33%)<",">Niedrig (&lt;10%)<"],[">Mittel (33-67%)<",">Mittel (10-50%)<"],[">Hoch (67-100%)<",">Hoch (&gt;50%)<"]],"P2 M06-019 (widerspruch)","06_IT-Sicherheit_und_Datenschutz.md:324-326; nach Einspielen rendern: tools/svg_bilder.py --id M06-019");
ers("M06-019",["erklaerungLang"],[["(67 bis 100 Prozent)","(über 50 Prozent)"]],"P2 M06-019 (widerspruch)","06_…md:324");
ers("M06-502",["frage"],[["um interne Webserver zu schützen","um die öffentlich erreichbaren Webserver zu schützen"]],"P2 M06-502","eigene erklaerungLang „weil der Webserver öffentlich ist“");
ers("FALL-03",["teilaufgaben",0,"frage"],[["Welche Maßnahme hätte den Verlust der DATEN – nicht den des Geräts – wirksam verhindert?","Welche Maßnahme hätte wirksam verhindert, dass Unbefugte die Daten auf dem verlorenen Gerät lesen können?"]],"P2 FALL-03/a","06_…md:25 Vertraulichkeit; eigene distraktorErklaerungen[1]");
ers("M01-553",["erklaerungLang"],[["ein Ausfall pro Jahr liegt dazwischen (mit Ersatzgerät folgenlos)","ein Ausfall pro Jahr ist im Vergleich dazu selten (mit Ersatzgerät folgenlos)"]],"P2 M01-553","M01-950 erklaerungLang „alle 18 Monate = selten“");
ers("M04-004",["erklaerungLang"],[["nach Ablauf der Lease erneuert sich der Prozess.","schon bei 50 % der Lease (T1) erneuert der Client sie per Request und Acknowledge; erst wenn sie ganz abläuft, beginnt der Ablauf von vorn."]],"P2 M04-004",K4+":642-643 (pruefer: T1 ergänzen statt ersetzen)");
ers("M03-005",["paare",0,1],[["Universelle Daten- und Stromübertragung, moderner Anschlussstandard","Universeller Steckverbinder für Daten und Laden (Smartphone, Notebook, Peripherie)"]],"P2 M03-005 (distraktor)","Fachwissen, angenommen (Kurs nennt USB-C/Thunderbolt nicht)");
ers("M03-005",["paare",4,1],[["Sehr schnelle Daten- und Video-Kombischnittstelle (Hochleistung)","Hochleistungs-Schnittstelle bis 40 Gbit/s, z. B. für Docks und externe GPUs"]],"P2 M03-005 (distraktor)","Fachwissen, angenommen; pruefer: USB4 auch 40 Gbit/s – trennt nur über Docks/eGPU");
ers("M03-005",["verweis"],[["Abschnitt 3.1, Schnittstellen und Netzwerkkomponenten","Abschnitt 3.1 – Hardwareprodukte"]],"P2 M03-005 (verweis)","03_IT-Systeme_Hardware_Wirtschaftlichkeit.md:51");
ers("M03-484",["frage"],[["Hierarchie von CPU-Speichern","Hierarchie der Speicher eines Computers"]],"P2 M03-484","03_…md:570");
ers("M03-484",["verweis"],[["Abschnitt 3.1 – CPU und Speicherhierarchie","Abschnitt 3.3 – Kenngrößen und Leistungsdaten"]],"P2 M03-484 (verweis)","03_IT-Systeme_Hardware_Wirtschaftlichkeit.md:561 „### Kenngrößen und Leistungsdaten“, :570 Cache");
ers("M03-992",["frage"],[["Zwei Etagenverteiler auf dem Werksgelände","Zwei Gebäude auf dem Werksgelände"]],"P2 M03-992","03_…md:109 Primärbereich = Gebäude untereinander");
ers("M03-992",["svg"],[["zwischen zwei Etagenverteilern","zwischen zwei Gebäudeverteilern"]],"P2 M03-992","03_…md:109; nach Einspielen rendern: svg_bilder.py --id M03-992");
ers("M02-961",["distraktorErklaerungen",4],[["Die Einstufung „High“ ergibt sich aus dem Angriffsversuch auf ein Dienstkonto, nicht aus betroffenen Nutzern.","Der Text begründet die Einstufung „High“ nicht; aus betroffenen Nutzern ergibt sie sich jedenfalls nicht."]],"P2 M02-961","Fragetext „Severity: High“ ohne Begründung");
ers("M02-961",["erklaerungLang"],[["Die hohe Einstufung ist trotzdem berechtigt, weil ein Dienstkonto gezielt angegriffen wurde – solche Konten haben oft weitreichende Rechte.","Der Text begründet die hohe Einstufung nicht; denkbar ist, dass ein Dienstkonto gezielt angegriffen wurde – solche Konten haben oft weitreichende Rechte."]],"P2 M02-961","wie oben (zweite Fundstelle, P2-Befundtext)");
ers("M04-053",["erklaerungLang"],[["Bleibt es bei 169.254: Der Fehler liegt nicht am Notebook, sondern an Kabel, Port, VLAN oder am DHCP-Server selbst.","Bleibt es bei 169.254, liegt die Ursache meist im Netz: Kabel, Port, VLAN oder der DHCP-Server selbst."],["das ist eine Aussage über das Netz, nicht über den Rechner.","meist liegt die Ursache im Netz (Kabel, Port, VLAN, DHCP-Server)."]],"P2 M04-053","99_Spickzettel.md:96");
ers("M03-603",["erklaerungLang"],[["VM: emuliert ein komplettes Betriebssystem mit eigenem Kernel","VM: bildet virtuelle Hardware nach, auf der ein komplettes Betriebssystem mit eigenem Kernel läuft"]],"P2 M03-603","03_…md:406");
ers("M04-485",["erklaerungKurz"],[["Die Unterklasse Auto erbt alle Attribute und Methoden der Oberklasse Fahrzeug (marke, baujahr, start, stop) und ergänzt eigene (tueren, oeffneTuer).","Die Unterklasse Auto übernimmt Attribute und Methoden der Oberklasse Fahrzeug (marke, baujahr, start, stop; die privaten Attribute marke und baujahr sind in Auto aber nicht direkt sichtbar) und ergänzt eigene (tueren, motor, oeffneTuer)."]],"P2 M04-485",K4+":1243-1244");
ers("M07-010",["frage"],[["Berechnen Sie die Nachkalkulation in Prozent","Berechnen Sie den Kostenerreichungsgrad der Nachkalkulation in Prozent"]],"P2 M07-010","07_Leistungserbringung_und_Auftragsabschluss.md:972 Kostenerreichungsgrad = Ist ÷ Soll × 100 %");
ers("M07-052",["zeilen",0],[["Geschuldet ist ein Erfolg, nicht nur das Bemühen","Geschuldet ist ein Erfolg (z. B. die mangelfreie Sache), nicht nur das Bemühen"]],"P2 M07-052 (widerspruch)","Abweichung vom P2-Vorschlag: Lösung bleibt (Kauf=true), Zeile macht den Erfolg beim Kauf sichtbar; eigene erklaerungKurz „Kaufvertrag: Erfolg in Form der mangelfreien Sache“; § 433 Abs. 1 S. 2 BGB");
ers("M08-322",["erklaerungLang"],[["Nach § 1 HGB ist die kaufmännische Einrichtung ein Indiz für Kaufmannseigenschaft.","Nach § 1 Abs. 2 HGB kommt es darauf an, ob das Unternehmen nach Art oder Umfang einen kaufmännisch eingerichteten Geschäftsbetrieb erfordert."]],"P2 M08-322","gesetze-im-internet.de/hgb/__1.html „nach Art oder Umfang“");
ers("M08-322",["distraktorErklaerungen",3],[["Art UND Umfang des Betriebs entscheiden im Gesamtbild","Art oder Umfang des Betriebs entscheiden im Gesamtbild"]],"P2 M08-322","§ 1 Abs. 2 HGB");
ers("FALL-01",["teilaufgaben",1,"frage"],[["Zwischen Geraet und Ausleihe besteht eine ___-Beziehung.","Von Geraet aus gelesen besteht zwischen Geraet und Ausleihe eine ___-Beziehung."]],"P2 FALL-01/b","eigene erklaerungLang „von Ausleihe aus gelesen wäre dieselbe Beziehung n:1“");
ers("FALL-07",["teilaufgaben",2,"erklaerungLang"],[["auf die vereinbarte Servicezeit von montags bis freitags 8 bis 17 Uhr beziehen","auf die vereinbarte Servicezeit von montags bis freitags 8 bis 17 Uhr beziehen – Ausfälle außerhalb der Servicezeit zählen dann gar nicht"]],"P2 FALL-07/b+c","07_…md:50 Servicezeiten");
// ---- P3 (Pool-Anteile) ----
ers("M03-224",["frage"],[["in einer Summe zurückgezahlt.","in einer Summe zurückgezahlt; die Zinsen werden jährlich gezahlt."]],"P3_rest2 M03-224","P3_rest2_rechnen48_lauf.txt: Lösung rechnet einfachen Zins (1.000 €)");
ers("M03-226",["frage"],[["am Ende der 3 Jahre in einer Summe zurückgezahlt;","am Ende der 3 Jahre in einer Summe zurückgezahlt, die Zinsen werden jährlich gezahlt;"]],"P3_rest2 M03-226","wie M03-224 (1.500 €)");
akz("M04-982","Status aller Netzwerkgeräte",["nmcli device","nmcli dev"],"P3_rest M04-982","nmcli d = Kurzform von nmcli device (Standard-Unterbefehl status); P3_rest_konsole_lauf.txt");
akz("M04-982","Verbindungsprofile",["nmcli connection","nmcli con"],"P3_rest M04-982","nmcli c = Kurzform von nmcli connection (Standard show)");
akz("M04-916","PID 4321",["kill -15 4321","kill -TERM 4321","kill -SIGTERM 4321"],"P3_rest M04-916","Standardsignal von kill = SIGTERM (15); pruefer P3_rest bestätigt");
gruppe("M07-007","Vereinbarung",["Servicevertrag","Vertrag zwischen"],"P3_rest Freitext-Synonyme","SLA = Service Level Agreement; Lauf P3_rest_freitext_lauf.txt");
gruppe("M07-007","Kennzahlen",["messbare Werte","messbar"],"P3_rest Freitext-Synonyme","dito");
gruppe("M02-016","Preisnachlass",["Nachlass"],"P3_rest Freitext-Synonyme","Skonto = Preisnachlass bei Zahlung innerhalb der Frist");
gruppe("M04-566","Rogue",["unerlaubt"],"P3_rest Freitext-Synonyme","Rogue-DHCP = nicht autorisierter DHCP-Server");
gruppe("M01-007","Vertretungsregelung",["Stellvertreter"],"P3_rest Freitext-Synonyme","dito");
gruppe("M01-115","Inkrement",["lauffähig","Teilprodukt"],"P3_rest Freitext-Synonyme","Sprint liefert ein lauffähiges Inkrement");
gruppe("M01-115","iterativ",["nächster Sprint","nächsten Sprint"],"P3_rest Freitext-Synonyme","dito");
gruppe("M06-007","Zuordnungstabelle",["Zuordnungsliste","getrennt gespeichert"],"P3_rest Freitext-Synonyme","Art. 4 Nr. 5 DSGVO: zusätzliche Informationen gesondert aufbewahrt");
gruppe("M06-007","rückgängig",["wieder bestimmbar"],"P3_rest Freitext-Synonyme","Art. 4 Nr. 1 DSGVO „identifizierbar“");
gruppe("M08-325","Istkaufmann",["kein Istkaufmann"],"P3_rest M08-325 Verneinung","richtige Aussage ist die Verneinung; Lauf ft2.js");
gruppe("M08-014","unzulässig",["nicht zulässig","nicht erlaubt"],"P3_rest M08-014","Synonymlücke laut pruefer P3_rest");
fs.writeFileSync(path.join(__dirname,"aenderungen_pool_c.json"),JSON.stringify(out,null,1)+"\n");console.log(out.length,"Zeilen geschrieben");
