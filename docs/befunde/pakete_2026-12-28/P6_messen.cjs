// P6: misst die Punkte aus offen.md am heutigen Stand (liest nur). node P6_messen.cjs
const path = require("path"), W = path.resolve(__dirname, "../../..");
const L = require(W + "/tools/kern.js"), { teilPunkte } = require(W + "/neu/src/kern/teilpunkte.ts");
const { PUNKTELISTE } = require(W + "/neu/src/kern/neutypen/punkteliste.ts");
const pool = new Map(require(W + "/tools/pool_laden.js").laden().fragen.map((f) => [f.id, f]));
const r2 = (x) => Math.round(100 * x) / 100, F = (id) => pool.get(id);
const offen = (id, a) => { const f = F(id); if (!f.punkteliste) { const s = L.einschaetzen(a, f); return s.stufe; }
  const n = f.punkteliste.nennungen, e = n && Array.isArray(a) ? { nennungen: a } : { text: a };
  const u = PUNKTELISTE.bewerte(f.punkteliste, Array.isArray(a) ? a : a, f.musterloesung).filter((x) => x.vorschlag).map((x) => x.id);
  return r2(teilPunkte(f, e)) + " [" + u + "]"; };
const zeig = (t, x) => console.log(t.padEnd(66), x);
const off = (id, was, a) => zeig(`${id} ${was}`, offen(id, a));
console.log("Fragen im Pool:", pool.size);
for (const id of ["M07-402", "M07-407"]) { const f = F(id), z = f.loesung.map((r) => [...r]);
  zeig(id + " Zeilen ohne Kreuz", z.filter((r) => !r.some(Boolean)).length);
  const i = z.findIndex((r) => !r.some(Boolean)); z[i][0] = true; zeig(id + " alles richtig, dort ein falsches Kreuz", teilPunkte(f, z)); }
