# Sortierung nach Pruefungsordnung – Referenz (Stand 2026-07-23)

> Single Source der Zuordnung: L.THEMA_GEBIET in logik.js (dazu L.GEBIETE, L.gebietFuer,
> L.gebietName, L.statProGebiet). Dieses Dokument ist daraus + aus fragen.js abgeleitet und
> jederzeit reproduzierbar. Jede Frage traegt das Feld gebiet; tools/validate_pool.js bewacht
> f.gebiet == L.gebietFuer(f).

Grundlage: Pruefungskatalog FISI 2024 (2. Auflage). AP1 = 5 Gebiete (Paragraf 9
Abs. 2), AP2 = 3 Pruefungsbereiche (Paragraf 21/22 und 4 Abs. 7). M9 Klausurvorbereitung ist
klassenspezifisch und bleibt separat (nicht Teil der Pruefungsordnung).

## Aufstellung: Fragen je Gebiet

⛔ **DIESE ZAHLEN WERDEN GEMESSEN, NICHT GEPFLEGT.** Bis zum 02.09.2026 standen hier ZWEI von
Hand gefuehrte Tabellen. Beide waren veraltet, und sie widersprachen einander schon untereinander
(A1: 127 gegen 142, tatsaechlich 148 · A4: 22 gegen 44, tatsaechlich 47 · B3: 54, tatsaechlich
103). Der angekuendigte Neu-Messpunkt nach Etappe 2 ist nie gesetzt worden – **eine von Hand
geschriebene Zahl ist eine Behauptung, kein Messwert.** Der Block unten erzeugt
`python3 tools/gebiete_stand.py --setze`; `check.sh` haelt ihn nach.

<!-- GEBIETE-BLOCK: erzeugt von tools/gebiete_stand.py - NICHT von Hand pflegen -->

| Code | Prüfungsteil | Gebiet / Prüfungsbereich | Fragen | Anteil an AP1 |
|---|---|---|---|---|
| A1 | AP1 | Kundenbedarfe ermitteln | 197 | 13.62 % |
| A2 | AP1 | Hard- und Software auswählen & beschaffen | 346 | 23.93 % |
| A3 | AP1 | IT-Arbeitsplatz konfigurieren, testen & absichern | 572 | 39.56 % |
| A4 | AP1 | Kunden und Kundinnen einweisen | 74 | 5.12 % |
| A5 | AP1 | Leistungserbringung kontrollieren & protokollieren | 257 | 17.77 % |
| B1 | AP2 | Konzeption und Administration von IT-Systemen | 2 | — |
| B2 | AP2 | Analyse und Entwicklung von Netzwerken | 145 | — |
| B3 | AP2 | Wirtschafts- und Sozialkunde | 97 | — |
| | | **Nenner AP1 (A1–A5)** | **1446** | 100 % |

**Ohne Gebiet (so gewollt):** 15 — die Fälle FALL-01, FALL-02, FALL-03, FALL-04, FALL-05, FALL-06, FALL-07, FALL-08, FALL-09, FALL-10, FALL-11, FALL-12, FALL-13, FALL-14, FALL-15.

<!-- /GEBIETE-BLOCK -->

## Warum hier KEIN Waechter fuer das groesste Gebiet steht

### Der Befund
`tests/test_didaktik.js` hat mit `SCHWELLE_GEBIET_MIN = 4.8` einen Waechter fuer das **kleinste**
Gebiet – aber **keinen fuer das groesste**. A3 haelt fast doppelt so viel wie das zweitgroesste
Gebiet und ein Vielfaches von A4, und nichts meldet das. Der Waechter draengt beim Schreiben neuer
Fragen sogar aktiv nach A4, waehrend A3 unbeobachtet weiterwaechst.
⛔⛔ **„A4 IST KNAPP" WAR EINE DENKSPERRE UND IST AM 09.09. NACHGERECHNET WIDERLEGT.** Hier stand
bis dahin „der Abstand betraegt rund zwei Zehntel Prozentpunkte" – ein Messwert von damals, der
den A4-Ausbau der Etappen D/F nicht kannte. **Gemessen (`tools/gebiete_stand.py`, Block oben):
der Puffer ist eine Groessenordnung groesser** – bis die Schwelle 4,8 reisst, muessten rund
**350 Nicht-A4-Fragen** dazukommen. ►► **Der Satz haette Fragen ausserhalb A4 verhindert, die
laengst unbedenklich sind.** ⚠️ **Wer das beurteilt, RECHNET NACH – er liest weder den Block noch
diesen Satz als Zustand:** `A4 / AP1-gesamt` gegen 4,8 %, beide Zahlen aus dem erzeugten Block.
**Eine Warnschwelle, die niemand nachrechnet, wird zur Denksperre.**
**Das ist dieselbe Einseitigkeit, die beim Laengenverhaeltnis 65 Fragen gekostet hat.**

