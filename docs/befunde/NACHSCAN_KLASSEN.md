# NACHSCAN_KLASSEN – poolweiter Nachscan aller Fehlerklassen (Arbeitspaket 2, A54) – GEFAHREN 02.12.2026

**Stand 01.12.2026:** Klassenliste (unten). **02.12.2026, gmail (Cloud-Orchestrator, BUILD_LOG 350):** Scan gefahren, jeder Treffer bewertet – Ergebnis im Abschnitt „Ergebnis 02.12.2026“ am Ende.
Die Skripte der Vorläufer (`_to_delete/helfer/m03/nachscan.js`, `scan.js`) lagen in der ungetrackten Ablage und sind im frischen Klon nicht da.
**Herkunft der Liste:** `Explore`-Agent (Haiku) über `QUALITAET_M01`–`M08` – **Entwurf, nicht nachgemessen**. Vor dem Scan je Klasse die
genannte Fundstelle lesen und die Regex an den bekannten Treffer-IDs proben (`regeln/messen.md` 11.10.: `--probe` mit bekannten Fällen,
auch einer, der rot sein muss). Scan über das ganze Frage-Objekt (`JSON.stringify` je Frage über `tools/pool_laden.js`, auch `faelle`);
jeden Treffer bewerten, die Rohausgabe ist kein Ergebnis.

