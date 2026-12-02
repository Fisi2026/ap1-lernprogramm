#!/usr/bin/env node
"use strict";
/* tools/nachscan_klassen.js – poolweiter Nachscan der Fehlerklassen aus den Qualitaetsrunden Q1–Q9
   (Arbeitspaket 2, A54; Klassenliste docs/befunde/NACHSCAN_KLASSEN.md, Quellen QUALITAET_M01–M08 + FAELLE).

   Scannt jede Frage als GANZES Objekt (JSON.stringify, regeln/pool.md „Pool-Scans IMMER ueber das GANZE Frage-Objekt“)
   und jede Fall-Teilaufgabe einzeln (Einheit FALL-xx-a … e) plus das Fall-Szenario (FALL-xx-sz). Gelesen wird nur ueber
   tools/pool_laden.js.
   ⚠️ Kandidatenfilter, kein Urteil: jeder Treffer wird einzeln gelesen und bewertet (falsche Optionen sind ABSICHTLICH
   falsch). Die Rohausgabe ist kein Nachscan.

   Aufruf:
     node tools/nachscan_klassen.js                 # alle Klassen, je Treffer ID + Fundstelle
     node tools/nachscan_klassen.js --klasse K07    # nur eine Klasse (mehrere mit Komma)
     node tools/nachscan_klassen.js --zahlen        # nur Trefferzahl je Klasse
     node tools/nachscan_klassen.js --probe         # Selbstprobe: je Klasse ein Satz, der treffen MUSS, einer, der NICHT darf
                                                    # (regeln/messen.md 11.10.: erst --probe, dann Bestand); rc 1 bei Abweichung
*/
const { laden } = require("./pool_laden.js");