### Warum trotzdem keine Obergrenze gesetzt wurde (Entscheid 28.07.2026)
1. **A3 ist inhaltlich das breiteste Gebiet.** „IT-Arbeitsplatz konfigurieren, testen & absichern"
   deckt vier ganze Module ab: M04 (145 Fragen: Programmiersprachen 44, Konsolenbefehle 37,
   UML 31), M06 (111: Schutzziele, Verschluesselung, DSGVO, BSI-Grundschutz), M05 (67: QM, PDCA,
   Testprotokoll) und M03 (37: OSI-Modell, Ergonomie). **Dass es das groesste ist, ist erwartbar,
   nicht auffaellig.**
2. **Die Pruefungsordnung nennt keine Soll-Gewichtung.** Eine Schwelle waere eine erfundene Zahl,
   die spaeter niemand begruenden kann – und die sinnvolles Wachstum im pruefungsrelevantesten
   Gebiet blockiert. ⚠️ **Ein Waechter ohne fachliche Begruendung ist keine Sicherung, sondern
   eine Fessel.**
3. ►►► **DER AUSSCHLAGGEBENDE GRUND VON DAMALS: DIE ZAHLEN AENDERN SICH OHNEHIN.** Der Nenner ist
   seit dem 28.07. von 888 auf den Stand im Block oben gewachsen, und jeder Gebietsanteil hat sich
   mitverschoben. **Eine damals festgeschriebene Schwelle waere auf einem ueberholten Stand
   gemessen gewesen** – genau der Fehler, den `START_PROMPT.md` als „Umgebungs-Annahmen sind
   verderbliche Ware" fuehrt.
   ⚠️ **Das Argument hat sich abgenutzt:** es begruendete das Warten, und gewartet wurde bis der
   Referenzstand selbst falsch war. Der erzeugte Block nimmt ihm die Grundlage – die Zahlen sind
   jetzt jederzeit aktuell, also kann entschieden werden.

### Was stattdessen gilt
* **Der Block oben ist der Stand**, und er misst sich selbst. Kein „nach Etappe X neu messen" mehr.
* **Zu entscheiden bleibt**, ob eine Obergrenze fuer A3 noetig ist – jetzt mit einer Verteilung,
  die nicht mehr altert.
* Bis dahin bleibt der Befund benannt, aber unbewacht. **Das ist eine bewusste Entscheidung, kein
  Uebersehen** – wer ihn erneut findet, findet ihn hier beschrieben.

⛔ **AUCH DIESE NEUN TABELLEN WERDEN GEMESSEN.** Bis zum 02.09.2026 standen sie von Hand hier –
mit Kopfzahlen aus dem Juli (A1 „127 Fragen" statt 148, A4 „22" statt 47) und, nach der Trennung
des Themas „IP-Adressierung & Subnetting", mit einem AP1-Feinthema unter einem AP2-Gebiet.
Erzeugt von `python3 tools/gebiete_stand.py --setze`, nachgehalten von `check.sh` 4e2b3.

<!-- ZUORDNUNG-BLOCK: erzeugt von tools/gebiete_stand.py - NICHT von Hand pflegen -->

## Zuordnung: Feinthema -> Gebiet (mit alter Herkunft Modul)