| Quelle | Klasse | Regex / Suchmuster (aus der Quelle) | bekannte Treffer |
|---|---|---|---|
| M01:190,224 | Toleranz „unter 10 %“ statt Kurs „bis ~5 %“ | `unter 10 %`; `±10 %` | M01-008, M07-313 |
| M01:192,143 | Risikomaßnahme „Vermindern oder Vermeiden“ | `Vermindern oder Vermeiden`; `Vertretung` | M01-007, M01-702 |
| M01:193,68 | unbelegte Zahlen | `85 €/h`; `Marge` | M01-107, M01-111, M02-314 |
| M01:200, M03:501, M08:107 | ASCII-Umlaute / Überkorrektur | `(ae\|oe\|ue)(chst\|ss\|ber\|nd)[a-z]*`; `hoechst\|groess\|koenn\|muess\|fuer \|ueber`; `zürst` | M01-487/501–503/513/514, M03-314/315/906, M05-001, M07-313, M08-347 |
| M02:114,178 | veraltete Partnerstufe | `Gold Partner` | M02-314 |
| M02:129,151,157 | „Werktage“ für Mo–Fr | `Werktage`; `werktags`; `business days` | M02-733/953/959 (neu: FALL-07, umgesetzt) |
| M02:120,142 | Rabatt/Skonto-Begriffe | `kaskadierende Rabatte`; `Reihenfolge der Abzüge` | M02-534 (gelöscht), M02-926 |
| M02:25,77,132 | Eisbergmodell (nicht im Katalog) | `Eisberg` | M02-750 |
| M02:127, M03:467 | internes Katalogkürzel im Lernertext | `\((FK\|LF\|AK\|TK)\d{2}\)` | M02-731, M03-743 |
| M02:110, M03:447, M06:150,259 | alternde Namen/Jahre | `BildschArbV`; `März 2024`; `seit Jahren`; `zuletzt 2011` | M03-609/610, M02-310, M06-202/951 |
| M03:387,528 | A: BITV als Arbeitsplatz-Vorschrift | `BITV[^"]{0,160}(Arbeitsplatz\|Arbeitsplätze\|Unternehmen)` | M03-008, M03-020 |
| M03:388,528 | B: TCO ohne Entsorgung | `TCO[^"]{0,200}(− ?Restwert\|- ?Restwert)` (Gegenprobe ohne `Entsorgung`) | M03-012/541/940 |
| M03:413,446,534; M04:247,341,394 | M04-735: Aufgabe ↔ Bewertungsschlüssel | `(mindestens \|)(vier\|4\|fünf\|5) (Kriterien\|Maßnahmen\|Vorteile\|Gründe\|Punkte)`; `Ebenfalls richtig\|Ebenfalls vertretbar` | M03-010/117/612/618/619/743/776/780/843, M01-008, M05-109, M06-017/308 |
| M03:401,452,541 | N: AP2-Stoff in AP1 | `VLAN\|Trunk\|802\.1Q\|Spanning Tree\|STP\b\|NAT\b\|ARP\b`; `RAID`; Subnetz nach Hostzahl | M03-079/483/562/702/706/961, M06-942, FALL-02-e |
| M03/M06/M07 | Verweisziel ohne Begriff | `Strukturanalyse`; `Marktort`; `präventiv`; `Passwort-Manager`; `ECDHE`; `Break-even`; `RTO` | M06-030/702/940/960/301/304, M07-461 |
| M06:287,349; M04:354,367 | falsche Abschnittsnummer / erfundener Verweistext | Abschnitt gegen `grep -n` der Kursdatei; `"verweis":"[^"]*(Fallstudie\|GmbH\|Praxisszenario)` | M06-208, M04-114/118/120/301, **26 Fälle-Teilaufgaben (umgesetzt)** |
| M03:415,471,484 | Fachbegriff verdreht | `Arbeitsschutzbestimmung`; `privat[^"]{0,40}(APIPA\|169\.254)`; `Porter` | M03-206/774/743 |
| M03:414,429,450 | Distraktorerklärung rechnet falsch | `(\d[\d.,]*) ?(GB\|W\|€)? ?[x×] ?(\d[\d.,]*)` | M03-105/113/301/306/606, FALL-08-e (umgesetzt) |
| M03:417,470 | Einheiten-Falle | `÷ 1,024` | M03-103/723 |
| M03:449,451 | Bestand rechnet/widerspricht | `802\.11ax[^"]{0,40}6 ?GHz`; `Diagonale` | M03-613/616 |
| M04:336,337 | A: GPL ohne Weitergabe-Bedingung | `GPL[^"]{0,300}(veröffentlich\|offenleg)` ohne `weitergeb\|Weitergabe\|vertreib` | M04-008/019/310/312/703 |
| M04:338 | B: Apache als GPL-Beispiel | `Apache[^"]{0,60}GPL\|GPL[^"]{0,120}Apache` | M04-009 |
| M04:351 | E: IPv6 verdreht | `fe80[^"]{0,200}(wenn kein\|falls kein\|ohne DHCPv6-Server)` | M04-104 |
| M04:352 | F: include/extend verdreht | `include[^"]{0,40}(Dreieck\|gefüllt)`; `extend[^"]{0,80}(vom Basis\|Basis-Use-Case aus)` | M04-111 |
| M04:363 | I: abstrakte Klasse ⇒ abstrakte Methode | `abstrakt[^"]{0,120}mindestens eine abstrakte Methode` | M04-209 |
| M04:364 | J: mündlich „nicht rechtsverbindlich“ | `mündlich[^"]{0,80}(nicht rechtsverbindlich\|unwirksam\|ungültig)` | M04-305 |
| M04:392 | L: Dokumentationsadresse als öffentlich | `(192\.0\.2\|198\.51\.100\|203\.0\.113)\.[0-9]+` | M04-905 |
| M04:382,383 | Adressfehler / CNAME | `169\.x\|169\.\*\|Klasse C[^"]{0,40}/16`; `CNAME[^"]{0,120}nicht auf` | M04-438/462/516 |
| M04:124, M08:79 | Firmenname ohne Umlaut | `pool_query.js firmen` (nicht grep) | M04-117/924, M08-308/352 |
| M06:286,296 | HTTPS-Inhalt ohne TLS-Inspection | `(443\|HTTPS)[^"]{0,400}(Inhalt\|Deep Packet\|erkennen)` ohne `TLS-Inspection` | M06-040/073/080/081 |
| M06:275,276 | Art. 32 nennt MFA / Art. 15 | `Art\. ?32[^.]{0,120}(MFA\|Multi-Faktor\|2FA)`; `Art\. ?15[^"]{0,400}(Kontaktdaten\|Verarbeiter)` | M06-016/302/020 |
| M06:299,300 | Art. 33 als harte Frist; Statistik | `spätestens[^"]{0,40}72\|72[^"]{0,40}spätestens`; `Statistisch` | M06-110/313/945/205 |
| M06:301 | eIDAS/QES überzogen | `qualifizierte elektronische Signatur\|eIDAS` | M06-112/305 |
| M06:312 | Passwort-Hash | `SHA-?256[^"]{0,80}(Salt\|Passw)` | M06-501/941/973 |
| M06:328, M07:281 | veraltete Erklärung zu ersetzter Option | `Falsch ist\|ist keine (geeignete )?Schutzmaßnahme` | M06-403/771/774, M07-700/703 |
| M07:226,238 | 1: SLA → Kompensation ohne Pönale | `(Ausfallzeit\|SLA\|Verfügbarkeit).{0,120}(Schadensersatz\|Service-Credits\|Kompensation)` | M07-007/101/302/308/310 |
| M07:227,228 | 2+3: Nachkalkulationsquote; > 100 % = Verlust | `Nachkalkulationsquote`; `(über\|>) ?100 ?%[^.]{0,40}Verlust` | M07-010/012/313/314/921/922 |
| M07:242,243 | 6: Gewährleistung zwingend | `Gewährleistung.{0,80}zwingend\|zwingend.{0,60}Gewährleistung` | M07-002/105/106 |
| M07:245,265,275 | 7 + 11: § 640 Abs. 3 pauschal; § 640 statt § 644 | `seine Mängelrechte`; `Die Rechte daraus gehen verloren`; `§ 640` | M07-039/202/217/223/306/307 |
| M07:257–259 | 8/9/10: Vision im Leitbild; Rogers; Verzug ↔ Rücktritt | `Leitbild.{0,80}Vision`; `Rogers\|vier Typen`; `Rücktritt` | M07-116/606/608/204/222/118/303 |
| M08:44,60,136 | Schriftform Ausbildungsvertrag (Textform seit 1.8.2024) | `schriftlich`; `Textform` | M08-008/109/700 |
| M08:58,155 | Tarifvertrag „gilt für alle“ | `gilt für alle` | M08-615 |
| M08:78,89 | Typ `konsole` für Fachbegriff | Typ `konsole` außerhalb Befehlsfragen | M08-307/326/337 |
| M08:52,72 | JArbSchG „Krankenhäuser“ | `Krankenhäuser` | M08-101 |