/** @typedef {{id:string, quelle:string, titel:string, re:RegExp, ohne?:RegExp, ja:string, nein:string, werte?:boolean}} Klasse */
/** @type {Klasse[]} */
const KLASSEN = [
  { id: "K01", quelle: "M01:190,224", titel: "Toleranz „unter 10 %“ statt Kurs „bis ~5 %“", re: /unter 10 ?%|±10 ?%/, ja: "Abweichung unter 10 % ist ok", nein: "Abweichung bis 5 %" },
  { id: "K02", quelle: "M01:192", titel: "Risikomaßnahme „Vermindern oder Vermeiden“ vermischt", re: /Vermindern oder Vermeiden|Vermeiden oder Vermindern/i, ja: "Vermindern oder Vermeiden", nein: "Vermeiden: Risiko ausschließen" },
  { id: "K03", quelle: "M01:193", titel: "unbelegte Zahlen (Stundensatz, Marge)", re: /\d+ ?€\/h|Marge/, ja: "85 €/h", nein: "85 Euro" },
  { id: "K04", quelle: "M01:200, M03:501, M08:107", titel: "ASCII-Umlaute / Überkorrektur", werte: true, re: /\b(hoechst|groess|koenn|muess|fuer|ueber|waehr|moeglich|aender|pruef|zurueck|gemaess|Schluessel|Groesse|Rueck|Pruef|Aender)[a-zäöüß]*|zürst|Zürst|nüst|Bäuch/, ja: "fuer den Kunden", nein: "für den Kunden" },
  { id: "K05", quelle: "M02:114,178", titel: "veraltete Partnerstufe", re: /Gold[- ]Partner|Silver[- ]Partner/i, ja: "Microsoft Gold Partner", nein: "Microsoft Solutions Partner" },
  { id: "K06", quelle: "M02:129,151,157; FAELLE", titel: "„Werktage/werktags“ für Mo–Fr", re: /Werktag|werktags|business days/i, ja: "5 Werktage", nein: "5 Arbeitstage" },
  { id: "K07", quelle: "M02:120,142", titel: "Rabatt/Skonto-Reihenfolge", re: /kaskadierend|Reihenfolge der Abzüge/i, ja: "kaskadierende Rabatte", nein: "Rabatt dann Skonto" },
  { id: "K08", quelle: "M02:25,77,132", titel: "Eisbergmodell (nicht im Katalog)", re: /Eisberg/i, ja: "Eisbergmodell", nein: "Vier-Ohren-Modell" },
  { id: "K09", quelle: "M02:127, M03:467", titel: "internes Katalogkürzel im Lernertext", re: /\((FK|LF|AK|TK)\d{2}\)|\b(FK|AK|TK)\d{2}\b/, ja: "Thema (FK03)", nein: "Lernfeld 3" },
  { id: "K10", quelle: "M02:110, M03:447, M06:150,259", titel: "alternde Namen/Jahre", re: /BildschArbV|März 2024|seit Jahren|zuletzt 20\d\d|im Jahr 20(1|2[0-4])\d?|aktuell(e|en)? (Version|Fassung) 20\d\d/, ja: "die BildschArbV regelt", nein: "die ArbStättV regelt" },
  { id: "K11", quelle: "M03:387,528", titel: "BITV als Arbeitsplatz-Vorschrift", re: /BITV[^"]{0,160}(Arbeitsplatz|Arbeitsplätze|Unternehmen)/, ja: "BITV gilt für jeden Arbeitsplatz", nein: "BITV gilt für öffentliche Stellen" },
  { id: "K12", quelle: "M03:388,528", titel: "TCO ohne Entsorgung (nur − Restwert)", re: /TCO[^"]{0,200}(− ?Restwert|- ?Restwert)/, ohne: /Entsorgung/, ja: "TCO = Anschaffung + Betrieb − Restwert", nein: "TCO = Anschaffung + Betrieb + Entsorgung − Restwert" },
  { id: "K13", quelle: "M03:413,446,534; M04:247,341,394", titel: "Aufgabe ↔ Bewertungsschlüssel (Mengenangabe)", re: /(mindestens |)(drei|3|vier|4|fünf|5) (Kriterien|Maßnahmen|Vorteile|Nachteile|Gründe|Punkte|Beispiele|Merkmale)|Ebenfalls richtig|Ebenfalls vertretbar/, ja: "Nennen Sie vier Maßnahmen", nein: "Nennen Sie Maßnahmen" },
  { id: "K14", quelle: "M03:401,452,541", titel: "AP2-Stoff in AP1 (VLAN, STP, NAT, ARP, RAID, Subnetting)", re: /VLAN|Trunk|802\.1Q|Spanning Tree|\bSTP\b|\bNAT\b|\bARP\b|\bRAID\b|Subnetzmaske für \d+ Hosts|Hosts? je Subnetz/, ja: "VLAN trennt Netze", nein: "Switch verbindet Geräte" },
  { id: "K15", quelle: "M03/M06/M07", titel: "Verweisziel ohne Begriff (Stichworte)", re: /Strukturanalyse|Marktort|präventiv|Passwort-Manager|ECDHE|Break-even|\bRTO\b/, ja: "Break-even-Punkt", nein: "Gewinnschwelle" },
  { id: "K16", quelle: "M06:287,349; M04:354,367", titel: "erfundener Verweistext (Fallstudie/Firma im Verweis)", re: /"verweis":"[^"]*(Fallstudie|GmbH|Praxisszenario|AG\b)/, ja: '"verweis":"Fallstudie Müller GmbH"', nein: '"verweis":"Modul 03, Abschnitt 3.1"' },
  { id: "K17", quelle: "M03:415,471,484", titel: "Fachbegriff verdreht (Arbeitsschutzbestimmung, APIPA privat, Porter)", re: /Arbeitsschutzbestimmung|privat[^"]{0,40}(APIPA|169\.254)|(APIPA|169\.254)[^"]{0,40}privat|Porter/, ja: "APIPA ist eine private Adresse", nein: "APIPA ist link-lokal" },
  { id: "K18", quelle: "M03:414,429,450; FAELLE", titel: "Distraktorerklärung rechnet (Faktor, „falsche Richtung“)", re: /falsche Richtung|statt durch|mal statt geteilt|geteilt statt mal|Faktor 8|× ?8\b/, ja: "Faktor 8 in die falsche Richtung", nein: "korrekt umgerechnet" },
  { id: "K19", quelle: "M03:417,470", titel: "Einheiten-Falle ÷ 1,024", re: /÷ ?1,024|\/ ?1,024|1,024 ?÷/, ja: "÷ 1,024", nein: "÷ 1024" },
  { id: "K20", quelle: "M03:449,451", titel: "802.11ax ↔ 6 GHz; Diagonale", re: /802\.11ax[^"]{0,40}6 ?GHz|Wi-?Fi 6[^E][^"]{0,40}6 ?GHz|Diagonale/, ja: "802.11ax nutzt 6 GHz", nein: "802.11ax nutzt 5 GHz" },
  { id: "K21", quelle: "M04:336,337", titel: "GPL ohne Weitergabe-Bedingung", re: /GPL[^"]{0,300}(veröffentlich|offenleg|offen ?leg)/, ohne: /weitergeb|Weitergabe|vertreib|verbreit/, ja: "GPL: Quellcode muss veröffentlicht werden", nein: "GPL: bei Weitergabe muss der Quellcode offengelegt werden" },
  { id: "K22", quelle: "M04:338", titel: "Apache als GPL-Beispiel", re: /Apache[^"]{0,60}GPL|GPL[^"]{0,120}Apache/, ja: "Apache steht unter GPL", nein: "Apache-Lizenz 2.0" },
  { id: "K23", quelle: "M04:351", titel: "IPv6 fe80 nur ohne DHCP", re: /fe80[^"]{0,200}(wenn kein|falls kein|ohne DHCPv6-Server|nur wenn)/i, ja: "fe80:: entsteht, wenn kein DHCPv6-Server da ist", nein: "fe80:: hat jede IPv6-Schnittstelle" },
  { id: "K24", quelle: "M04:352", titel: "include/extend verdreht", re: /include[^"]{0,40}(Dreieck|gefüllt)|extend[^"]{0,80}(vom Basis|Basis-Use-Case aus)/, ja: "extend zeigt vom Basis-Use-Case aus", nein: "extend zeigt auf den Basis-Use-Case" },
  { id: "K25", quelle: "M04:363", titel: "abstrakte Klasse ⇒ abstrakte Methode", re: /abstrakt[^"]{0,120}mindestens eine abstrakte Methode/, ja: "Eine abstrakte Klasse hat mindestens eine abstrakte Methode", nein: "Eine abstrakte Klasse kann nicht instanziiert werden" },
  { id: "K26", quelle: "M04:364", titel: "mündlicher Vertrag „nicht rechtsverbindlich“", re: /mündlich[^"]{0,80}(nicht rechtsverbindlich|unwirksam|ungültig|nicht bindend)/, ja: "mündliche Absprachen sind nicht rechtsverbindlich", nein: "mündliche Verträge sind wirksam" },
  { id: "K27", quelle: "M04:392", titel: "Dokumentationsadresse als öffentlich", re: /(192\.0\.2|198\.51\.100|203\.0\.113)\.[0-9]+/, ja: "203.0.113.5", nein: "8.8.8.8" },
  { id: "K28", quelle: "M04:382,383", titel: "Adressfehler (169.x, Klasse C /16) / CNAME", re: /169\.x|169\.\*|Klasse C[^"]{0,40}\/16|CNAME[^"]{0,120}nicht auf/, ja: "Klasse C mit /16", nein: "Klasse C mit /24" },
  { id: "K29", quelle: "M06:286,296", titel: "HTTPS-Inhalt ohne TLS-Inspection prüfbar", re: /(443|HTTPS)[^"]{0,400}(Inhalt|Deep Packet|erkennen)/, ohne: /TLS-Inspection|TLS-Inspektion|SSL-Inspection|entschlüssel|verschlüsselt/, ja: "Die Firewall prüft auf Port 443 den Inhalt", nein: "Port 443 Inhalt nur mit TLS-Inspection" },
  { id: "K30", quelle: "M06:275,276", titel: "Art. 32 nennt MFA / Art. 15 Kontaktdaten", re: /Art\. ?32[^."]{0,120}(MFA|Multi-Faktor|2FA)|Art\. ?15[^"]{0,400}(Kontaktdaten|Verarbeiter)/, ja: "Art. 32 verlangt MFA", nein: "Art. 32 verlangt geeignete Maßnahmen" },
  { id: "K31", quelle: "M06:299,300", titel: "Art. 33 „spätestens 72 h“ als harte Frist; Statistik", re: /spätestens[^"]{0,40}72|72[^"]{0,40}spätestens|Statistisch/, ja: "spätestens nach 72 Stunden", nein: "möglichst binnen 72 Stunden" },
  { id: "K32", quelle: "M06:301", titel: "eIDAS/QES überzogen", re: /qualifizierte elektronische Signatur|eIDAS|\bQES\b/, ja: "qualifizierte elektronische Signatur", nein: "einfache Signatur" },
  { id: "K33", quelle: "M06:312", titel: "Passwort-Hash mit SHA-256", re: /SHA-?256[^"]{0,80}(Salt|Passw)|(Salt|Passw)[^"]{0,80}SHA-?256/, ja: "SHA-256 mit Salt für Passwörter", nein: "bcrypt für Passwörter" },
  { id: "K34", quelle: "M06:328, M07:281", titel: "veraltete Erklärung zu ersetzter Option", re: /Falsch ist|ist keine (geeignete )?Schutzmaßnahme/, ja: "Falsch ist die Firewall", nein: "Richtig ist die Firewall" },
  { id: "K35", quelle: "M07:226,238", titel: "SLA → Kompensation statt Pönale/Vertragsstrafe", re: /(Ausfallzeit|SLA|Verfügbarkeit)[^"]{0,120}(Schadensersatz|Service-Credits|Kompensation)/, ja: "SLA-Verletzung führt zu Schadensersatz", nein: "SLA-Verletzung führt zu Vertragsstrafe" },
  { id: "K36", quelle: "M07:227,228; E088", titel: "Nachkalkulationsquote; > 100 % = Verlust", re: /Nachkalkulationsquote|(über|>) ?100 ?%[^."]{0,40}Verlust/, ja: "über 100 % bedeutet Verlust", nein: "über 100 % bedeutet Mehrkosten" },
  { id: "K37", quelle: "M07:242,243", titel: "Gewährleistung zwingend (B2B)", re: /Gewährleistung[^"]{0,80}zwingend|zwingend[^"]{0,60}Gewährleistung/, ja: "Gewährleistung ist zwingend", nein: "Gewährleistung beträgt 2 Jahre" },
  { id: "K38", quelle: "M07:245,265,275", titel: "§ 640 Abs. 3 pauschal; § 640 statt § 644", re: /seine Mängelrechte|Die Rechte daraus gehen verloren|§ ?640/, ja: "§ 640 BGB", nein: "§ 633 BGB" },
  { id: "K39", quelle: "M07:257–259", titel: "Vision im Leitbild; Rogers; Verzug ↔ Rücktritt", re: /Leitbild[^"]{0,80}Vision|Rogers|vier Typen|Rücktritt/, ja: "Leitbild enthält die Vision", nein: "Leitbild enthält Werte" },
  { id: "K40", quelle: "M08:44,60,136", titel: "Schriftform Ausbildungsvertrag (Textform seit 1.8.2024)", re: /Ausbildungsvertrag[^"]{0,160}(schriftlich|Schriftform)|(schriftlich|Schriftform)[^"]{0,160}Ausbildungsvertrag/, ja: "Der Ausbildungsvertrag muss schriftlich geschlossen werden", nein: "Der Ausbildungsvertrag in Textform" },
  { id: "K41", quelle: "M08:58,155", titel: "Tarifvertrag „gilt für alle“", re: /gilt für alle|gelten für alle/, ja: "Der Tarifvertrag gilt für alle", nein: "Der Tarifvertrag gilt für Mitglieder" },
  { id: "K42", quelle: "M08:52,72", titel: "JArbSchG „Krankenhäuser“", re: /Krankenhäuser|Krankenhaus/, ja: "Ausnahme für Krankenhäuser", nein: "Ausnahme für Gaststätten" },
  { id: "K43", quelle: "FAELLE (Q9)", titel: "Art. 4 Nr. 12 DSGVO (Datenpanne)", re: /Artikel 4 Nummer 12|Art\. ?4 Nr\. ?12/, ja: "Art. 4 Nr. 12 DSGVO", nein: "Art. 4 Nr. 1 DSGVO" },
  { id: "K44", quelle: "KURS_ABGLEICH", titel: "Cross-Selling = Upsell verwechselt", re: /Upsell|Up-Selling|Cross-Selling/i, ja: "Up-Selling", nein: "Zusatzverkauf" },
];

/** Nur die Werte (ohne Feldnamen wie „pruefungsteil“), mit '"' als Feldgrenze – fuer Klassen mit `werte: true`.
 * @param {any} o @returns {string} */
function werte(o) {
  if (typeof o === "string") return o;
  if (Array.isArray(o)) return o.map(werte).join('"');
  if (o && typeof o === "object") return Object.values(o).map(werte).join('"');
  return String(o);
}

/** Einheiten: jede Frage, jede Fall-Teilaufgabe, jedes Fall-Szenario. */
function einheiten() {
  const { fragen, faelle } = laden();
  /** @type {{id:string, text:string, werte:string, obj:any}[]} */
  const e = fragen.map((f) => ({ id: f.id, text: JSON.stringify(f), werte: werte(f), obj: f }));
  for (const fa of faelle) {
    const sz = { titel: fa.titel, szenario: fa.szenario };
    e.push({ id: `${fa.id}-sz`, text: JSON.stringify(sz), werte: werte(sz), obj: fa });
    fa.teilaufgaben.forEach((/** @type {any} */ t, /** @type {number} */ i) =>
      e.push({ id: `${fa.id}-${String.fromCharCode(97 + i)}`, text: JSON.stringify(t), werte: werte(t), obj: t }));
  }
  return e;
}

/** @param {Klasse} k @param {string} text */
function treffer(k, text) {
  const re = new RegExp(k.re.source, k.re.flags.replace("g", "") + "g");
  const funde = [...text.matchAll(re)];
  if (!funde.length) return [];
  if (k.ohne && k.ohne.test(text)) return [];
  return funde;
}

function probe() {
  let fehler = 0;
  for (const k of KLASSEN) {
    const ja = treffer(k, k.ja).length > 0, nein = treffer(k, k.nein).length === 0;
    if (!ja || !nein) { fehler++; console.log(`PROBE ROT ${k.id}: ja=${ja} nein=${nein}`); }
  }
  // Grenzfaelle: leerer Text trifft nie; „ohne“ unterdrueckt (K12), Feldgrenze '"' stoppt [^"] (K11).
  if (KLASSEN.some((k) => treffer(k, "").length)) { fehler++; console.log("PROBE ROT: leerer Text trifft"); }
  const k11 = KLASSEN.find((k) => k.id === "K11");
  if (k11 && treffer(k11, 'BITV","x":"Arbeitsplatz').length) { fehler++; console.log("PROBE ROT K11: Feldgrenze nicht beachtet"); }
  console.log(`PROBE ${KLASSEN.length * 2 + 2 - fehler}/${KLASSEN.length * 2 + 2} richtig`);
  return fehler ? 1 : 0;
}

function main() {
  const a = process.argv.slice(2);
  if (a.includes("--probe")) process.exit(probe());
  const nur = a.includes("--klasse") ? a[a.indexOf("--klasse") + 1].split(",") : null;
  const zahlen = a.includes("--zahlen");
  const es = einheiten();
  let summe = 0;
  for (const k of KLASSEN) {
    if (nur && !nur.includes(k.id)) continue;
    const zeilen = [];
    for (const e of es) {
      const text = k.werte ? e.werte : e.text;
      const f = treffer(k, text);
      if (!f.length) continue;
      const m = f[0], i = m.index || 0;
      zeilen.push(`  ${e.id}  …${text.slice(Math.max(0, i - 70), i + m[0].length + 70).replace(/\s+/g, " ")}…${f.length > 1 ? ` (+${f.length - 1})` : ""}`);
    }
    summe += zeilen.length;
    console.log(`== ${k.id} ${k.titel} [${k.quelle}] – ${zeilen.length} Einheit(en)`);
    if (!zahlen) zeilen.forEach((z) => console.log(z));
  }
  console.log(`SUMME ${summe} Treffer-Einheiten über ${es.length} Einheiten`);
}

if (require.main === module) main();
module.exports = { KLASSEN, einheiten, treffer };