### A1 – Kundenbedarfe ermitteln (AP1, 197 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Machbarkeit & Kalkulation | M01 | 15 |
| Projektmerkmale & Meilensteine | M01 | 12 |
| Risiko & Stakeholder | M01 | 16 |
| SMART-Ziele | M01 | 8 |
| Scrum & Wasserfall | M01 | 7 |
| Teambildung & Reflexion | M01 | 12 |
| Bedarfsanalyse & Marktforschung | M02 | 16 |
| Englische Fachtexte | M02 | 31 |
| Kommunikationsmodelle | M02 | 15 |
| Marktformen & Marktsituation | M02 | 10 |
| Nutzwertanalyse | M02 | 22 |
| Vertriebsformen | M02 | 7 |
| Lastenheft & Pflichtenheft | M04 | 26 |

### A2 – Hard- und Software auswählen & beschaffen (AP1, 346 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Bezugskalkulation & Skonto | M02 | 31 |
| Berechnungen: Daten & Übertragung | M03 | 28 |
| Berechnungen: Energie | M03 | 32 |
| Cloud & Virtualisierung | M03 | 14 |
| Dateisysteme & Software | M03 | 14 |
| Datenmengen & Präfixe | M03 | 19 |
| Hardware-Komponenten | M03 | 65 |
| Netzwerk- und Arbeitsplatz-Ausstattung | M03 | 17 |
| Netzwerkkomponenten & Medien | M03 | 43 |
| WLAN & Übertragungsstandards | M03 | 10 |
| Wirtschaftlichkeit & TCO | M03 | 49 |
| Lizenzen & Urheberrecht | M04 | 24 |

### A3 – IT-Arbeitsplatz konfigurieren, testen & absichern (AP1, 572 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Ergonomie & Barrierefreiheit | M03 | 12 |
| OSI-Modell & Protokolle | M03 | 35 |
| DHCP & Netzwerkdienste | M04 | 41 |
| ER-Modell & Datenbanken | M04 | 17 |
| GUI-Entwurf & Software-Ergonomie | M04 | 8 |
| IP-Adressierung | M04 | 12 |
| Konsolenbefehle & Fehlersuche | M04 | 45 |
| Praxisszenarien | M04 | 15 |
| Programmiersprachen, Kontrollstrukturen & Systemgrundlagen | M04 | 68 |
| Subnetting | M04 | 18 |
| UML & Schreibtischtest | M04 | 47 |
| WLAN & VPN | M04 | 15 |
| Audit & Prüfverfahren | M05 | 10 |
| PDCA & KVP | M05 | 15 |
| QM-Begriffe & Normen | M05 | 10 |
| QM-Prozesse | M05 | 15 |
| Qualitätskosten | M05 | 6 |
| Testprotokoll | M05 | 14 |
| BSI-Grundschutz & Schutzbedarf | M06 | 17 |
| Backup & Verfügbarkeit | M06 | 24 |
| DSGVO & Datenschutz | M06 | 19 |
| Härtung & Zugriffskontrolle | M06 | 25 |
| IT-Sicherheit und Datenschutz-Vorfall | M06 | 11 |
| Passwörter & Authentifizierung | M06 | 12 |
| Phishing & Social Engineering | M06 | 11 |
| Schutzziele (CIA) | M06 | 17 |
| Security by Design | M06 | 7 |
| TOM & Rechtsgrundlagen | M06 | 11 |
| Verschlüsselung & Signaturen | M06 | 15 |

### A4 – Kunden und Kundinnen einweisen (AP1, 74 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Präsentation & Quellen | M02 | 8 |
| Abnahme & Übergabe | M07 | 30 |
| Change Management | M07 | 16 |
| Einweisung & Schulung | M07 | 20 |

### A5 – Leistungserbringung kontrollieren & protokollieren (AP1, 257 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Gantt & PSP | M01 | 21 |
| KI im Störungsmanagement | M01 | 7 |
| Netzplan & Puffer | M01 | 50 |
| Ticketsystem & Support-Level | M01 | 33 |
| Aufbauorganisation & Vollmachten | M07 | 36 |
| Onsite/Remote & Nachfolgeaufträge | M07 | 15 |
| SLA & Servicevertrag | M07 | 26 |
| Soll-Ist & Nachkalkulation | M07 | 22 |
| Unternehmensziele & Leitbild | M07 | 9 |
| Vertragsarten | M07 | 19 |
| Vertragsstörungen & Mängel | M07 | 19 |