Neu aus Q9 (Fälle) und Paket 3, beim Scan mitnehmen: **Art. 4 Nr. 12** (`Artikel 4 Nummer 12\|Art\. ?4 Nr\. ?12`), **Faktor 8 „falsche Richtung“**
(`falsche Richtung`), **Bestand widerspricht sich** (Aussage ↔ eigene Erklärung, nur lesend), **Cross-Selling = Upsell** (`Upsell\|Up-Selling`).

## Ergebnis 02.12.2026 (BUILD_LOG 350)

**Werkzeug:** `node tools/nachscan_klassen.js` (44 Klassen K01–K44 aus der Tabelle oben, als Regex; `--probe` = je Klasse ein Satz, der treffen
muss, einer, der nicht darf, + 2 Grenzfälle: **PROBE 90/90**). Einheit = ganze Frage (`JSON.stringify` über `tools/pool_laden.js`), jede
Fall-Teilaufgabe (`FALL-xx-a…e`) und jedes Fall-Szenario (`FALL-xx-sz`) – **1505 Einheiten**. K04 (ASCII-Umlaute) liest nur Werte, nicht
Feldnamen (sonst traf `pruefungsteil` jede Frage). K14 (AP2-Stoff) nur in AP1-Einheiten.
**Nicht als Regex** (eigene Werkzeuge): Firmennamen → `pool_query.js firmen` **A 0 · B 0** · Typ `konsole` außerhalb Befehlsfragen → 26
`konsole`-Fragen gelistet, **ein Fund M07-404** (N3) · falsche Abschnittsnummer → in Q1–Q9 je Frage gelesen (Q9 schloss die Lücke bei den
Fällen); `pool_query.js verweise` zeigt nur Kandidaten, kein neuer Lauf · „Bestand widerspricht sich“ → beim Lesen der Treffer (M07-306).
**Bewertung:** 271 Treffer-Einheiten (Gruppe A 111: K03/04/06/07/08/10/11/13/15/16 · B 94: K14/17/18/20/21/22/27 · C 66: K30–K44) in drei
`entwurf`-Agenten (Sonnet) als Entwurf je Zeile (`_to_delete/helfer/nachscan/bewertung_[ABC].md`, nicht im Repo); **jedes Ä und jedes
Grenz-B selbst nachgelesen** (Frage ganz, Kurs-/Katalogzeile). Ergebnis (Zeilen): **kein Befund 223 · B 33 · Ä 15** (12 Fragen umgesetzt, 16 Ersetzungen; M07-306 aus B
hochgestuft; M06-626/627 aus Ä zum Nutzer, N1) **· NEU 0 · L 0**, dazu N2/N3 „Für den Nutzer“. Die Klassen K01/02/05/09/12/19/23–26/28/29/36/40 haben **0 Treffer** – dort hält die Korrektur.

