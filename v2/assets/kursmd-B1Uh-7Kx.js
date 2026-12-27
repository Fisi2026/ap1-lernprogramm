import{n as e}from"./suchform-Bmmt0von.js";var t=`# AP1-Spickzettel – Die wichtigsten Fakten, Formeln und Merksätze

Kompakte Gesamtzusammenfassung aller Module. Prüfung: „Einrichten eines IT-gestützten Arbeitsplatzes", 90 Minuten, 4 ungebundene Aufgaben, 100 Punkte, 20 % der Gesamtprüfung. **Nicht in AP1:** SQL und Normalformen, RAID, Netzwerktopologien, IDS/IPS und DMZ, Struktogramm/PAP, WiSo als eigener Bereich. Was hier trotzdem kurz dazu steht, findest du unten unter „Nur AP2“.

---

## Modul 01 – Projektmanagement

**Projektmerkmale:** einmalig, klares Ziel, zeitlich begrenzt, begrenzte Ressourcen, komplex, eigene Organisation.
**Projektstrukturplan (PSP):** Projekt → Teilprojekte oder Phasen → **Arbeitspakete** (unterste Ebene). Er zeigt, **was** zu tun ist, keine Reihenfolge und keine Dauer.

**Netzplan (Zeitpunkt-Methode):**
- FAZ (Frühester Anfangszeitpunkt), FEZ = FAZ + Dauer → Vorwärtsrechnung; bei mehreren Vorgängern zählt der **größte** FEZ
- SEZ (Spätester Endzeitpunkt), SAZ = SEZ − Dauer → Rückwärtsrechnung; bei mehreren Nachfolgern zählt der **kleinste** SAZ
- **GP (Gesamtpuffer) = SAZ − FAZ** (oder SEZ − FEZ)
- **FP (Freier Puffer) = FAZ(Nachfolger) − FEZ(aktuell)**; bei mehreren Nachfolgern zählt der **kleinste** FAZ
- **Kritischer Weg:** alle Vorgänge mit GP = 0 → bestimmt die Projektdauer

**SMART:** Spezifisch, Messbar, Attraktiv/Akzeptiert, Realistisch, Terminiert.

**Gantt-Diagramm (Balkenplan):** Balkenlänge = Dauer, Zeitachse waagerecht, Vorgänge senkrecht.
- **Meilenstein = Raute**, ein Ereignis **ohne eigene Dauer**
- **Abhängigkeitspfeil:** Vorgang startet erst nach seinem Vorgänger
- **Überschneidung:** nur bei *gemeinsamen* Zeitabschnitten – Balken, die sich an der Grenze berühren, überschneiden sich **nicht**
- Gantt zeigt Zeit und Auslastung anschaulich; Puffer und kritischen Weg nur, wenn die Abhängigkeiten bekannt sind (Pfeile oder Text) – berechnet werden sie im **Netzplan**

**Eisenhower-Matrix** (Wichtigkeit × Dringlichkeit): wichtig+dringend → sofort selbst · wichtig+nicht dringend → terminieren · nicht wichtig+dringend → delegieren · keins von beidem → weglassen.
**Aufwand-Nutzen-Matrix** (Vorhaben priorisieren): hoher Nutzen+geringer Aufwand → Quick Win · hoher Nutzen+hoher Aufwand → strategisches Projekt · geringer Nutzen+geringer Aufwand → Lückenfüller · geringer Nutzen+hoher Aufwand → vermeiden. **Magisches Dreieck:** Umfang – Zeit – Kosten; wird eine Größe festgelegt, geben die anderen nach.

**Scrum:** Product Owner (WAS, Backlog), Scrum Master (Prozess), Entwicklungsteam (WIE, seit 2020 „Developer“); Sprint (1–4 Wochen), Sprint Planning (was kommt in den Sprint?), Daily, Review (Produkt), Retrospektive (Prozess). Wasserfall = sequenziell/planbar, Scrum = iterativ/flexibel.

**Tuckman:** Forming → Storming → Norming → Performing (→ Adjourning).

**Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe.** Maßnahmen: vermeiden, vermindern, übertragen, akzeptieren.

**Kostenabweichung:** (Ist − Plan) ÷ Plan × 100 %. *12.700 € geplant, 14.100 € Ist → +1.400 € ÷ 12.700 € = +11,0 %.*

**Support-Level:** 1st Level = Annahme + Standardfälle, 2nd = Spezialisten, 3rd = Entwickler/Hersteller.

> Merke: „Der kritische Weg hat keinen Puffer – jede Verzögerung dort verschiebt das Projektende."

---

## Modul 02 – Kundenberatung, Kommunikation, Marketing

**Marktformen:** Monopol (1 Anbieter) → Oligopol (wenige) → Polypol (viele).
**Käufermarkt:** Angebot > Nachfrage → Preise sinken. **Verkäufermarkt:** umgekehrt.

**4-Ohren-Modell (Schulz von Thun):** Sachebene, Selbstoffenbarung, Beziehung, Appell (SSBA).
**Sender-Empfänger-Modell:** Störungen technisch/semantisch/organisatorisch; Feedback deckt Missverständnisse auf.

**Fragetypen:** offen (kreativ, schwer auswertbar), geschlossen (schnell auswertbar), Skala (abgestuft).
**Primärdaten** = selbst erhoben, **Sekundärdaten** = vorhanden.

**Nutzwertanalyse (DIE Rechenaufgabe!):**
1. Kriterien festlegen → 2. gewichten (Summe 100 %) → 3. Punkte vergeben (z. B. 1–10) → 4. Punkte × Gewicht → 5. Summe je Alternative → höchste Summe gewinnt.

**Bezugskalkulation:** Listeneinkaufspreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = **Bezugspreis**. Skonto immer vom **Zieleinkaufspreis** rechnen. *5.000 € − 20 % = 4.000 € − 2 % = 3.920 € + 100 € Fracht = 4.020 €.*
**Skonto oder Zahlungsziel?** Zinssatz im Jahr = Skontosatz ÷ (100 − Skontosatz) × 360 ÷ (Zahlungsziel − Skontofrist) × 100. *2 % in 10 Tagen, sonst 50 Tage: 2 ÷ 98 × 360 ÷ 40 × 100 = 18,4 %.* Ist der Kreditzins niedriger, lohnt sich Skonto auch auf Kredit.

**Anfrage → Angebot:** Die **Anfrage** ist unverbindlich und nennt Grund, Bedarf nach **Menge und Qualität**, Konditionen und Liefertermin. Ablauf beim Anbieter: Eingang bestätigen → Bedarf erheben → Machbarkeit prüfen → kalkulieren → Angebot schreiben (Leistung, Preis, Lieferzeit, Bindefrist) → freigeben und versenden.

**Vertrieb:** direkt (Hersteller → Kunde: hohe Marge, hohe Kosten) vs. indirekt (über Händler: Reichweite, geringere Marge).

**Quellenbewertung (SAU):** Seriosität, Aktualität, Urheber.

**Englisch, leicht verwechselt:** *must not* = darf nicht · *should* = sollte · *not required* = nicht nötig · *actual* = tatsächlich · *eventually* = schließlich · *billion* = Milliarde.

---

## Modul 03 – IT-Systeme, Hardware, Wirtschaftlichkeit

**OSI-Modell (7→1):** Anwendung, Darstellung, Sitzung, Transport, Vermittlung (IP), Sicherung (Ethernet/MAC), Bitübertragung. *„Alle Priester Saufen Tequila Nach Der Predigt."* (Application, Presentation, Session, Transport, Network, Data Link, Physical)
DNS/HTTP/SSH = Schicht 7, TCP/UDP = 4, IP/Router = 3, Switch/MAC = 2.
**TCP/IP-Modell:** Anwendung (OSI 5–7) · Transport (4) · Internet (3) · Netzzugang (1–2).

**Twisted Pair:** max. **100 m** (90 m fest + Patchkabel), darüber Glasfaser. Cat 5e = 1 Gbit/s · Cat 6 = 1 Gbit/s (10 Gbit/s nur bis ~55 m) · Cat 6a = 10 Gbit/s auf 100 m. Cat 7 = durchgehend geschirmt, 10 Gbit/s bis 100 m. LWL: Singlemode zweistellige Kilometer (mit passender Optik 100+ km), Multimode einige hundert Meter bis ca. 2 km (günstiger).

**Dateisysteme:** FAT32 (max. 4-GB-Dateien, kompatibel), exFAT (Dateien über 4 GB, Windows, macOS und Linux, aber keine Zugriffsrechte), NTFS (Windows, Rechte/Journaling; unter macOS nur lesbar), APFS (macOS), ext4 (Linux).

**WLAN:** 802.11n = Wi-Fi 4 (2,4 + 5 GHz), ac = Wi-Fi 5 (nur 5 GHz), ax = Wi-Fi 6 (2,4 + 5 GHz). **6 GHz erst mit Wi-Fi 6E**; eine Verbindung über mehrere Bänder gleichzeitig erst mit Wi-Fi 7 (802.11be, seit 2024), Kanalbreite bis 320 MHz.

**Cloud:** **IaaS** (nur virtuelle Server, Speicher, Netz; Betriebssystem pflegt der Kunde) → **PaaS** (zusätzlich Betriebssystem und Laufzeitumgebung) → **SaaS** (fertige Anwendung). **DaaS** = ganzer Desktop aus der Cloud. Public (geteilt) · Private (nur ein Unternehmen) · Hybrid (beides).
**Hardware:** Speicher nach Tempo: Cache → RAM → SSD → HDD; Cache und RAM verlieren den Inhalt ohne Strom. 8 Kerne mit 16 Threads sind **nicht** 16 Kerne.

**Formeln:**
- **Übertragungszeit = Datenmenge ÷ Übertragungsrate** — Einheiten! 1 Byte = 8 Bit; GB → Mbit: ×8×1000. *Beispiel: 2,5 GB über 50 Mbit/s = 20.000 Mbit ÷ 50 = 400 s ≈ 6:40 min.*
- **Energie: kWh = (Watt ÷ 1000) × Stunden; Kosten = kWh × Preis.** *150 W × 8 h × 220 Tage = 264 kWh × 0,35 € = 92,40 €/Jahr.*
- **Wirkungsgrad η = P_ab ÷ P_auf** (80-PLUS-Stufen für Netzteile). Rückwärts: **P_auf = P_ab ÷ η**. *450 W ÷ 0,90 = 500 W aus der Steckdose.*
- **USV: VA = W ÷ Leistungsfaktor**, vorher Reserve aufschlagen. *1.560 W × 1,25 = 1.950 W; 1.950 W ÷ 0,8 ≈ 2.438 VA.*
- **Bildgröße in Byte = Breite × Höhe × Farbtiefe (Bit) ÷ 8.** *1.920 × 1.080 × 24 ÷ 8 = 6.220.800 Byte ≈ 6,22 MB.*
- **Präfixe:** dezimal 1 GB = 1.000 MB, binär 1 GiB = 1.024 MiB. Es gilt, was die Aufgabe sagt.
- **TCO = Anschaffung + Betriebskosten × Jahre + Entsorgung − Restwert.** (Aufgaben ohne Entsorgungsposten rechnen die Kurzform.)
- **Amortisationszeit = Investition ÷ jährliche Rückflüsse.** *100.000 € ÷ 67.000 € ≈ 1,5 Jahre.*
- **Break-even-Menge = Fixkosten ÷ (Preis − variable Kosten je Stück)**; beim Vergleich zweier Angebote: Unterschied der Fixkosten ÷ Unterschied der variablen Kosten je Stück.

**Kostenarten:** einmalig (CAPEX) vs. laufend (OPEX); fix vs. variabel. Kauf vs. Leasing vs. Pay-per-Use über Laufzeit vergleichen.

**Gütesiegel:** Energy Star, Blauer Engel, EPEAT, 80 PLUS.

**Wertschöpfung = Output − Vorleistungen** — der *neue* Wert, den das Unternehmen selbst schafft.
**Wertschöpfungskette:** Beschaffung → Produktion → Absatz (**Kernprozesse**, direkt wertschöpfend). **Unterstützungsprozesse** (IT, Personal, Verwaltung) wirken nur indirekt – nicht weniger wichtig, aber ohne Wert am Produkt selbst.
**Wertschöpfungstiefe** = Anteil der Eigenleistung; Make or Buy – **Outsourcing senkt sie**.

---

## Modul 04 – IT-Lösungen, Software, Programmierung

**Lastenheft = WAS (Auftraggeber), Pflichtenheft = WIE (Auftragnehmer, verbindlich).**

**Private IPv4-Bereiche (RFC 1918):** 10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16.
**IPv6:** 128 Bit, hexadezimal; Link-Local fe80::/10. **APIPA 169.254.x.x = Verbindung da, aber kein DHCP-Server erreichbar!**

**Subnetting:** geliehene Bits n: 2^n ≥ Zahl der Subnetze · neues Präfix = altes + n · **nutzbare Hosts = 2^(32 − Präfix) − 2** (ohne Netz- und Broadcastadresse).
| Präfix | Maske endet auf | Subnetze aus /24 | Blockgröße | Hosts |
|---|---|---|---|---|
| /25 | .128 | 2 | 128 | 126 |
| /26 | .192 | 4 | 64 | 62 |
| /27 | .224 | 8 | 32 | 30 |
| /28 | .240 | 16 | 16 | 14 |

*Host .135 bei /26: 135 ÷ 64 = 2 Rest 7 → Netzadresse .128, erster Host .129, letzter .190, Broadcast .191.*

**DHCP-Ablauf: DORA** – Discover, Offer, Request, Acknowledge.

**WLAN-Auth:** PSK (gemeinsames Passwort, privat/KMU) vs. Enterprise (802.1X/RADIUS, pro Benutzer, einzeln sperrbar). RADIUS = AAA: Authentifizierung, Autorisierung, Accounting.
**VPN:** verschlüsselter Tunnel durch das Internet ins Firmennetz (z. B. OpenVPN, WireGuard, IPsec).
**Ports:** SSH 22 · HTTP 80 · HTTPS 443.

**Konsolenbefehle:** dir/ls, mkdir, del/rm, copy/cp, ipconfig / ip addr, arp, chmod (Linux-Rechte), ping, tracert/traceroute, nslookup.

**Lizenzen:** EULA (Endnutzer), OEM (Prüfungen erwarten „an die Hardware gebunden“; rechtlich ist der Weiterverkauf ohne Gerät erlaubt, BGH I ZR 244/97), GNU GPL (Copyleft: wer weitergibt, muss den **Empfängern** den Quellcode zugänglich machen, auch den der eigenen Änderungen; nur intern genutzt: keine Pflicht), Pay-per-Use. UrhG: Schutz entsteht automatisch mit der Schöpfung; das Urheberrecht ist nicht übertragbar, nur Nutzungsrechte (§ 29 UrhG).

**Programmierung:**
- Compiler (einmal übersetzen, schnell: C/C++) vs. Interpreter (zeilenweise: Python, JS); der **Linker** fügt übersetzte Teile und Bibliotheken zum Programm zusammen
- **Klasse** = Bauplan, **Objekt** = konkretes Exemplar, **Vererbung** = Unterklasse übernimmt Attribute und Methoden der Oberklasse
- Schleifen: for/while = kopfgesteuert, do-while = fußgesteuert (läuft mind. 1×)
- Funktion = Rückgabewert, Prozedur = keiner
- Sichtbarkeit: + public, − private, # protected
- Fehler: formal (Syntax, Compiler findet ihn) vs. inhaltlich/logisch (läuft, aber falsch)

**UML:** Use-Case (Akteure + Anwendungsfälle; «include» = immer, «extend» = optional), Klassendiagramm (Attribute/Methoden, Multiplizitäten 1, *, 0..1), Aktivitätsdiagramm (Ablauf, Raute = Entscheidung).

**ER-Modell:** Entität (Rechteck), Attribut (Oval), Beziehung (Raute). Primärschlüssel = eindeutig, nie leer, wird unterstrichen. Fremdschlüssel = zeigt auf den Primärschlüssel einer anderen Tabelle, bei 1:n steht er auf der n-Seite. **m:n immer über eine Zwischentabelle auflösen.** Beispiel Kunde und Bestellung (1:n): Das n steht bei der Bestellung; bei Min-Max steht (0,n) beim Kunden und (1,1) bei der Bestellung.

**Schreibtischtest:** Tabelle mit einer Spalte je Variable, Zeile für Zeile den Code durchgehen.

---

## Modul 05 – Qualitätssicherung

**QM** = Gesamtsystem, **QS** = Teil davon (prüfen/dokumentieren). **KVP** = kontinuierlicher Verbesserungsprozess.

**Normen:** ISO 9000 (Begriffe), **ISO 9001 (zertifizierbar, Anforderungen)**. Die Zertifizierung ist freiwillig: externes Audit, gültig i. d. R. 3 Jahre, jährliche Überwachungsaudits.

**PDCA:** Plan (Ist/Ziel/Maßnahmen) → Do (umsetzen) → Check (messen) → Act (anpassen, standardisieren) → wieder Plan.

**QM-Phasen:** Planung (Ziele) · Lenkung (während der Arbeit steuern, sofort eingreifen) · Sicherung (systematisch prüfen, **Audit**) · Verbesserung (aus Befunden lernen). **Testfall:** Vorbedingung + Schritte + Soll/Ist; Vorbedingung fehlt → Durchlauf ungültig, wiederholen, beide Läufe protokollieren.

**Testprotokoll Arbeitsplatz (je Arbeitsplatz eines):** Datum, Prüfer, Raum und Arbeitsplatz-Nummer, Testumgebung, Prüfpunkte (Boot, Netzwerk/Domäne, Peripherie, Software), Ergebnis OK/Fehler, Bemerkung, Unterschrift, Freigabe.

> Merke: „Plan ohne Do ist Theorie, Do ohne Check ist Glücksspiel, Check ohne Act ist sinnlos."

---

## Modul 06 – IT-Sicherheit und Datenschutz

**Schutzziele (CIA):** Vertraulichkeit (Verschlüsselung, Rechte), Integrität (Hashwerte, Signaturen), Verfügbarkeit (Backup, Redundanz).
Viertes Ziel oft: **Authentizität** (Echtheit des Absenders); erweitert auch **Zurechenbarkeit** (wer hat gehandelt – Protokolle, persönliche Konten).

**TOM (Art. 32 DSGVO):** technische (Firewall, Verschlüsselung, Backup) + organisatorische Maßnahmen (Richtlinien, Schulung, Berechtigungskonzept).
Auch TOM: **Pseudonymisierung** (Art. 32). **DSGVO ↔ BDSG:** BDSG ergänzt die DSGVO über Öffnungsklauseln, Unionsrecht geht vor.

**DSB-Pflicht:** § 38 BDSG — i. d. R. ab 20 Personen mit ständiger automatisierter Verarbeitung. IT-Sicherheitsbeauftragter: meist freiwillig.

**Verschlüsselung:** symmetrisch (1 Schlüssel, schnell, AES) / asymmetrisch (Schlüsselpaar, langsam, RSA) / **hybrid = Daten symmetrisch, Schlüsselaustausch asymmetrisch (TLS)**.

**Hash** = Einwegfunktion (Integrität, SHA-256); **Zertifikat** = Identität von CA bestätigt; **digitale Signatur** = Hash mit privatem Schlüssel → Authentizität + Integrität.
**Welcher Schlüssel?** Verschlüsseln mit dem **öffentlichen** Schlüssel des **Empfängers**, entschlüsseln mit dessen privatem. Signieren mit dem **eigenen privaten**, prüfen mit dem öffentlichen des Absenders.

**Authentifizierungsfaktoren:** Wissen, Besitz, Biometrie → 2FA = zwei **verschiedene** davon kombinieren (Passwort + PIN zählt nicht, beides ist Wissen).
**Passwort (BSI aktuell):** lang statt komplex, kein anlassloser Wechselzwang, gehasht + Salt speichern.

**Betroffenenrechte (DSGVO):** Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch.
**Datenpanne:** Meldung an die Aufsichtsbehörde **unverzüglich, möglichst binnen 72 Stunden** nach Bekanntwerden (Art. 33 DSGVO); sie entfällt nur, wenn ein Risiko für die Betroffenen unwahrscheinlich ist.
**Anonymisierung** = Personenbezug unumkehrbar weg; **Pseudonymisierung** = mit Schlüssel umkehrbar.

**BSI IT-Grundschutz:** Schutzbedarf je Objekt (Anwendung, System, Raum, Verbindung) und Schutzziel bewerten. Kategorien: **normal / hoch / sehr hoch**. Vererbung: **Maximumprinzip** (höchster Bedarf gewinnt), Kumulationseffekt (viele normale → hoch), Verteilungseffekt (Redundanz senkt).

**Zutrittskontrolle** = Wer kommt ins Gebäude (Tür)? **Zugangskontrolle** = Wer kommt an das System (Login)? **Zugriffskontrolle** = Wer darf welche Daten (Berechtigungen)?

**Backup:**
- **Voll** = alles (Restore: 1 Satz)
- **Differenziell** = alles seit letzter VOLLsicherung, wächst täglich (Restore: Voll + letzte Diff)
- **Inkrementell** = nur seit letzter Sicherung, klein (Restore: Voll + ALLE Inkremente)
- **3-2-1-Regel:** 3 Kopien, 2 Medientypen, 1 extern.
- **RPO** = höchstens hinnehmbarer Datenverlust (bestimmt den Sicherungstakt), **RTO** = höchstens hinnehmbare Ausfallzeit

**Härtung:** unnötige Dienste aus, Patches zeitnah, minimale Rechte. **Security by Design** (von Anfang an mitgeplant) / **by Default** (sicher voreingestellt). **Personal Firewall** schützt nur den einzelnen Rechner und kennt die Programme.
**Phishing:** nicht klicken, keine Daten eingeben, über einen **bekannten zweiten Kanal** rückfragen, der IT melden.

---

## Modul 07 – Leistungserbringung und Auftragsabschluss

**Vertragsarten:**
| Vertrag | geschuldet | IT-Beispiel |
|---|---|---|
| **Werkvertrag** | **Erfolg** (Abnahme!) | fertiges Netzwerk |
| **Dienstvertrag** | **Tätigkeit** | Admin-Stunden |
| Kaufvertrag | Ware + Eigentum | 10 Notebooks |
| Mietvertrag | Nutzung | Serverstellplatz |
| Leasing | Nutzung auf Zeit | PCs; Wartung je nach Vertragsart: Operating = Geber, Finanzierung = Nehmer |
| Lizenzvertrag | Nutzungsrecht | Microsoft 365 |
| Servicevertrag/SLA | messbare Servicewerte | 99,9 % Verfügbarkeit, Reaktionszeit |

**Verfügbarkeit = (Gesamtzeit − Ausfallzeit) ÷ Gesamtzeit × 100 %.** *30 Tage, 2 h Ausfall: 718 h ÷ 720 h = 99,72 %, also unter 99,9 %.* **Reaktionszeit** = bis die Bearbeitung beginnt, **Lösungszeit** = bis der Betrieb wieder läuft.

**Abnahme (Werkvertrag):** Gefahrenübergang, Gewährleistungsbeginn, Vergütung wird fällig, **Beweislast** für Mängel geht auf den Auftraggeber über. Das löst die **Abnahme** aus, auch ohne Unterschrift (§§ 640, 644 BGB); das **Abnahmeprotokoll** dient als Beweismittel. Bekannte Mängel immer vorbehalten – sonst gehen Nacherfüllung, Selbstvornahme, Minderung und Rücktritt verloren, Schadensersatz bleibt (§ 640 Abs. 3 BGB)!

**Mängelarten:** Schlechtleistung (schlechte Qualität), Falschlieferung (aliud – etwas anderes), Minderlieferung (zu wenig). Rechte: **zuerst Nacherfüllung**, nach erfolgloser Frist Minderung oder Rücktritt (nur bei erheblichem Mangel); Schadensersatz nur bei Verschulden. Unter Kaufleuten: Ware unverzüglich prüfen und rügen (§ 377 HGB).

**Unternehmensziele:** ökonomisch, ökologisch, sozial. Beziehungen: komplementär, konkurrierend, neutral.

**Organisation:** Einlinie (1 Chef, klar, langsam), Mehrlinie (mehrere Fachvorgesetzte, Spezialisierung, Konflikte), **Stablinie** (Linie + beratende Stäbe: Stabsstelle berät, hat **keine Weisungsbefugnis**, im Organigramm gestrichelt), Matrix (Funktion × Projekt, flexibel, Konfliktpotenzial).

**Aufbau = wer. Ablauf = wann.** Aufbauorganisation ist statisch (Stellen, Abteilungen, Instanzen; Werkzeug **Organigramm**), Ablauforganisation ist dynamisch (Reihenfolge und Termine; Werkzeuge **Gantt-Diagramm und Netzplan**). Die Aufbauorganisation entsteht aus **Aufgabenanalyse** (Gesamtaufgabe zerlegen) und **Aufgabensynthese** (Teilaufgaben zu Stellen bündeln).
**Dimensionen der Aufgabenanalyse:** Inhalt · Träger · Menge · Zeit · Rang · Sachmittel. *Der Marktpreis ist keine Dimension.*

**Vollmachten:** Handlungsvollmacht (§ 54 HGB) nur **gewöhnliche** Geschäfte; Prokura (§§ 48 ff. HGB) auch **außergewöhnliche**, aber nie Grundlagengeschäfte (Firma veräußern, Bilanz unterzeichnen, Insolvenzantrag) und Grundstücke verkaufen oder belasten nur mit besonderer Befugnis (§ 49 Abs. 2 HGB). Prokura erteilt **nur der Kaufmann selbst**; sie wirkt **ab Erteilung**, die Eintragung ins Handelsregister ist **deklaratorisch**.

**Change Management:** Promotoren einbinden · Skeptiker (fragt nach, ist offen) informieren · Bremser (zieht nur zögerlich mit) mit Argumenten gewinnen · Widerständler (lehnt offen ab) im Einzelgespräch nach Ursachen fragen. Widerstandsursachen: Angst vor Kompetenzverlust, Wissenslücken, persönliche Historie. Werkzeuge: Blended Learning, Multiplikatoren.

**Nachkalkulation:** Kostenerreichungsgrad = Istkosten ÷ Sollkosten × 100 % — über 100 % = teurer als geplant. *11.200 € ÷ 10.000 € = 112 %.* Danach: Soll-Ist-Vergleich, Abweichungsanalyse, Lessons Learned, Nachfolgeaufträge (Cross-Selling, Wartungsvertrag).

---

## Nur AP2 (in der AP1 nicht gefragt)

**Managementtechniken:** **MbO** (Führung über vereinbarte Ziele) · **MbE** (Eingriff nur bei Abweichung) · **MbD** (Aufgabe, Kompetenz *und* Verantwortung delegieren).

**Angebot rechtlich:** Das **Angebot** ist ein **Antrag** im Sinne des BGB, wenn es an eine bestimmte Person gerichtet, zugegangen und vollständig ist – der Vertrag entsteht erst durch **Antrag und Annahme**.
**Bindefristen:** unter Anwesenden sofort · per Brief etwa eine Woche · bei gesetzter Frist bis zum Fristablauf.
**Freizeichnungsklauseln** machen es unverbindlich: „freibleibend", „Preisänderung vorbehalten", „solange der Vorrat reicht".

---

## Typische Rechenaufgaben der AP1

1. Netzplan: FAZ/FEZ/SAZ/SEZ, Puffer, kritischer Weg
2. Nutzwertanalyse mit Gewichtung
3. Übertragungszeit (Datenmenge ÷ Rate, Bit/Byte!)
4. Energiekosten (W → kWh → €)
5. Wirkungsgrad Netzteil
6. Kostenvergleich Kauf/Leasing/Pay-per-Use
7. Vor-/Nachkalkulation und Abweichung
8. Backup-Speicherbedarf (voll/differenziell/inkrementell)
9. Schreibtischtest (Variablen verfolgen)
10. Lizenzkostenvergleich (Einzel/Volumen/Abo)
11. Subnetting (Präfix, Maske, nutzbare Hosts)
12. Bezugskalkulation und Skonto
13. Speicherbedarf von Bildern und Daten
14. Verfügbarkeit im SLA

**Prüfungstipps:** Einheiten immer mitschreiben und umrechnen (Bit vs. Byte!). Rechenweg zeigen — Teilpunkte! Bei „nennen" reichen Stichworte, bei „erläutern/begründen" ganze Sätze. Operatoren im Aufgabentext beachten.
`,n=/\n(?=#{1,2}\s)/;function r(e=t){return e.split(n).filter(e=>e.trim()).map(e=>({titel:(e.match(/^#{1,6}\s+(.+)/)??[])[1]??`Abschnitt`,koerper:e.replace(/^#{1,6}\s+.+\n?/,``),suchtext:e.toLowerCase()}))}function i(t,n){let r=(n||``).trim();return r?t.filter(t=>e(t.suchtext,r)):[...t]}var a=/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/;function o(e){let t=[];for(let n of e.split(a))n&&(n.startsWith(`**`)&&n.endsWith(`**`)&&n.length>4?t.push({art:`fett`,text:n.slice(2,-2)}):n.startsWith("`")&&n.endsWith("`")&&n.length>2?t.push({art:`code`,text:n.slice(1,-1)}):n.startsWith(`*`)&&n.endsWith(`*`)&&n.length>2?t.push({art:`kursiv`,text:n.slice(1,-1)}):t.push({art:`text`,text:n}));return t}function s(e,t,n){let r=t;for(;r<e.length&&n.test(e[r]);)r++;return e.slice(t,r)}function c(e,t,n){return{art:`liste`,geordnet:n,punkte:e.map(e=>o(e.replace(t,``)))}}function l(e){let t=e.map(e=>e.trim().replace(/^\|/,``).replace(/\|\s*$/,``).split(`|`).map(e=>e.trim()));return{art:`tabelle`,kopf:(t[0]??[]).map(o),zeilen:t.slice(2).map(e=>e.map(o))}}function u(e){let t=e.split(`
`),n=[],r=/^\s*[-*]\s/,i=/^\s*\d+\.\s/,a=/^\s*\|/,u=0;for(;u<t.length;){let e=t[u];if(/^\s*$/.test(e)||/^-{3,}\s*$/.test(e))u++;else if(/^#{1,6}\s/.test(e))n.push({art:`ueberschrift`,teile:o(e.replace(/^#+\s/,``))}),u++;else if(/^>\s/.test(e))n.push({art:`zitat`,teile:o(e.replace(/^>\s/,``))}),u++;else if(r.test(e)){let e=s(t,u,r);n.push(c(e,r,!1)),u+=e.length}else if(i.test(e)){let e=s(t,u,i);n.push(c(e,i,!0)),u+=e.length}else if(a.test(e)){let e=s(t,u,a);n.push(l(e)),u+=e.length}else n.push({art:`absatz`,teile:o(e)}),u++}return n}var d=/(`[^`]+`)|\[([^\]]+)\]\(([^)\s]*)\)|<br\s*\/?>|<strong>(.*?)<\/strong>|<em>(.*?)<\/em>|(?<![\w*])\*(?![\s).])((?:[^*`]*\*\*[^*`]+\*\*)+[^*`]*)(?<!\s)\*(?![\w*])|\*\*((?:[^*`]|`[^`]+`|\*[^*]+\*)+)\*\*/g;function f(e){let t=/^#(\d)(\d)-/.exec(e);return t?`${t[1]}.${t[2]}`:null}function p(e){let t=[],n=0;for(let r of e.matchAll(d))if(r.index>n&&t.push(...o(e.slice(n,r.index))),n=r.index+r[0].length,r[1]!==void 0)t.push({art:`code`,text:r[1].slice(1,-1)});else if(r[2]!==void 0){let e=r[3]??``;e.startsWith(`#`)?t.push({art:`link`,text:r[2],href:e,abschnitt:f(e)}):t.push({art:`text`,text:r[2]})}else r[4]===void 0?r[5]===void 0?r[6]===void 0?r[7]===void 0?t.push({art:`umbruch`}):t.push(...p(r[7]).map(e=>e.art===`link`||e.art===`umbruch`?e:{art:`fett`,text:e.text})):t.push(...p(r[6]).map(e=>e.art===`text`?{art:`kursiv`,text:e.text}:e)):t.push({art:`kursiv`,text:r[5]}):t.push({art:`fett`,text:r[4]});return n<e.length&&t.push(...o(e.slice(n))),t}var m=/\s*\{#[^}]*\}\s*$/;function h(e,t){let n=/^(\d)\.(\d)\s/.exec(e);return t===2&&n?`kurs-${n[1]}-${n[2]}`:null}function g(e){let t=e.map(e=>e.trim().replace(/^\|/,``).replace(/\|\s*$/,``).split(`|`).map(e=>e.trim()));return{art:`tabelle`,kopf:(t[0]??[]).map(p),zeilen:t.slice(2).map(e=>e.map(p))}}function _(e){return/^[ \t]*/.exec(e)[0].replace(/\t/g,`    `).length}function v(e){let t=``;return e.forEach((n,r)=>{let i=n.trim(),a=r===0||i.startsWith(`<br`)?``:/ {2}$/.test(e[r-1])&&e[r-1].trim()?`<br>`:` `;t+=a+i}),t}var y=/^\s*[-*]\s+\S/,b=/^\s*\d+\.\s+\S/,x=/^\s*\|/,S=/^\s*$|^\s*-{3,}\s*$|^\s*```|^\s*<\/?details|^#{1,6}\s|^>|^\s*[-*]\s+\S|^\s*\d+\.\s+\S|^\s*\|/;function C(e,t){let n=/^\s*```\s*(\S*)\s*$/.exec(e[t]);if(!n)return null;let r=t+1;for(;r<e.length&&!/^\s*```\s*$/.test(e[r]);)r++;return{block:{art:`code`,sprache:n[1]??``,text:e.slice(t+1,r).join(`
`)},weiter:r+1}}function w(e,t){let n=e[t];if(!/^\s*<details[^>]*>\s*(<summary>.*)?$/.test(n))return null;let r=1,i=t+1;for(;i<e.length&&(/<details[^>]*>/.test(e[i])&&r++,!(/<\/details>/.test(e[i])&&(r--,r===0)));)i++;let a=n.replace(/^\s*<details[^>]*>\s*/,``),o=[...a?[a]:[],...e.slice(t+1,i)],s=[],c=o.findIndex(e=>/^\s*<summary>/.test(e));return c>=0&&(s=p((/<summary>(.*?)(<\/summary>|$)/.exec(o[c])?.[1]??``).trim()),o=[...o.slice(0,c),...o.slice(c+1)]),{block:{art:`details`,titel:s,kinder:P(o.join(`
`))},weiter:i+1}}function T(e,t){let n=/^(#{1,6})\s+(.*)$/.exec(e[t]);if(!n)return null;let r=n[2].replace(m,``).trim(),i=n[1].length;return{block:{art:`ueberschrift`,ebene:i,teile:p(r),id:h(r,i)},weiter:t+1}}function E(e,t){if(!/^>/.test(e[t]))return null;let n=s(e,t,/^>/);return{block:{art:`zitat`,zeilen:[p(v(n.map(e=>e.replace(/^>\s?/,``))))]},weiter:t+n.length}}function D(e,t){if(!x.test(e[t]))return null;let n=s(e,t,x);return{block:g(n),weiter:t+n.length}}function O(e,t,n){return e!==void 0&&(t.test(e)||/^\s+\S/.test(e)&&n)}function k(e,t){let n=/^\s*(\d+)\./.exec(e)?.[1];return{ebene:Math.max(0,Math.round((_(e)-t)/2)),nummer:n===void 0?null:Number(n),zeilen:[e.replace(/^\s*(?:[-*]|\d+\.)\s+/,``)]}}function A(e,t){let n=e[t],r=y.test(n);if(!r&&!b.test(n))return null;let i=r?y:b,a=_(n),o=[],s=r?1:Number(/^\s*(\d+)\./.exec(n)[1]),c=t;for(;c<e.length;){let t=e[c];if(/^\s*```/.test(t)||/^\s*<\/?details/.test(t))break;if(/^\s*$/.test(t)){if(!O(e[c+1],i,o.length>0))break;c++}else if(y.test(t)||b.test(t))o.push(k(t,a)),c++;else if(/^\s+\S/.test(t)&&o.length)o[o.length-1].zeilen.push(t),c++;else break}let l=o.some(e=>e.nummer===null!==r);return{block:{art:`liste`,geordnet:!r,start:s,punkte:o.map(e=>{let t={ebene:e.ebene,teile:p(v(e.zeilen))};return l&&(t.nummer=e.nummer),t})},weiter:c}}function j(e,t){let n=t+1;for(;n<e.length&&!S.test(e[n]);)n++;return{block:{art:`absatz`,teile:p(v(e.slice(t,n)))},weiter:n}}var M=[N,C,w,T,E,A,D,j];function N(e,t){return/^\s*-{3,}\s*$/.test(e[t])?{block:{art:`trenner`},weiter:t+1}:null}function P(e){let t=e.replace(/\r\n?/g,`
`).split(`
`),n=[],r=0;for(;r<t.length;)if(/^\s*$/.test(t[r]))r++;else for(let e of M){let i=e(t,r);if(i){n.push(i.block),r=i.weiter;break}}return n}function F(e){let t=e.replace(/\r\n?/g,`
`).split(`
`),n=[],r=null,i=!1,a=()=>{r&&n.push({...r.a,koerper:r.z.join(`
`)}),r=null};for(let e of t){/^\s*```/.test(e)&&(i=!i);let t=i?null:/^##\s+(\d)\.(\d)\s+(.*)$/.exec(e);t?(a(),r={a:{nummer:`${t[1]}.${t[2]}`,id:`kurs-${t[1]}-${t[2]}`,titel:t[3].replace(m,``).trim()},z:[]}):!i&&/^#{1,2}\s/.test(e)?a():r&&r.z.push(e)}return a(),n}var I=16,L=e=>(e??[]).reduce((e,t)=>e+(`text`in t?t.text.length:0),0);function R(e,t){return e.map((e,n)=>`${Math.min(I,Math.max(L(e),...t.map(e=>L(e[n]))))}ch`)}export{i as a,u as i,P as n,r as o,R as r,F as t};