const s = (e, soll, a) => { const x = L.schrittZahl(a, soll, e); return Number.isNaN(x) ? "falsch" : x === soll ? "richtig" : "falsch (" + x + ")"; };
for (const [a, e] of [["5 GB", "MB"], ["5 GByte", "MB"], ["5 Stunden", "MB"], ["5 MB pro Tag", "MB/s"], ["5 MByte", "MB"]]) zeig(`Rechenschritt in ${e}, Soll 5: „${a}“`, s(e, 5, a));
for (const a of ["5 GB", "5 GByte", "5 Gigabyte"]) zeig(`Luecke mit Loesung „5 GB“: „${a}“`, L.gradeLuecke(["5 GB"], a));
const rw = F("M07-119");
for (const e of ["12", "12 Tage", "12 Arbeitstage", "12 AT", "12 Werktage"]) zeig(`M07-119 Ergebnis „${e}“, Rechenweg wie Muster`, r2(teilPunkte(rw, { werte: { zeilen: rw.musterweg, ergebnis: e } })));
zeig("Rechenweg-Aufgaben mit Ergebnis in Tagen", [...pool.values()].filter((f) => f.typ === "rechenweg" && /^Tage?$|^AT$/.test(f.einheit || "")).map((f) => f.id).join(" "));
zeig("Aufgaben, in deren Text GByte/MByte/KByte/TByte steht", [...pool.values()].filter((f) => /[KMGT]Byte/i.test(f.frage + JSON.stringify(f.schritte || "") + JSON.stringify(f.zeilen || ""))).length);
zeig("  davon Rechenschritte, Rechenweg, Luecke, Kalkulation", [...pool.values()].filter((f) => /[KMGT]Byte/i.test(f.frage + JSON.stringify(f.schritte || "") + JSON.stringify(f.zeilen || "")) && ["rechenassistent", "rechenweg", "lueckentext", "kalkulation"].includes(f.typ)).map((f) => f.id + ":" + f.typ + ":" + (f.einheit || (f.schritte || []).map((x) => x.einheit).join("/"))).join(" "));
for (const t of ["1,3", "1,33", "0,5", "0,53"]) zeig(`M03-050 Stunden „${t}“`, L.gradeLuecke(["1,33", "1,3", "0,53", "0,5"], t));
const kon = (a, ok) => L.konsoleZeilen({ aufgaben: [{ akzeptiert: [ok] }] }, [a])[0];
zeig("Konsole „ping /4 host“ bei Loesung „ping -4 host“", kon("ping /4 server01", "ping -4 server01"));
zeig("M05-114 „Beurteilungskosten“", L.gradeLuecke(F("M05-114").luecken[1], "Beurteilungskosten"));
zeig("M02-535 Schritt 3 „0,45“", L.gradeLuecke(F("M02-535").schritte[2].loesung, "0,45"));
zeig("M02-535 Schritt 3 „A, 0,45“ (falscher Gewinner)", L.gradeLuecke(F("M02-535").schritte[2].loesung, "A, 0,45"));
zeig("Netzplanfragen; davon mit „Dauer“ im Text", [...pool.values()].filter((f) => f.typ === "netzplan").length + "; " + [...pool.values()].filter((f) => f.typ === "netzplan" && /Dauer/.test(JSON.stringify([f.frage, f.vorgaenge]))).length);
const tr = F("M04-944"), raten = tr.zeilen.map((z) => [z[0], z[1], "1", "1"]);
zeig("M04-944 abgeschrieben, sonst ueberall 1", r2(teilPunkte(tr, raten)));
off("M04-140", "Begruendungen vertauscht", "(1) Er besucht mehrere Schulungen und hat je Schulung ein anderes Ergebnis. (2) Dort gäbe es nur einen Wert für alle, jeder Teilnehmer hat aber ein eigenes. (3) An die Beziehung besucht.");
off("M04-140", "richtig, knapp", "(1) Dann hätten alle Teilnehmer dieselbe Punktzahl. (2) Er hat pro Schulung eine andere. (3) An die Beziehung.");
off("M07-120", "(a) und (b) vertauscht", "(1) Fehler fallen bei wenigen Geräten auf. Man sammelt Erfahrungen für den Zeitplan. (2) (a) Betriebssystem und Programme installieren. (b) Daten sichern.");
off("M05-129", "Wertgrenze umgedreht", "(1) Medienbruch, Angaben werden mehrfach erfasst. Online-Formular direkt ins Ticketsystem. (2) Lange Wartezeit. Eine Wertgrenze einführen, nur Kleinbeträge müssen genehmigt werden, teure Bestellungen ohne Freigabe.");
off("M03-130", "falscher Zusatz", "(1) Nur ein Kabel am Notebook. (2) Fällt der erste Monitor aus, bleibt der zweite dunkel. (3) DisplayPort-Ausgang, ein HDMI-Eingang geht genauso. (4) MST.");
off("M03-619", "falsche Massnahme zur Ursache", ["Der Arbeitsspeicher ist voll, darum die Kühlung reinigen", "Die Grafikkarte ist zu schwach, darum mehr RAM aufrüsten"]);
off("M03-843", "Pruefung passt nicht zur Ursache", ["Gateway falsch eingetragen, prüfen mit show interfaces trunk", "IP-Routing ist aus, prüfen mit ipconfig", "VLAN auf dem Trunk nicht erlaubt, prüfen mit Gateway anpingen"]);
off("M06-107", "falsche Begruendungen mit weil", ["Zeitdruck, weil Banken immer schnell arbeiten", "Rechtschreibfehler, weil die Mail alt ist", "Unpersönliche Anrede, weil das höflich ist"]);
off("M06-107", "Merkmale umgekehrt", ["Fehlerfreies Deutsch ist verdächtig, weil Betrüger gut schreiben", "Persönliche Anrede ist verdächtig, weil Banken den Namen nicht kennen", "Kein Link ist verdächtig, weil echte Mails immer Links haben"]);
off("M06-107", "richtig, eigene Worte ohne weil", ["Absender sieht komisch aus: kommt gar nicht von der Bank", "Man soll sofort handeln: man soll nicht lange überlegen", "Link in der Mail: geht auf eine nachgemachte Seite"]);
off("M04-206", "ohne Begruendung", "Entitäten Mitarbeiter und Gerät. Mitarbeiter: Name, Abteilung. Gerät: Seriennummer, Modell. Kardinalität 1:n");
off("M04-206", "mit Begruendung", "Entitäten Mitarbeiter und Gerät. Mitarbeiter: Name, Abteilung. Gerät: Seriennummer, Modell. Kardinalität 1:n, ein Mitarbeiter hat mehrere Geräte, ein Gerät nur einen Mitarbeiter");
off("M04-206", "Kardinalitaet verkehrt herum", "Entitäten Mitarbeiter und Gerät. Mitarbeiter: Name, Abteilung. Gerät: Seriennummer, Modell. Kardinalität 1:n, ein Gerät hat mehrere Mitarbeiter");
off("M06-119", "Zuordnung falsch", "Vertraulichkeit normal, Integrität normal, Verfügbarkeit sehr hoch");
off("M06-119", "richtig", "Vertraulichkeit hoch, Integrität hoch, Verfügbarkeit normal");
off("M06-119", "nur C, I, A", "C: hoch, I: hoch, A: normal");
off("M04-212", "ohne das Ganze", "Beide sind Teil-Ganzes-Beziehungen. Aggregation: leere Raute, das Teil kann ohne das Ganze existieren, z. B. Team und Spieler. Komposition: gefüllte Raute, das Teil kann nicht ohne das Ganze existieren, z. B. Haus und Zimmer.");
off("M06-016", "zwei Faktoren: Wissen, Besitz, Sein", "Zwei Faktoren: Wissen, Besitz, Sein.");
off("M06-751", "Geheimhaltungsvertrag", "(a) Auftragsverarbeitung, nötig ist ein Geheimhaltungsvertrag.");
off("M08-111", "unbezahlt", "Nur im Ausnahmefall, sie sind unbezahlt. Unter 18 gilt das Jugendarbeitsschutzgesetz mit 8 Stunden am Tag.");
off("M08-312", "ohne praktische Folge", "Einzelunternehmer haftet unbeschränkt mit Privatvermögen, GmbH nur mit Gesellschaftsvermögen. GmbH braucht 25.000 Euro. GmbH muss den Jahresabschluss offenlegen.");
off("M02-902", "P12-Fund", "Druckvolumen: nicht erfüllt, empfohlen sind 750 bis 4.000 Seiten im Monat, benötigt werden 6.000.");
off("M03-620", "ein Satz zu Lastspitzen", "Bei Lastspitzen reicht die Leistung nicht, der PC stürzt ab.");
for (const id of ["M04-106", "M06-543", "M06-107", "M03-843", "M08-613", "M03-619", "M06-119", "M04-959", "M08-113"]) zeig(id + " Stufe, Teil", F(id).schwierigkeit + ", " + F(id).pruefungsteil);
off("M07-120", "altes Geraet vor der Uebernahme geloescht", "(1) Fehler fallen bei wenigen Geräten auf. Man sammelt Erfahrungen für den Zeitplan. (2) (a) Das alte Gerät löschen, danach die Daten übertragen. (b) Betriebssystem und Programme installieren.");
off("M08-111", "weder Verguetung noch Freizeitausgleich", "Nur im Ausnahmefall, es gibt weder Vergütung noch Freizeitausgleich. Unter 18 gilt das Jugendarbeitsschutzgesetz mit 8 Stunden am Tag.");
off("M06-751", "Auftragsverarbeitung ohne Vertrag", "(a) Auftragsverarbeitung.");
off("M06-751", "Geheimhaltungsvertrag ohne Auftragsverarbeitung", "(a) Nötig ist ein Geheimhaltungsvertrag.");
// Vorschlaege, nur im Speicher: Frage 1 (vierte Pflichtgruppe in M04-206) und Frage 2 (M06-107 ohne „weil“ und aehnliche Woerter)
{
const p=pool;
const f=p.get("M04-206"),n=structuredClone(f);
n.schluesselbegriffe.pflicht.push(["nur einem Mitarbeiter","nur einen Mitarbeiter","genau einem Mitarbeiter","genau einen Mitarbeiter","einem einzigen Mitarbeiter","nur einer Person","nur zu einem","nur einem","nur einen","nur einer","genau einem","genau einen","genau einer","nicht mehreren","keine Mehrfachnutzung"]);
const b="Mitarbeiter (Name, Abteilung), Gerät (Seriennummer, Modell), ";
const A={richtig:[b+"1:n, ein Mitarbeiter hat mehrere Geräte, ein Gerät nur einen Mitarbeiter",b+"1:n, weil jedes Gerät genau einem Mitarbeiter gehört",b+"1:n, weil ein Mitarbeiter viele Geräte haben kann, aber jedes Gerät nur zu einer Person gehört",b+"1:n. Ein Mitarbeiter nutzt viele Geräte, umgekehrt gehört das Gerät einem Mitarbeiter",f.musterloesung],
falsch:[b+"1:n",b+"1:n, ein Gerät hat mehrere Mitarbeiter",b+"1:n, weil ein Mitarbeiter nur ein Gerät hat und ein Gerät mehrere Mitarbeiter",b+"n:1, ein Mitarbeiter hat genau ein Gerät",f.frage]};
for(const k in A)for(const a of A[k])console.log(k,L.einschaetzen(a,f).stufe,"->",L.einschaetzen(a,n).stufe,"|",a.slice(0,110).replace(/\n/g," "));
const pu=(q,a)=>Math.round(100*teilPunkte(q,{nennungen:a}))/100;
const m=p.get("M06-107"),o=structuredClone(m),leer=["weil","damit","sonst","denn","deshalb","dadurch","ansonsten","sodass"];
let raus=new Set();o.punkteliste.punkte.forEach(q=>q.begriffe=q.begriffe.map(g=>Array.isArray(g)?g.filter(x=>{const t=leer.includes(x);if(t)raus.add(x);return !t}):g));
console.log("entfernt",[...raus].join(","));
const R=[["Absender sieht falsch aus, weil Betrüger echte Adressen nachmachen","Zeitdruck, weil man dann nicht nachdenkt","Rechtschreibfehler, weil echte Firmen ihre Mails kontrollieren"],["Unpersönliche Anrede, weil die Bank mich eigentlich kennt","Anhang, weil da ein Virus drin sein kann","Komischer Link, weil man da sein Passwort eingeben soll"],["Es ist dringend, weil man Angst bekommen soll","Schlechtes Deutsch, weil es oft übersetzt ist","Absender fremd, weil so etwas nicht von der Firma kommt"],["Passwort wird abgefragt, weil das keine seriöse Firma per Mail macht","Gewinn versprochen, weil man klicken soll","Zeitdruck, weil man in Panik handelt"]];
const X=[["Zeitdruck, weil Banken immer schnell arbeiten","Rechtschreibfehler, weil die Mail alt ist","Unpersönliche Anrede, weil das höflich ist"],["Absender fremd, weil der Server langsam ist","Anhang, weil er Speicherplatz kostet","Link, weil Links blau sind"]];
for(const a of R)console.log("richtig",pu(m,a),"->",pu(o,a));for(const a of X)console.log("falsch",pu(m,a),"->",pu(o,a));
const g=p.get("M03-843");console.log("vier Ursachen ohne Pruefung",pu(g,["Gateway fehlt","IP-Routing ist aus","SVI abgeschaltet","VLAN auf dem Trunk nicht erlaubt"]));
}