### Ä – umgesetzt (Rohtext-Ersatz je Frageblock über `tools/opt_ersatz.py`, Optionen unberührt)

| ID | Klasse | Feld | alt → neu (kurz) | Beleg |
|---|---|---|---|---|
| M02-306 | K03 unbelegte Zahl | distraktorErklaerungen[1] | „Oligopol sind 2-5 dominierende Anbieter“ → „hat nur wenige Anbieter mit großer Marktmacht“ | Kurs 02 Z. 197 „wenige Anbieter (3–4)“ |
| M03-020 | K11 BITV | erklaerungLang | „als Orientierung auch für Unternehmen“ → öffentliche Stellen des Bundes; BFSG nur für bestimmte Produkte/Dienstleistungen gegenüber Verbrauchern; § 164 Abs. 4 SGB IX für schwerbehinderte Beschäftigte | Kurs 03 Z. 709–716 |
| M06-205 | K15 Verweisziel | verweis | 6.4 Authentifizierung → 6.1 IT-Sicherheitsrichtlinien – Passwort-Policy | Kurs 06 Z. 85 (Wiederverwendung), Z. 89 (Passwort-Manager) |
| M06-542 | K06 Werktage | schritte[1], erklaerungLang | „5 Werktage je Woche“ → „5 Arbeitstage“ (Frage: Mo–Fr) | wie M02-953, FALL-07 |
| M06-701 | K06 Werktage | frage, erklaerungKurz | „an jedem Werktag“/„werktäglich“ → „täglich“ (erst „an jedem Arbeitstag“ – der `pruefer` fand: freitags entsteht der Vater) | erklaerungLang: „Täglich … Sohn“, Sohn Mo–Do, Vater freitags |
| M07-217 | K34 veraltete Erklärung | erklaerungLang | „drei richtige Aussagen = Gefahrenübergang, Verjährung, Fälligkeit“ → stillschweigende Abnahme, Gefahrenübergang, Vorbehalt | Aussagen 1, 2, 4 sind die wahren |
| M07-306 | Bestand widerspricht sich | erklaerungLang | „vier Dinge“ → „fünf Dinge“ (fünf Punkte darunter) | wie FALL-01-e |
| M08-308, M08-310 | K16 Verweistext | verweis | „GmbHG § 5“ → „GmbHG §§ 5, 5a“ (UG-Frage) | wie M08-301 (QUALITAET_M08 Z. 72) |
| M08-309 | K16 Verweistext | verweis | Rechtsformen-Sammelverweis → „AktG §§ 7, 182, 186, 188“ (Kapitalerhöhung) | §§ 182 ff. AktG |
| M08-312 | K16 Verweistext | verweis | → „HGB §§ 1, 325; GmbHG §§ 5, 7, 13“ (e.K. ↔ GmbH, Haftung, Publizität) | § 1 HGB Kaufmann, § 325 HGB Offenlegung, § 13 GmbHG Haftung |
| M08-615 | K41 „gilt für alle“ | erklaerungLang (2 Sätze) | Flächen-TV „gilt für ALLE Betriebe“ → „für die tarifgebundenen … (sonst nur § 5 TVG)“; „Gesetzeswirkung“ → „§ 4 TVG unmittelbar und zwingend für Tarifgebundene“ | Löschgrund M08-107/616 (QUALITAET_M08 Z. 58, 135) |