### B1 – Konzeption und Administration von IT-Systemen (AP2, 2 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| SQL & Normalformen | M04 | 2 |

### B2 – Analyse und Entwicklung von Netzwerken (AP2, 145 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Netzwerktopologien | M03 | 60 |
| Netzwerktopologien | M04 | 3 |
| IDS/IPS | M06 | 45 |
| RAID-Systeme | M06 | 37 |

### B3 – Wirtschafts- und Sozialkunde (AP2, 97 Fragen)

| Feinthema | alte Herkunft | Fragen |
|---|---|---|
| Arbeitsschutz & Arbeitszeit | M08 | 6 |
| Aufgabenanalyse & -synthese | M08 | 5 |
| Ausbildungsvertrag & BBiG | M08 | 13 |
| Firma & Handelsregister | M08 | 12 |
| Führung & Managementtechniken | M08 | 6 |
| Kaufmannseigenschaft | M08 | 7 |
| Kündigung | M08 | 8 |
| Mitbestimmung: JAV & Betriebsrat | M08 | 7 |
| Rechte & Pflichten | M08 | 6 |
| Rechtsformen | M08 | 12 |
| Tarifrecht | M08 | 9 |
| Vertragsanbahnung: Anfrage & Angebot | M08 | 6 |

<!-- /ZUORDNUNG-BLOCK -->

## Lernfeld-Abdeckung (fachliche Einschaetzung, primaer je Thema)

> Der Pool traegt KEINE Lernfeld-Tags. Diese Tabelle ist eine fachliche Zuordnung (jede Frage
> genau EINEM Lernfeld), kein exaktes Zaehlmerkmal. Detail je Thema im xlsx-Blatt LF-Zuordnung.
> Uebergreifend = Projektmanagement, Englisch, Qualitaetssicherung.

| Lernfeld | Fragen | Abdeckung |
|---|---|---|
| LF1 Das Unternehmen und die eigene Rolle beschreiben | 108 | gut |
| LF2 Arbeitsplaetze nach Kundenwunsch ausstatten | 147 | gut |
| LF3 Clients in Netzwerke einbinden | 85 | gut |
| LF4 Schutzbedarfsanalyse durchfuehren | 103 | gut |
| LF5 Software zur Verwaltung von Daten anpassen | 108 | gut |
| LF6 Serviceanfragen bearbeiten | 102 | gut |
| LF7 Cyber-physische Systeme ergaenzen | 0 | LUECKE |
| LF8 Daten systemuebergreifend bereitstellen | 11 | duenn |
| LF9 Netzwerke und Dienste bereitstellen | 17 | duenn |
| LF10b Serverdienste bereitstellen und Administration automatisieren | 0 | LUECKE |
| LF11b Betrieb und Sicherheit vernetzter Systeme gewaehrleisten | 0 | LUECKE |
| LF12b Kundenspezifische Systemintegration durchfuehren | 0 | LUECKE |
| WiSo Wirtschafts- und Sozialkunde (integrativ) | 54 | gut |
| Uebergreifend PM / Englisch / Qualitaetssicherung | 143 | - |

Kernbefund: LF 1-6 (AP1-Fundament) gut gefuellt; LF 7/10b/11b/12b = 0 (vertiefende Fachrichtungs-
Lernfelder des Abschlussjahres), LF 8/9 duenn. Gleiche Luecke wie bei den AP2-Bereichen.

## Weiche Zuordnungen (vom Nutzer bestaetigt 2026-07-23)

- Englische Fachtexte -> A1 (Englisch ist laut Katalog eigentlich bereichsuebergreifend).
- Aufbauorganisation und Vollmachten -> A5 (eher Unternehmensorganisation).

_Erzeugt 2026-07-23 aus logik.js (L.THEMA_GEBIET) + fragen.js. Bei Pool-Aenderungen neu erzeugen._