**Gegenprüfung:** `pruefer`-Agent (Opus) über den ganzen Pool-Diff: 2 Lücken (M06-701, M03-020), beide selbst nachgelesen und behoben; Rest ok.
**Anker:** `begriffe_belegt.json` neu „FLÄCHEN-TARIFVERTRAG“ (Nachbarn „gilt für ALLE/alle“, Fenster 40) – Gegenprobe am Ur-Zustand **1
(M08-615) → 0**. Ein BITV-Zusatz („Orientierung auch für Unternehmen“) meldete am Ur-Zustand 0 (Entwarnungssatz im Fenster) und ist darum
**nicht** eingetragen (Regel 11.10. „Anker an der Fehlerstelle, erst nach Gegenprobe“). Lehrtext und Spickzettel auf dieselben Sätze
(`Werktag`, `gilt für alle`, `Gesetzeswirkung`, `2-5`, `Orientierung auch für Unternehmen`): **0 Treffer**.

### B – Hinweise ohne Änderung (Auswahl mit Gewicht)
- **M04-564, 566, 579, 582, 591, 592, 594:** DHCP-Relay/-Snooping im VLAN-Szenario als Lösung; nicht im Katalog Teil 1 – Q7 hat sie als B/E1 2
  bewertet (QUALITAET_M04 Z. 209–239); Tiefe am deutlichsten bei 591/592 (Inter-VLAN, Kurs 03 Z. 291 AP2).
- **M03-712/714/715:** „Break-even“ steht in keiner Kursdatei (Hinweis aus Q8, Kursfrage gehört zu KURS_ABGLEICH).
- **M01-773, M03-781:** Pflichtgruppe verlangt mehr/anderes als die Aufgabe (K13) – Änderung nur mit `trennschaerfe.js --probe`; Q1/Q8 sagten B.
- **M07-050** („spätere Rüge nur bei verdeckten Mängeln“ – Maßstab ist Kenntnis, nicht Verdecktheit; als Zuordnung vertretbar) · **M07-052**
  (§ 433 Abs. 2 BGB kennt eine Abnahmepflicht des Käufers) · **FALL-07-d** („Leistungsgefahr“ – § 644 regelt die Vergütungsgefahr) ·
  **M06-112** („keine Änderung mehr möglich“ – gemeint: nicht unbemerkt) · **M07-002** („keine zwingende Abnahme“ beim Dienstvertrag).
- Erfundene, alternde Beispiele: M08-614 „Metall-Tarifvertrag 2024–2027“, M08-204 „IT-Tarifvertrag NRW“, M08-203 „meist 2–3 Abmahnungen“,
  M07-603/604 Beispielzahlen, M03-611 „4,5:1“ neben 612 „7:1“ (AA ↔ AAA).
- ARP-Fragen (M03-066/073/093/502/854, M04-912/976) bleiben AP1 (Katalog Z. 708, E091) – kein Befund. Alle K18-Zahlen nachgerechnet.

### Für den Nutzer (NEU-Klasse oder Kursänderung – nicht umgesetzt)
- **N1 – Klasse N in M06: M06-626 (Kreuztabelle OSI-Schicht je Sicherheitsmaßnahme: VLAN, Port-Security, Paketfilter, IPsec, TLS, Proxy) und
  M06-627 (Firewall-Regelwerk zwischen VLANs, Stufe 4).** Beide AP1; VLAN, Firewall und IPsec stehen im Katalog erst ab „Teil 2“ (Z. 1053):
  Z. 1379/1391/1431, Firewall-Regeln Z. 1551–1582; Teil 1 kennt nur die Personal Firewall (Z. 829, 901). Q6 hat beide mit T1-06.04 bewertet.
  **(Empfohlen) 627 → AP2 (Gebiet B2, Wichtigkeit E1 0/E2 3), 626 bleibt AP1** – 627 verlangt das Auswerten eines Netz-Firewall-Regelwerks
  (Teil-2-Stoff, die Frage nennt selbst „T2 Z. 1551–1582“ im `grund`); 626 fragt die OSI-Zuordnung (Teil 1, Kurs 3.2). Gemessen
  `gebiete_stand.py`: A3 482 → 481, A4 68/1196 = 5,69 % → 68/1195 = 5,69 % (Wächter unberührt). Andere Wege: beide AP2 (A3 −2, OSI-Übung fehlt
  in AP1) · beide so lassen (AP1-Lerner übt Netz-Firewall-Regeln, die Teil 1 nicht prüft).
- **N2 – M08-615, Lücke im Fragetext „Ein ___ gilt für alle Betriebe einer Branche in einer Region“** (Lösung Flächentarifvertrag). Q2 hat
  sie „vorgelegt, nicht geändert“ (QUALITAET_M08 Z. 180); die Erklärung ist jetzt richtig, der Fragetext nicht. **(Empfohlen) „Ein ___ gilt für
  die tarifgebundenen Betriebe einer Branche in einer Region“** – Beleg §§ 3, 4 TVG; der neue Anker meldet den Fragetext nicht (Fenster um
  „FLÄCHEN-TARIFVERTRAG“), die Lösung bleibt eindeutig (Gegenstück Firmentarifvertrag). Anders: so lassen (Lerner lernt den falschen Satz).
- **N3 – M07-404: Typ `konsole` für einen Fachbegriff** („kein Konsolenbefehl, sondern die Bezeichnung der Vollmacht“) – dieselbe
  Fehlerklasse war in Q2 Löschgrund (M08-307/326/337, QUALITAET_M08 Z. 78/89/98), dort aber zusammen mit Dublette. Artvollmacht fragen sonst nur
  M07-409 (`erklaeren`) und M07-713 (`mc`, allgemeine Handlungsvollmacht) – `pool_query.js suche 'Art-?[Hh]andlungsvollmacht|Artvollmacht'`.
  **(Empfohlen) Typ auf `lueckentext` umstellen, Inhalt und Wichtigkeit (E1 3) behalten** – es ist die einzige Eingabe-Frage zur
  Artvollmacht. Anders: löschen wie M08-307 (Artvollmacht nur noch in 409 als Freitext) · so lassen (die App zeigt eine Konsole).
- Zweige (Freigabe 01.12.): `claude/eager-fermi-g4yas5` und `claude/optimistic-feynman-b8gtxx` sind **nachweislich in main** (alle
  BUILD_LOG-Zeilen in main, jede Aufgabe dort mit neuerem Stand, alle übrigen Dateien als Fassung in der main-Historie) – **Löschen aus der
  Cloud gesperrt** (`git push --delete` → HTTP 403, REST `DELETE git/refs` → 403 „Write access … not permitted through this proxy“). Vom PC
  löschen: `git push origin --delete claude/eager-fermi-g4yas5 claude/optimistic-feynman-b8gtxx pr/2026-11-30-6c8e006` (auch der alte
  pr-Zweig steckt ganz in main). `claude/luecken-messen-ap1` bleibt (`tools/luecken_messen.py` fehlt auf main). `probe/kopf` gibt es auf dem
  Remote nicht mehr (`git ls-remote`).

### Umsetzung „Für den Nutzer“ (02.12.2026, E092, BUILD_LOG 351)
- **N1** umgesetzt: M06-627 `pruefungsteil` AP2, `ap1` 0, `gebiet` A3 → B2 (alle 50 M06-AP2-Fragen stehen auf B2), `grund` nur noch T2;
  M06-626 bleibt. `gebiete_stand.py`: A3 482 → 481, A4 68 = 5,69 % (wie vorhergesagt).
- **N2** umgesetzt: M08-615 Fragetext „gilt für die tarifgebundenen Betriebe einer Branche in einer Region“.
- **N3** umgesetzt: M07-404 `konsole` → `lueckentext` („Diese Vollmachtsart heißt ___.“, alle 8 Schreibweisen als `luecken[0]`).
- Prüfung: `pool_laden.js --pruefe` (1451 / 9 / 45), `suite.sh didaktik` 54/0, `suite.sh freitext` 38/0, `e3_gegenprobe.py --streng` vorher = nachher.
