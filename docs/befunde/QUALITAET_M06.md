# QUALITAET_M06 – Qualitätsrunde Q6 (E083/E084/E087), 01.12.2026, gmail, Opus

**Nenner:** 232 Fragen mit `modul == "M06"` (`tools/pool_laden.js` `laden().fragen`, nach id sortiert): **156 `pruefungsteil: AP1`, 76 AP2**.
Für AP2-Fragen gilt `tools/wichtigkeit.py` Regel 3 (ap1 > 0 → AP1, sonst AP2): E1 = 0 bei AP2, E1 > 0 bei AP1 – ein Widerspruch ist ein Befund.
**Ausgabe:** `_to_delete/helfer/m06/dump.js` schreibt je 10 Fragen als JSON-Zeilen nach `b<index>.json` (Bash-Ausgabe ist bei ~30 KB gedeckelt; 20er-Blöcke zu groß).
**Gelesen (Teil 1):** Index 0–29 (M06-001 … M06-030), je Frage das ganze JSON inkl. Erklärungen, Verweis, Schlüsselbegriffe, `svg`.
Kurs `06_IT-Sicherheit_und_Datenschutz.md` ganz gelesen (774 Zeilen).
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024). Rechnungen nachgerechnet (018: 20+40+60+80 = 200 GB; 028: 3 × 2 = 6 TB, 8 ÷ 2 = 4 TB).
Bild M06-019 an den SVG-Koordinaten nachgemessen – **noch nicht gerendert** (Bildfragen gesammelt am Ende rendern: 019, 120, 701, 703, 961, 970–972; Weg siehe QUALITAET_M07 „Stand Teil 2b1“: HTML im Scratchpad + `python3 -m http.server` + eingebauter Browser, `cairosvg` fehlt auf dem PC).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-06.01 | AP1 | 808–838 | CIA, TOM, IT-Sicherheits- vs. Datenschutzbeauftragter, Passwort-Policy, Virenschutz/Personal Firewall/Verschlüsselung (sym./asym./hybrid), personelle Maßnahmen, BSI-Kompendium-Auszüge, DSGVO/BDSG, personenbezogene Daten, Betroffenenrechte, Einwilligung, Anonymisierung/Pseudonymisierung |
| T1-06.02 | AP1 | 844–855 | Schutzbedarfsanalyse für Anwendungen, IT-Systeme, Räume, Kommunikationsverbindungen |
| T1-06.03 | AP1 | 859–871 | Bausteine, Schutzbedarfskategorien (normal/hoch/sehr hoch), Risiko-Klassifikation mit Matrix, ISMS |
| T1-06.04 | AP1 | 873–904 | Security by Design/Default, IT-Sicherheitsmanagement, Härtung, Datensicherung/Backup, NAS, Zugangs-/Zugriffskontrolle, Verschlüsselung, Hash/Zertifikat/Signatur, Zweifaktor, Passwort-Policy bewerten, Personal Firewall |
| T2 Z. 1242–1352 | AP2 | 1242–1352 | FK 04: Schadenspotenziale, Ransomware/Phishing, Security by Design, Beratung, TOM, Risikoanalyse, MitM/SQL-Injection/DDoS, Pentest, Zutritts-/Zugangs-/Zugriffskontrolle, Log Management |
| T2 Z. 1501 | AP2 | 1495–1506 | Betriebssicherung: USV, Redundanzen, **RAID**, Backups (Katalog Z. 35: RAID nur Teil 2) |
| T2 Z. 1551–1582 | AP2 | 1551–1582 | Berechtigungskonzepte, physische Absicherung, Elementarrisiken, Firewall/Webfilter, Portsecurity, Bitlocker |
| T2 Z. 1743–1751 | AP2 | 1743–1751 | Schutzziele inkl. **Authentizität**, Schutzbedarfsanalyse, TOM |
| T2 Z. 2028–2080 | AP2 | 2028–2080 | Grundschutz, Gefährdungen, Angriffsszenarien; Firewall, NGF, IDS/IPS, Monitoring, Verschlüsselung, VPN, Zertifikatsinfrastruktur |
| T2 Z. 2255–2330 | AP2 | 2255–2330 | Datensicherung/-archivierung: Medien, Generationenprinzip, Snapshots, Aufbewahrung, Backupdauer berechnen, Restore |

**Skala:** Ebel 0–3 je Teil (E084). F1/F2 nicht mehr vergeben („–“); die Spalten bleiben für `tools/wichtigkeit.py`.

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – **noch nicht vorgelegt**.

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M06-001 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber |
| M06-002 | 3 | 2 | – | – | B | T1-06.01 CIA / T1-06.04 Hash | Längenausnahme (Nutzer-Entscheid 27./28.07.) – stehen lassen; sauber |
| M06-003 | 3 | 2 | – | – | B | T1-06.01 TOM | Art. 32 DSGVO wie Kurs 6.1, sauber |
| M06-004 | 3 | 1 | – | – | B | T1-06.01 Passwort-Policy | ORP.4.A23 (zeitgesteuerter Wechsel gestrichen) stimmt, sauber |
| M06-005 | 3 | 2 | – | – | B | T1-06.04 Verschlüsselung | sauber |
| M06-006 | 2 | 1 | – | – | Ä | T1-06.01 Rechte der Betroffenen | Frist 1 Monat (Art. 12 Abs. 3 DSGVO, Verlängerung um 2 Monate) richtig. **Verweisziel ohne Begriff:** Kurs 6.1 nennt die Auskunft, aber keine Frist und kein Art. 12 → Kurs 6.1 „Rechte der Betroffenen“ um „Antwort binnen eines Monats (Art. 12 Abs. 3)“ ergänzen |
| M06-007 | 3 | 1 | – | – | B | T1-06.01 Pseudonymisierung | Art. 4 Nr. 5 DSGVO sinngemäß, Pflichtbegriffe passen zum Kurs, sauber |
| M06-008 | 3 | 2 | – | – | B | T1-06.03 Schutzbedarfskategorien | Längenausnahme (27./28.07.) – stehen lassen. Kurs 6.2 nennt Produktionssteuerung als Beispiel „sehr hoch“; die 8 h im Stamm tragen die Einstufung nur schwach („möglicherweise Insolvenz“) – vertretbar |
| M06-009 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren | Zahlen wie Kurs-Wochenplan, sauber |
| M06-010 | 3 | 2 | – | – | B | T1-06.04 3-2-1 | sauber |
| M06-011 | 3 | 2 | – | – | B | T1-06.04 Zugangs-/Zugriffskontrolle | Längenausnahme (27./28.07.) – stehen lassen; sauber |
| M06-012 | 3 | 2 | – | – | Ä | T1-06.01 CIA | **Mehrdeutig:** „digitale Signatur“ steht in zwei rechten Spalten (Integrität „Hashwert und digitale Signatur“, Authentizität „Digitale Signatur und Zertifikat“) – Integrität ↔ „Signatur und Zertifikat“ ist ebenso vertretbar → Integrität auf „Hashwert und Änderungsprotokoll“ (Kurs 6.1 Tabelle) |
| M06-013 | 3 | 1 | – | – | B | T1-06.01 Rechte der Betroffenen | Extra (72-h-Meldung) guter Distraktor, sauber |
| M06-014 | 3 | 2 | – | – | B | T1-06.04 Verschlüsselung | Extra Base64 gut, sauber |
| M06-015 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber |
| M06-016 | 3 | 2 | – | – | Ä | T1-06.04 Zweifaktor | erklaerungLang „Nach Art. 32 DSGVO … ist MFA/2FA stark empfohlen“: Art. 32 nennt keine MFA (nur „Stand der Technik“, Pseudonymisierung, Verschlüsselung …) → **erfundene Normaussage**, umformulieren („gilt als Stand der Technik i. S. v. Art. 32“ oder BSI ORP.4); „erhöht die Sicherheit exponentiell“ → „deutlich“ |
| M06-017 | 3 | 1 | – | – | B | T1-06.01 CIA/TOM | Meldepflicht Art. 33/34 wie Kurs 6.1, sauber |
| M06-018 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren | 20+40+60+80 = 200 GB nachgerechnet; Distraktorerklärung „260 GB ist zu viel“ dünn, aber nicht falsch |
| M06-019 | 3 | 2 | – | – | B | T1-06.03 Risiko-Klassifikation | Bild an Koordinaten nachgemessen: X (560/90) liegt in Spalte „Hoch (67–100 %)“, Zeile „Sehr hoch“, Feld rot → kritisch. Prozentbänder 0–33/33–67/67–100 weichen von Kurs 6.3 (<10/10–50/>50 %) ab – Beispielwerte, kein Fehler; „Standard-Werkzeug der Schutzbedarfsanalyse“ → genauer Risikoanalyse (Kurs 6.3) · **Gerendert 01.12.:** X im roten Feld oben rechts (Hoch/Sehr hoch), lesbar, Befund bleibt |
| M06-020 | 2 | 1 | – | – | Ä | T1-06.01 Rechte der Betroffenen | Musterlösung (1) „Name und Kontaktdaten des **Verarbeiters**“ gehört nicht zum Auskunftsinhalt nach Art. 15 (das ist Art. 13/14; Begriff ist „Verantwortlicher“) → (1) durch „Herkunft der Daten“ ersetzen, „Kontaktdaten“ aus Pflichtgruppe 2 nehmen; Rest (Zwecke, Empfänger, Speicherdauer, Rechte) stimmt mit Art. 15 Abs. 1 |
| M06-021 | 3 | 2 | – | – | B | T1-06.04 Härtung / Least Privilege | sauber |
| M06-022 | 3 | 1 | – | – | B | T1-06.04 Härtung | wie Kurs 6.4, Extra gut, sauber |
| M06-023 | 3 | 2 | – | – | B | T1-06.01 Sicherheitsvorfall | „melden und eindämmen, nicht neu aufsetzen“ wie Kurs 6.1, sauber |
| M06-024 | 3 | 1 | – | – | B | T1-06.01 Meldepflicht Art. 33 | 72 h ab Bekanntwerden wie Kurs, sauber |
| M06-025 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | AP2 (Katalog Z. 35: RAID nur Teil 2), sauber |
| M06-026 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Extras RAID 4 / JBOD gut, sauber |
| M06-027 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | sauber |
| M06-028 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 3 × 2 = 6 TB, 8 ÷ 2 = 4 TB nachgerechnet, sauber |
| M06-029 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | wie Kurs (Spiegelpartner), sauber |
| M06-030 | 3 | 2 | – | – | Ä | T1-06.02 Schutzbedarfsanalyse | Logik richtig (Risikoanalyse nach BSI 200-2 erst bei hohem/sehr hohem Bedarf). **Verweisziel ohne Begriff:** „Strukturanalyse“ steht nicht in Kurs 6.2 (Schritt 1 heißt dort „Objekt definieren“) → Kurs 6.2 Schritt 1 um „(Strukturanalyse)“ ergänzen |
| M06-031 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | „RAID ist kein Backup“ wie Kurs 6.4, sauber |
| M06-032 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 3/4 = 75 % nachgerechnet, sauber |
| M06-033 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | degraded/Rebuild wie Kurs, sauber |
| M06-034 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Write Penalty wie Kurs, sauber |
| M06-035 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Hot Spare wie Kurs, sauber |
| M06-036 | 0 | 2 | – | – | B | T2 Z. 2028–2080 IDS/IPS | sauber |
| M06-037 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Paare eindeutig, sauber |
| M06-038 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | sauber |
| M06-039 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Paare eindeutig (Zero-Day nur anomaliebasiert, wie Kurs), sauber |
| M06-040 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 IDS/IPS | **Bestand widerspricht sich:** Port 443 = HTTPS; richtige Antwort „prüft auch den Inhalt erlaubter Verbindungen“, erklaerungKurz „untersucht den Inhalt (Deep Packet Inspection)“. Kurs 6.4 (IDS/IPS, ⚠️ Verschlüsselung): bei HTTPS sieht der Sensor nur Verbindungsdaten, außer bei **TLS-Inspection**. → in erklaerungKurz/Lang ergänzen „bei HTTPS nur mit TLS-Inspection (Entschlüsselung an der Firewall/am Proxy)“ |
| M06-041 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | False Positive/Negative wie Kurs, sauber |
| M06-042 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Spiegelport/TAP wie Kurs, sauber |
| M06-043 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | sauber |
| M06-044 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | sauber |
| M06-045 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | (6 − 2) × 4 = 16 TB nachgerechnet (Kurs-Rechenbeispiel), sauber |
| M06-046 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | kleinste Platte = 2 TB wie Kurs, sauber |
| M06-047 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | wie Kurs-Tabelle Hardware/Software-RAID, sauber |
| M06-048 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 75 % → 50 % nachgerechnet, sauber |
| M06-049 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | HIDS-Integritätsprüfung wie Kurs, sauber |
| M06-050 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Reihenfolge = Kurs „Reaktion auf einen Alarm“ (1)–(5), sauber |
| M06-051 | 3 | 2 | – | – | Ä | T1-06.03 Risiko-Klassifikation mit Matrix | **Mehrdeutig (Klasse 4):** Element 1 „Fileserver … **kein getestetes Backup** … noch nie vorgekommen“ soll „selten“ sein – die eigene erklaerungLang sagt „‚ist noch nie passiert‘ ist keine Maßnahme“, und Datenverlust ohne Backup (Löschen, Ransomware) ist nicht selten → Element durch einen eindeutig seltenen Fall ersetzen (z. B. Brand im Serverraum, Backup vorhanden, aber nicht außer Haus). **Klasse 5 bestätigt:** Quadrant „Aufwand begrenzen (häufig, aber billig)“ ↔ Kurs 6.3 Risikomatrix „vermindern“; „vermeiden oder versichern“ ↔ Kurs „vermeiden oder übertragen“ – Bezeichnungen angleichen |
| M06-052 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren | Kreuze stimmen mit Kurs-Tabelle. Verweis-Untertitel „Sicherungsarten und Wiederherstellung“ ist keine Kursüberschrift (dort „Datensicherung und Backup-Verfahren“) – Hinweis, Klasse 6 |
| M06-053 | 3 | 1 | – | – | B | T1-06.01 Meldepflicht Art. 33/34 | Art. 4 Nr. 12 und 72 h ab Bekanntwerden stimmen; Verschlüsselung → Meldung kann entfallen wie Kurs 6.1. „ohne unangemessene Verzögerung“ ist die engl. Fassung („without undue delay“), Kurs/dt. Text „unverzüglich“ – B126 (Art. 33) entschieden, nur Hinweis. Verweis-Untertitel „Datenschutzvorfall, Meldepflicht“ ≠ Kursüberschrift „Datenschutzverletzung, …“ (Klasse 6) |
| M06-054 | 0 | 3 | – | – | B | T2 Z. 2028–2080 NGF | wie Kurs (NGFW), sauber |
| M06-055 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | gezielte Ausnahme wie Kurs, sauber |
| M06-056 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | 0-1-1-2 wie Kurs-Tabelle, sauber |
| M06-057 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | Migration ≠ Rebuild wie Kurs, sauber |
| M06-058 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | XOR-Beispiel 1⊕0⊕1 = 0, B = 1⊕1⊕0 = 0 nachgerechnet, sauber |
| M06-059 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Charge/Rebuild-Last wie Kurs, sauber |
| M06-060 | 0 | 2 | – | – | B | T2 Z. 2028–2080 IDS/IPS | sauber |
| M06-061 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Portscan-Muster wie Kurs, sauber |
| M06-062 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | TLS-Inspection wie Kurs – Gegenstück zu 040 (dort fehlt der Hinweis), sauber |
| M06-063 | 0 | 2 | – | – | B | T2 Z. 2028–2080 Firewall/IDS/IPS | = Kurs-Tabelle „Hauptaufgabe“, Extras gut, sauber |
| M06-064 | 2 | 2 | – | – | B | T1-06.04 Personal Firewall | Regelwerk durchgespielt: 10.0.1.7 → 10.0.0.5:22 trifft zuerst Regel 2 (Verbot) → Regel 3 vor 2. Erste passende Regel wie Kurs 6.4, sauber |
| M06-065 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | wie Kurs-Tabelle Firewall-Arten, sauber. Thema „IDS/IPS“ für Firewall-Fragen (065–069): einziges AP2-Thema außer RAID, Hinweis |
| M06-066 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | sauber |
| M06-067 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | Verbindungstabelle wie Kurs, sauber |
| M06-068 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall/DMZ | sauber |
| M06-069 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall/DMZ | Regeln = Kurs „Typische Regeln“, sauber |
| M06-070 | 0 | 2 | – | – | B | T2 Z. 2028–2080 IDS/IPS | sauber |
| M06-071 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Platzierung vor/hinter Firewall wie Kurs, sauber |
| M06-072 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Paare = Kurs „Platzierung im Netzplan“, sauber |
| M06-073 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 IDS/IPS | **Klasse 6 (HTTPS-Inhalt ohne TLS-Inspection):** NIDS im DMZ-Segment soll „Angriffe über den erlaubten Port 443 erkennen“ – Kurs 6.4: bei HTTPS sieht ein NIDS nur Verbindungsdaten, außer TLS-Inspection oder HIDS. → in erklaerungLang ergänzen „Inhalte nur, wenn TLS vorher entschlüsselt wird (TLS-Inspection); sonst HIDS auf dem Webserver“ |
| M06-074 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | sauber |
| M06-075 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | sauber |
| M06-076 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall/DMZ | Regelwerk durchgespielt: Internet→.50.10:443 R1, LAN→.50.10:443 R1, .50.10→.10.20:3306 R2, .50.20→.10.20 R3 Verbot, .50.10→.10.30:445 R3, Internet→.10.20 R5 – Lösung 0/2/4 stimmt, sauber |
| M06-077 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | ALG wie Kurs-Tabelle, sauber |
| M06-078 | 3 | 1 | – | – | B | T1-06.04 Personal Firewall | ausgehende Regel, GPO, Profil „Öffentlich“ wie Kurs 6.4, sauber |
| M06-079 | 3 | 1 | – | – | B | T1-06.04 Zugangs-/Zugriffskontrolle | sauber |
| M06-080 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 IDS/IPS | 0,4 % × 25.000 = 100 nachgerechnet, Logik stimmt. **Klasse 6:** IPS „wehrt Angriffe über den erlaubten Port 443 ab“ ohne TLS-Hinweis – wie 040/073 einen Satz zur TLS-Inspection ergänzen |
| M06-081 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 IDS/IPS | 1.200 − 1.140 = 60, × 2 min = 2 h, 1.200 × 2 = 40 h nachgerechnet. **Klasse 6:** Stamm „Angriffe über den erlaubten Port 443 sollen erkannt werden“, richtige Antwort „Angriffe über Port 443 blieben sichtbar“, Distraktorerklärung 1 „genau diese Angriffe sieht das IDS“ – ohne TLS-Hinweis (Gegenstück 083 sagt das Gegenteil) → „sichtbar bleiben die Verbindungen; den Inhalt nur mit TLS-Inspection“ ergänzen. **Wurzel im Kurs:** 6.4 „Angriffserkennung“ Einleitung nennt selbst „Port 443 zum Webserver“ als Beispiel für das, was ein IDS erkennt – dort auf „Port 80“ oder Satz zur TLS-Inspection ändern |
| M06-082 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | Signatur/Anomalie wie Kurs, sauber |
| M06-083 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | TLS-Inspection/HIDS wie Kurs „⚠️ Verschlüsselung“ – Referenz für Klasse 6, sauber |
| M06-084 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | HIDS-Prüfsummen + „Reaktion auf einen Alarm“ wie Kurs, sauber |
| M06-085 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | = Kurs-Tabelle Hauptaufgaben. „Angriff über Port 443 … das IDS **kann** ihn melden“ – Klasse 6 nur schwach (Möglichkeitsform, IDS in der DMZ), Hinweis bei der Umsetzung von 081 mitziehen |
| M06-086 | 0 | 3 | – | – | B | T2 Z. 2028–2080 NGF | wie Kurs NGFW + Merksatz „je tiefer, desto langsamer“, sauber |
| M06-087 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | 150/200 = 75 % nachgerechnet, FP/FN wie Kurs, sauber |
| M06-088 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | (5 − 2) × 4 = 12 TB ≥ 10, n = 4 → 8 TB nachgerechnet, sauber |
| M06-089 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | (4 − 1) × 8 = 24 TB, Hot Spare zählt nicht – wie Kurs, sauber |
| M06-090 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 20/16/12/24 TB und (3 − 1) × 2 = 4 TB nachgerechnet, Extra 8 TB gut, sauber |
| M06-091 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Spiegelpartner 1+2 wie Kurs (RAID 10 „mit Glück“), sauber |
| M06-092 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | (4 − 1) × 4 = 12, 6 × 4 ÷ 2 = 12, 2 × 120 = 240 EUR nachgerechnet, sauber |
| M06-093 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | = Kurs „Im Zustand degraded gilt“, sauber |
| M06-101 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber |
| M06-102 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber |
| M06-103 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber |
| M06-104 | 3 | 2 | – | – | B | T1-06.01 TOM | Kurs 6.1 kennt nur T und O; „Personell“ steht im Kurs-Beispiel „Datenschutz in der Praxis“ – Rechte Spalte „Organisatorische/Personelle Maßnahme“ trägt das, sauber |
| M06-105 | 3 | 2 | – | – | B | T1-06.02 Vererbung | Kumulationseffekt wie Kurs 6.2, sauber |
| M06-106 | 3 | 1 | – | – | Ä | T1-06.01 Social Engineering | Inhalt richtig (CEO-Fraud, Rückruf über zweiten Kanal = Kurs 6.1). **Thema „Schutzziele (CIA)“ falsch** → „Phishing & Social Engineering“ (wie 107). **Klasse 7:** Verweis „6.1 IT-Sicherheitsrichtlinien und Schulungen“ → „6.1 – Social Engineering: der Angriff auf den Menschen“ |
| M06-107 | 3 | 1 | – | – | Ä | T1-06.01 Phishing-Mail erkennen | Musterlösung = Kurs „Eine Phishing-Mail erkennen“ (5 Merkmale). Tippfehler „mit unerwartete Dateitypen“ → „unerwarteten“. **Klasse 7:** Verweis „6.1 und 6.4 – Schulungen und Awareness, Authentifizierung“ → „6.1 – Eine Phishing-Mail erkennen“ |
| M06-108 | 3 | 1 | – | – | B | T1-06.01 personenbezogene Daten | = Kurs-Beispiel Anonymisierung, sauber |
| M06-109 | 3 | 1 | – | – | B | T1-06.01 DSGVO | AVV Art. 28 wie Kurs 6.1, sauber |
| M06-110 | 3 | 1 | – | – | Ä | T1-06.01 Meldepflicht Art. 33 | **Normaussage verdreht:** Lückensatz „idealerweise ohne unbegründete Verzögerung, **spätestens** aber nach 72 Stunden“ – Art. 33 Abs. 1: „unverzüglich und möglichst binnen 72 Stunden“, eine spätere Meldung ist mit Begründung zulässig (Kurs 6.1: „möglichst binnen 72 Stunden“). B126 betrifft nur die Fundstelle im Buch, nicht den Wortlaut → „unverzüglich, möglichst binnen ___ Stunden“ |
| M06-111 | 3 | 1 | – | – | B | T1-06.04 Hash | sauber |
| M06-112 | 3 | 1 | – | – | Ä | T1-06.04 Signatur | Antwort richtig. erklaerungLang „Das ist rechtlich bindend als qualifizierte elektronische Signatur nach eIDAS“ – **zu weit:** eine digitale Signatur ist nur mit qualifiziertem Zertifikat und sicherer Signaturerstellungseinheit eine QES → „kann … sein, wenn …“ oder Satz streichen |
| M06-113 | 2 | 1 | – | – | B | T1-06.04 Zertifikat | Chrome-Schloss 2023 ersetzt stimmt (Chrome 117); alternde Jahreszahl, Hinweis |
| M06-114 | 3 | 1 | – | – | B | T1-06.03 ISMS | wie Kurs 6.3, sauber |
| M06-115 | 3 | 1 | – | – | B | T1-06.04 Härtung | = Kurs „Härtung“ 4 Punkte, Extra gut, sauber |
| M06-116 | 3 | 1 | – | – | B | T1-06.04 Personal Firewall | Deny by default wie Kurs, sauber |
| M06-117 | 3 | 1 | – | – | B | T1-06.04 Zweifaktor | = Kurs Faktoren, sauber |
| M06-118 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren | wie Kurs-Tabelle inkrementell, sauber |
| M06-119 | 3 | 2 | – | – | Ä | T1-06.02 Schutzbedarfsanalyse | **Bestand widerspricht sich:** Musterlösung Verfügbarkeit „Hoch“ mit Begründung „1–2 Stunden … nicht existenzbedrohend, Ersatzgerät schnell“ – Kurs 6.2 Beispiel stuft genau das („1–2h Ausfall verkraftbar“) als **Normal** ein; Vertraulichkeit „Sehr hoch … existenzbedrohend“ gegen Kurs „PC Vertraulichkeit Hoch (Kundendaten)“. → Verfügbarkeit Normal, Vertraulichkeit Hoch (Sehr hoch nur mit Zahlungsdaten begründet), Gesamtschutz dann Hoch; Pflichtbegriffe tragen das. Tippfehler „Der Notebook“ |
| M06-120 | 3 | 2 | – | – | B | T1-06.01 Verschlüsselung hybrid | Hybrid = Kurs 6.1/6.4; Bild: AES für Daten, RSA für Schlüssel, Paket an Empfänger stimmig (Rendern siehe Abschnitt Bildfragen) · **Gerendert 01.12.:** „1) verschlüsselte Daten“ belegt x 477–603 im Kasten 460–620 (passt, 17 px Rand); engste Zeile „Empfänger öffnet 2) mit dem“ 464–616 (4 px Rand) – kein Überlauf (getBBox im eingebauten Browser) |
| M06-200 | 3 | 1 | – | – | B | T1-06.02 Objektarten | = Katalog T1-06.02 und Kurs 6.2 Schritt 1, sauber |
| M06-201 | 3 | 1 | – | – | B | T1-06.01 Social Engineering | = Kurs-Tabelle, Extra = Pretexting gut, sauber |
| M06-202 | 3 | 1 | – | – | B | T1-06.01 Social Engineering | „Verizon DBIR seit Jahren rund zwei Drittel“ – alternde Zahl (2024: 68 %), Hinweis |
| M06-203 | 3 | 1 | – | – | B | T1-06.01 TOM | Wortlaut Art. 32 Abs. 1 stimmt, sauber |
| M06-204 | 3 | 1 | – | – | B | T1-06.01 TOM | sauber („konkretisiert in … BSI C5“: C5 ist ein Cloud-Kriterienkatalog – unscharf, Hinweis) |
| M06-205 | 3 | 1 | – | – | Ä | T1-06.04 Passwort-Policy | Antwort richtig (Kurs „keine Wiederverwendung“). erklaerungLang „Statistisch funktioniert es bei **10-30 %** der Konten“ – **unbelegte/erfundene Zahl** (übliche Trefferquoten beim Credential-Stuffing liegen im Promille- bis niedrigen Prozentbereich) → Zahl streichen |
| M06-206 | 3 | 1 | – | – | B | T1-06.02 Objektarten | sauber |
| M06-207 | 3 | 1 | – | – | B | T1-06.02 Objektarten | Extra „Geschäftsführerin“ gut, sauber |
| M06-208 | 3 | 1 | – | – | Ä | T1-06.01 DSGVO/BDSG | Inhalt richtig (Öffnungsklauseln, § 38 BDSG, Anwendungsvorrang). **Verweis falsch:** „Abschnitt 6.4 – Datenschutzgesetze: DSGVO und BDSG“ – die Überschrift steht in **6.1** → „Abschnitt 6.1 – …“ |
| M06-209 | 3 | 1 | – | – | B | T1-06.01 ITSiBe vs. DSB | = Kurs-Tabelle, sauber |
| M06-210 | 3 | 1 | – | – | B | T1-06.01 Virenschutz | = Kurs-Tabelle Heuristik, sauber |
| M06-211 | 3 | 1 | – | – | B | T1-06.01 Virenschutz | sauber |
| M06-212 | 3 | 1 | – | – | B | T1-06.01 Virenschutz | = Kurs „Betrieb“/„Grenze“, sauber |
| M06-213 | 3 | 1 | – | – | B | T1-06.04 Personal Firewall | ausgehende Programmregel wie Kurs, sauber |
| M06-214 | 3 | 1 | – | – | B | T1-06.04 Personal Firewall | sauber |
| M06-215 | 3 | 1 | – | – | B | T1-06.04 Personal Firewall | sauber |
| M06-216 | 3 | 1 | – | – | B | T1-06.03 Bausteine | = Kurs-Tabelle 10 Schichten, Extras APP/NET gut, sauber |
| M06-217 | 3 | 1 | – | – | B | T1-06.03 Bausteine | = Kurs 6.3 (Basis/Standard/erhöht, Abgrenzung 200-2-Vorgehensweisen), sauber |
| M06-218 | 3 | 1 | – | – | B | T1-06.03 Bausteine/Modellierung | „nach der Schutzbedarfsfeststellung“, SYS.2.1 wie Kurs 6.3, sauber |
| M06-219 | 3 | 1 | – | – | B | T1-06.01 Einwilligung | Art. 7 Abs. 3 wie Kurs 6.1 „Konsequenzen der Einwilligung“, sauber |
| M06-220 | 3 | 1 | – | – | B | T1-06.01 Einwilligung | Kopplungsverbot Art. 7 Abs. 4, Nachweis Abs. 1 wie Kurs, sauber |
| M06-221 | 3 | 1 | – | – | B | T1-06.01 Einwilligung | sauber |
| M06-222 | 3 | 1 | – | – | B | T1-06.03 ISMS | wie Kurs 6.3 ISMS, sauber |
| M06-223 | 3 | 1 | – | – | B | T1-06.03 ISMS (PDCA) | PDCA wie Kurs, sauber |
| M06-301 | 3 | 1 | – | – | Ä | T1-06.01 Passwort-Policy | Antwort richtig. **Erklärung widersprüchlich:** erklaerungKurz „speichern das Master-Passwort … lokal oder verschlüsselt im Online-Safe“ – das Master-Passwort wird gar nicht gespeichert (erklaerungLang sagt das selbst); erklaerungLang beginnt mit „Der Vorteil:“ vor einer Richtigstellung → Kurz: „speichern das Master-Passwort nicht; sie legen nur den damit verschlüsselten Tresor ab“. **Klasse 1/7:** „Passwort-Manager“ steht nicht im Kurs, Untertitel „IT-Sicherheitsrichtlinien und Passwort-Manager“ ≠ Überschrift „IT-Sicherheitsrichtlinien – Passwort-Policy“ |
| M06-302 | 3 | 1 | – | – | Ä | T1-06.04 Zweifaktor | Lücken richtig. **Klasse 2 bestätigt:** erklaerungLang „Nach Art. 32 DSGVO werden MFA-Systeme für sensible Daten stark empfohlen“ – Art. 32 nennt MFA nicht (wie 016) → „gilt als Stand der Technik i. S. v. Art. 32“. Klasse 7: Untertitel „Multi-Faktor-Authentifizierung“ ≠ Kursüberschrift „Authentifizierung und Autorisierung“ (Hinweis) |
| M06-303 | 3 | 1 | – | – | Ä | T1-06.04 Zweifaktor | Zuordnung eindeutig. **Bestand widerspricht sich:** linke Spalte „Passwort (8+ Zeichen)“ gegen Kurs 6.1/6.4 „mindestens 12 Zeichen“ → „Passwort oder PIN“. „Smartcards … aus der Ferne nicht angreifbar“ (erklaerungLang) zu absolut → „kaum“. Klasse 7: Untertitel „Authentifizierungsmittel und deren Eigenschaften“ ohne Kursüberschrift (Hinweis) |
| M06-304 | 2 | 2 | – | – | Ä | T1-06.04 Verschlüsselung hybrid | Fachlich richtig (TLS 1.3: ECDHE, RSA-Schlüsseltransport gestrichen, PFS). **Klasse 1:** ECDHE/PFS stehen nicht im Kurs – 6.4 „Verschlüsselungstechniken“ sagt nur „asymmetrisch für … Schlüsselaustausch“ → dort einen Satz „seit TLS 1.3 berechnen beide Seiten den Sitzungsschlüssel (ECDHE), er wird nicht übertragen“ ergänzen. Klasse 7: Untertitel „Hybrid-Verschlüsselung und TLS (RFC 8446, TLS 1.3)“ ohne Kursüberschrift |
| M06-305 | 3 | 1 | – | – | Ä | T1-06.04 Signatur | Musterlösung = Kurs-Tabelle (Hash mit privatem Schlüssel). **Klasse 10 bestätigt:** Merke „Das ist rechtsverbindlich nach der eIDAS-Verordnung“ – nur eine QES ist der Unterschrift gleichgestellt → streichen oder „kann … sein“. Beispielfirma „Ratzeburg Notarkammer KdoeR“ empfängt eine Kundenbestellung – unpassend, Hinweis. Klasse 7: Untertitel ≠ „Hashwerte, Zertifikate, digitale Signaturen“ |
| M06-306 | 2 | 1 | – | – | B | T1-06.04 Zugangs-/Zugriffskontrolle | Längenausnahme (27./28.07.) – stehen lassen. RBAC = Kurs 6.4 Tabelle Zugriff; Untertitel „Zugriffskontroll-Modelle und RBAC“ ohne Kursüberschrift (Klasse 7, Hinweis) |
| M06-307 | 3 | 1 | – | – | B | T1-06.04 Härtung / Least Privilege | Längenausnahme (27./28.07.) – stehen lassen; = Kurs „Härtung“, sauber |
| M06-308 | 3 | 1 | – | – | B | T1-06.04 Härtung | Musterlösung = Kurs „Härtung“ + Personal Firewall, Pflichtbegriffe passen. erklaerungLang „Reihenfolge … erst Patches, dann die Firewall“ fragwürdig (Firewall vor Netzanschluss), Hinweis |
| M06-309 | 3 | 1 | – | – | B | T1-06.01 Social Engineering | = Kurs „Unterschied Phishing / Spear-Phishing“, sauber (Untertitel Klasse 7, Hinweis) |
| M06-310 | 3 | 1 | – | – | B | T1-06.01 Social Engineering | Pretexting = Kurs-Tabelle, sauber |
| M06-311 | 3 | 1 | – | – | Ä | T1-06.01 Social Engineering | Paare eindeutig, Extra = Tailgating gut. **Bestand widerspricht sich:** erklaerungLang „CEO-Fraud: zielt auf Führungskräfte ab“ – CEO-Fraud **gibt sich als** Führungskraft aus und zielt auf Mitarbeitende (Kurs-Tabelle; Paar selbst richtig); „auf Führungskräfte zielen“ ist Whaling (309) → „gibt sich als Chef aus“. „Phishing (Mass)“ → „Masse“ |
| M06-312 | 3 | 1 | – | – | B | T1-06.01 TOM | Art. 32, DMZ technisch, Berechtigungskonzept organisatorisch = Kurs 6.1, sauber |
| M06-313 | 3 | 1 | – | – | Ä | T1-06.01 Meldepflicht Art. 33 | Lücken richtig (72/33/Bekanntwerden). **Klasse 8 bestätigt:** erklaerungLang „Die 72 Stunden sind die Obergrenze“ – Art. 33 Abs. 1 erlaubt eine spätere Meldung mit Begründung der Verzögerung → „Richtwert; wer später meldet, muss die Verzögerung begründen“. Thema „IT-Sicherheit und Datenschutz-Vorfall“ – Einzelthema neben „DSGVO & Datenschutz“, prüfen |
| M06-401 | 3 | 2 | – | – | B | T1-06.01 CIA | sauber (Authentizität als Distraktor mit „erweiterte Schutzziele“ korrekt erklärt) |
| M06-402 | 3 | 1 | – | – | B | T1-06.04 Zweifaktor | Faktoren = Kurs 6.4, sauber |
| M06-403 | 3 | 1 | – | – | Ä | T1-06.01 TOM | Lösung richtig. **Erklärung veraltet:** Merke „Preisverhandlung ist kaufmännisch, aber keine Sicherheitsmaßnahme“ – keine Option nennt eine Preisverhandlung (Distraktor ist jetzt die Cyberversicherung) → Merke auf „Eine Versicherung mildert Folgen, schützt aber keine Daten“ ändern |
| M06-461 | 3 | 1 | – | – | B | T1-06.04 Verschlüsselung | = Kurs 6.1/6.4; erklaerungKurz „asymmetrisch … sicherer“ unscharf, Hinweis |
| M06-462 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren | = Kurs-Tabelle; Untertitel „Sicherungs- und Verfügbarkeitskonzepte“ ohne Kursüberschrift (Klasse 7, Hinweis) |
| M06-501 | 3 | 1 | – | – | Ä | T1-06.04 Passwort-Policy | **Mehrdeutig (Klasse 4):** neben Zeile 3 (Klartext) widerspricht auch Zeile 2 „Zeichenmischung: Groß-, Kleinbuchstaben, Ziffern, Sonderzeichen“ dem Kurs 6.4 „✗ Keine unnötigen Sonderzeichen erzwingen“ → Zeile 2 durch eine eindeutig richtige ersetzen (z. B. „Passwortwechsel: nur bei Verdacht auf Kompromittierung“). **Bestand widerspricht sich (Wurzel im Kurs):** erklaerungKurz „ein schneller Hash wie SHA-256 allein genügt für Passwörter nicht mehr“ (fachlich richtig) gegen Kurs 6.1 Z. 82 „Speicherung nur gehashed (z. B. SHA-256 + Salt)“ und 6.4 Z. 537 → Kurs auf „bcrypt/Argon2 mit Salt“ ändern. Untertitel ohne Kursüberschrift (Klasse 7) |
| M06-502 | 2 | 1 | – | – | B | T1-06.04 Personal Firewall / Härtung | SSH von überall = Fehler, sauber. Stamm „interne Webserver“ gegen Erklärung „der Webserver ist öffentlich“ – Hinweis („öffentliche Webserver“) |
| M06-503 | 2 | 1 | – | – | B | T1-06.04 Zertifikat | sauber (Untertitel Klasse 7, Hinweis) |
| M06-542 | 2 | 2 | – | – | B | T1-06.04 Backup-Verfahren | Formeln geprüft: tage ∈ {14, 21, 28} → 5·tage/7 = 10/15/20 ganzzahlig; s4 = (s1+s3)/1000. Szenario (tägliche Voll- plus differenzielle Sicherung) didaktisch schief, aber im Merke offengelegt – Hinweis |
| M06-543 | 3 | 2 | – | – | B | T1-06.04 RPO/RTO | = Kurs „Wiederherstellungsziele“, Pflichtbegriffe passen, sauber |
| M06-544 | 3 | 2 | – | – | B | T1-06.04 Backup-Verfahren / 3-2-1 / GVS | Musterlösung = Kurs „Eine Strategie für RPO 1 h / RTO 4 h“, Pflichtbegriffe passen, sauber |
| M06-545 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 16/4/12/8 TB nachgerechnet, sauber |
| M06-546 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | = Kurs „Welches Level wofür“, Rebuild, sauber |
| M06-547 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 0+1 vs. 10 (2 von 3 / 1 von 3) wie Kurs, sauber |
| M06-548 | 3 | 2 | – | – | B | T1-06.04 RPO/RTO | sauber |
| M06-549 | 3 | 2 | – | – | B | T1-06.04 RPO/RTO | 22 Uhr → 21 Uhr = 23 h nachgerechnet, = Kurs-Warnsatz, sauber |
| M06-550 | 3 | 2 | – | – | B | T1-06.04 RPO/RTO / 3-2-1 | „Takt, Trennung, Test“ = Kurs; Option „NAS1“ ohne Einführung (Tippfehler?), Hinweis |
| M06-551 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 12/8/2 nachgerechnet, sauber |
| M06-552 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | 18/15/12/9 TB nachgerechnet, sauber |
| M06-553 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | Rebuild Spiegel vs. Parität wie Kurs, sauber |
| M06-554 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | 0+1: 2 von 3, RAID 10: 1 von 3 nachgerechnet, „doppelt so oft“ (2/3 gegen 1/3) stimmt; wie Kurs Z. 484–490 |
| M06-555 | 0 | 2 | – | – | B | T2 Z. 1501 RAID | 50 % beide, keine Parität, sauber |
| M06-556 | 0 | 3 | – | – | B | T2 Z. 1501 RAID | degraded/Hot Spare wie Kurs Z. 475–477; RAID 6 = zwei Ausfälle richtig |
| M06-557 | 3 | 2 | – | – | B | T1-06.04 Datensicherung | Online-Sicherung von Ransomware mitverschlüsselt, 3-2-1 + Offline wie Kurs Z. 386/395 |
| M06-558 | 3 | 2 | – | – | B | T1-06.04 Datensicherung | GVS-Prinzip wie Kurs Z. 413–416, Distraktor 3-2-1 sauber abgegrenzt |
| M06-559 | 3 | 2 | – | – | B | T1-06.04 Datensicherung | Snapshot ≠ Backup wie Kurs Z. 421–434 |
| M06-560 | 3 | 2 | – | – | B | T1-06.04 Datensicherung/NAS | vier Medien eindeutig, Extra (Snapshot) passt zu keinem Paar, sauber |
| M06-620 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 Firewall/VPN/IDS | Musterlösung sauber (IDS passiv, IPS inline). **Klasse 1:** Verweis nur „6.4 – Angriffserkennung: IDS und IPS“; Firewall steht in 6.4 „Netzwerk-Firewalls und DMZ“, VLAN nur in Kurs 03 Z. 269, VPN in Kurs 04 „VPN“ (Z. 677) → Mehrfachverweis |
| M06-621 | 0 | 3 | – | – | Ä | T2 Z. 2028–2080 Firewall/VPN/IDS | Paare eindeutig, Extra (Need-to-know) passt zu keinem. **Klasse 1** wie 620 (VLAN/„Broadcastdomänen“ nur Kurs 03 Z. 269–270, VPN Kurs 04) → Mehrfachverweis |
| M06-622 | 0 | 3 | – | – | Ä | T2 Z. 1551–1582 Netzsegmentierung | Antwort richtig (VLAN + ACL am L3-Übergang). **Klasse 1:** Verweis „6.4 – Netzwerk-Firewalls und DMZ“ nennt weder VLAN noch ACL-Segmentierung; VLAN steht in Kurs 03 Z. 269 → Verweis ergänzen. Thema „IDS/IPS“ passt nicht (Hinweis Teil 2a) |
| M06-623 | 0 | 3 | – | – | B | T2 Z. 2028–2080 IDS/IPS | IDS passiv am Spiegelport, IPS inline wie Kurs Z. 611–615, sauber |
| M06-624 | 3 | 2 | – | – | B | T1-06.04 Verschlüsselung / Zugangskontrolle | Remote-Access-VPN richtig; Verweis Kurs 04 „4.5 – VPN“ stimmt (Z. 594/677). Kleinigkeit: Frage „NAS (192.168.30.20)“, Optionen „NAS1“ |
| M06-625 | 3 | 2 | – | – | B | T1-06.04 Verschlüsselung | Ports 22/443/995 und SFTP≠FTPS wie Kurs Z. 521–528; Extra SNMPv3 passt zu keinem. Klasse 7: Untertitel „Verschlüsselungstechniken und Zertifikate“ ≠ „Verschlüsselungstechniken (Wiederholung + Vertiefung)“ |
| M06-626 | 2 | 2 | – | – | B | T1-06.04 / Kurs 03 OSI | Kreuze = Kurs 06 Z. 530–531 (VLAN/Port-Security 2, Paketfilter 3+4, IPsec 3, TLS 6 „Prüfungszuordnung“, Proxy 7). Hinweis: Verweis nur Kurs 03 „3.2“ – die Zuordnung der Maßnahmen steht in Kurs 06 Z. 530 → Mehrfachverweis |
| M06-627 | 2 | 3 | – | – | B | T1-06.04 / T2 Z. 1551–1582 Firewall | alle vier Fälle gegen Regel 1–4 nachgeprüft, nur Option 1 erlaubt; Erklärungen stimmen. Hinweis: AP1-Frage verweist auf AP2-Abschnitt |
| M06-628 | 3 | 2 | – | – | B | T1-06.01 Verschlüsselung hybrid | sauber; Klasse 7 wie 625 |
| M06-629 | 3 | 2 | – | – | B | T1-06.04 Zertifikat | Zertifikat = CA-signierter öffentlicher Schlüssel wie Kurs 6.4 Z. 533ff., sauber |
| M06-630 | 0 | 3 | – | – | B | T2 Z. 2028–2080 Firewall | ALG Schicht 7 wie Kurs Z. 571ff. Hinweis Klasse 6 (schwach): Download-Prüfung bei HTTPS nur mit TLS-Inspection – Frage sagt ausdrücklich „HTTP“, darum kein Ä |
| M06-701 | 3 | 1 | – | – | B | T1-06.04 Datensicherung | Zonen = Rechtecke (30/160/290, 70, 100×50) deckungsgleich; Sohn täglich wie Kurs Z. 413. Klasse 7: Untertitel „Backup-Strategien & Generationenprinzip“ ≠ „Wiederherstellungsziele, Generationenprinzip und Snapshots“ (Rendern siehe Bildfragen) |
| M06-702 | 3 | 2 | – | – | Ä | T1-06.01 TOM | Zuordnung eindeutig (Wiederherstellung = technisch-reaktiv, Notfallplan aktivieren = org.-reaktiv), Art. 33 „binnen 72 h“ als Meldekette vertretbar (kein „spätestens“). Keine Risikomatrix (Auftrag nannte 702 für Klasse 5 – entkräftet). **Klasse 1:** Achse „präventiv/reaktiv“ steht nirgends im Kurs 06 (`grep präventiv` = 0) → TOM-Abschnitt Z. 30–47 um Wirkungszeitpunkt ergänzen |
| M06-703 | 3 | 2 | – | – | B | T1-06.01 Verschlüsselung asymmetrisch | Ziele 1–3 eindeutig (öff. Schlüssel Empfänger / Geheimtext / priv. Schlüssel Empfänger), zwei Fehllabels sauber. Klasse 7: Untertitel „Asymmetrische Verschlüsselung“ ohne Kursüberschrift (Rendern siehe Bildfragen) |
| M06-704 | 3 | 1 | – | – | B | T1-06.01 Datenschutzverletzung | Reihenfolge schlüssig, Art. 34 bei hohem Risiko richtig. Hinweis Klasse 8 (schwach): erklaerungLang „muss binnen 72 Stunden … erfolgen“ ohne „unverzüglich und möglichst“ (B126: 72 h stehen lassen – kein „spätestens“, darum kein Ä). Klasse 7: Untertitel „Vorgehen bei Datenschutzvorfällen“ |
| M06-705 | 3 | 2 | – | – | B | T1-06.04 Signatur | Hash → priv. Schlüssel → Übertragung → öff. Schlüssel → Vergleich, IHK-übliche Darstellung. Klasse 7: „Digitale Signatur“ ≠ „Hashwerte, Zertifikate, digitale Signaturen“ |
| M06-706 | 3 | 2 | – | – | B | T1-06.01 Verschlüsselung | 0/1/3/4 richtig, RSA asymmetrisch, sauber |
| M06-731 | 3 | 2 | – | – | B | T1-06.04 Security by Design | SbD vs. SbDefault sauber abgegrenzt, Art. 25 DSGVO richtig |
| M06-732 | 3 | 2 | – | – | B | T1-06.04 Security by Default | sauber |
| M06-733 | 3 | 2 | – | – | B | T1-06.04 Security by Design/Default | sechs Paare eindeutig (Opt-in = Default), sauber |
| M06-734 | 3 | 2 | – | – | B | T1-06.04 Security by Design/Default | Musterlösung und Pflichtbegriffe passen, Art. 25 Abs. 1/2 richtig |
| M06-735 | 3 | 2 | – | – | B | T1-06.01 Meldepflicht Art. 33 | „unverzüglich, möglichst innerhalb von 72 Stunden“ = Normtext, Art. 34 richtig. Klasse 7: Untertitel „IT-Sicherheit und Datenschutz-Vorfall“ ohne Kursüberschrift |
| M06-736 | 3 | 2 | – | – | B | T2 Z. 1242–1352 Ransomware / T1-06.04 | vom Netz trennen + melden, BSI rät von Zahlung ab, sauber. Klasse 7 wie 735 |
| M06-737 | 3 | 2 | – | – | B | T1-06.04 Security by Design | Antwort richtig; Hinweis: erklaerungLang noch im alten Fließtext-Format „(1) … (2)“, nennt HTTPS/TLS 1.3-Voreinstellung (eher Default) als Design-Beispiel – Kleinigkeit |
| M06-738 | 3 | 2 | – | – | B | T1-06.04 Security/Privacy by Design | 0/1/2 richtig; Fließtext-Format wie 737 |
| M06-739 | 3 | 1 | – | – | B | T1-06.01 Meldepflicht Art. 33 | Antwort richtig, Art. 34 bei hohem Risiko richtig. Hinweis Klasse 8 (schwach): erklaerungLang „innerhalb von 72 Stunden … erfolgen muss“ (kein „spätestens“, B126); Fragestamm „Nach DSGVO: Felsberger …“ holprig. Klasse 7: Untertitel „DSGVO Art. 33 und 34 – Meldepflichten bei Datenpannen“ |
| M06-740 | 3 | 2 | – | – | B | T1-06.04 / T2 Z. 1242–1352 | isolieren → dokumentieren → melden, sauber. Klasse 7: Untertitel „Notfallmaßnahmen und Incident Response“ |
| M06-742 | 3 | 2 | – | – | B | T1-06.01 TOM | sechs Zuordnungen = Kurs 6.1 Z. 34–47 wörtlich (Backup technisch, Berechtigungskonzept organisatorisch) |
| M06-744 | 3 | 2 | – | – | B | T1-06.01 personelle Maßnahmen | Sicherheitsbewusstsein = Katalog „personelle Maßnahme“, sauber |
| M06-745 | 3 | 2 | – | – | B | T1-06.01 personelle Maßnahmen | 30 % ist Fallzahl, keine Statistik (Klasse 9 nicht berührt), sauber |
| M06-746 | 3 | 1 | – | – | B | T1-06.04 NAS | NAS = Verfügbarkeit/Backup-Ziel, RAID AP2 richtig (Katalog Z. 35) |
| M06-747 | 3 | 2 | – | – | B | T1-06.04 Datensicherung | eingebundenes NAS mitverschlüsselt, Offline-Kopie, sauber |
| M06-750 | 3 | 2 | – | – | Ä | T1-06.01 CIA | 0/1/2 richtig, Distraktoren 3/4 sauber begründet (Backup-Zeitpunkt). **Stimmigkeit:** „Treysaer Steuerkanzlei“ mit „vertraulichen Konstruktionsplänen“ → z. B. „Mandantenakten“. Klasse 7: Verweis „6.1: Schutzziele … (CIA)“ (Doppelpunkt statt „ – “, Überschrift „CIA-Schutzziele der Informationssicherheit“) |
| M06-751 | 2 | 2 | – | – | B | T1-06.01 DSGVO/Auftragsverarbeitung | Art. 28 AVV, Drittland (SCC/DPF), Art. 6 Abs. 1 lit. a/f, Art. 21 Abs. 2 – alle richtig, Kurs Z. 147–152/196–206 deckt es. Hinweis: erklaerungLang Fließtext, Selbstlob „entspricht dem … Niveau der AP1-Prüfung“. Klasse 7: Untertitel |
| M06-752 | 3 | 2 | – | – | B | T1-06.04 Security by Default | Design vs. Default sauber begründet |
| M06-770 | 3 | 2 | – | – | B | T1-06.01 CIA | Backup = Verfügbarkeit, Distraktoren sauber. Klasse 7: Untertitel „Schutzziele (CIA) gekoppelt mit Backup & Verfügbarkeit“ |
| M06-771 | 3 | 2 | – | – | Ä | T1-06.04 Datensicherung | **Veraltete Erklärung (wie 403):** erklaerungKurz „Zu kurze Aufbewahrung untergräbt sie“ und erklaerungLang „Falsch ist das Löschen aller Backups nach einer Woche“ – die falsche Option lautet heute „nur auf demselben Server ablegen“. Dazu: „Redundante Hardware und USV“ als „Bestandteil eines Backup-Konzepts“ unscharf (Verfügbarkeit ja, Backup nein). Klasse 7: Untertitel |
| M06-772 | 3 | 2 | – | – | B | T1-06.04 Datensicherung | Restore-Test, sauber; Klasse 7: Untertitel |
| M06-773 | 3 | 2 | – | – | B | T1-06.01 TOM Art. 32 | Art. 32 technikneutral, Verschlüsselung/Pseudonymisierung = Normtext, sauber |
| M06-774 | 3 | 2 | – | – | Ä | T1-06.01 TOM Art. 32 | **Veraltete Erklärung:** erklaerungKurz „Das Veröffentlichen von Kundendaten“, erklaerungLang „Die Veröffentlichung aller Kundendaten“ – die Option lautet „Weitergabe … an alle Mitarbeiter“ |
| M06-940 | 3 | 2 | – | – | Ä | T1-06.01 DSGVO | Wahrheitswerte richtig, 72 h mit „möglichst“. **Klasse 1:** Marktortprinzip (Art. 3), auf dem die falsche Aussage beruht, steht nicht im Kurs 6.1 (`grep Marktort` = 0) → Kurs ergänzen. Klasse 7: Verweis ohne „ – “ |
| M06-941 | 3 | 2 | – | – | B | T1-06.04 Passwort-Policy | richtig, nennt bcrypt/scrypt/Argon2 statt schneller Hashes – **bestätigt Klasse 12** (Kurs Z. 82/537 „SHA-256 + Salt“ widerspricht) |
| M06-942 | 3 | 2 | – | – | B | T1-06.01 CIA | vier Kreuze eindeutig, „RAID ist kein Backup“ richtig. Klasse 7: Verweis ohne „ – “ |
| M06-943 | 3 | 2 | – | – | B | T1-06.04 Hash/Zweifaktor | drei Lücken eindeutig, Pepper/Token sauber abgegrenzt |
| M06-944 | 3 | 2 | – | – | B | T1-06.01 Phishing | sauber; Klasse 7: Untertitel „Social Engineering und Phishing-Angriffe“ mit Geviertstrich |
| M06-945 | 3 | 1 | – | – | Ä | T1-06.01 Meldepflicht Art. 33 | **Klasse 8:** erklaerungLang „Meldung an die Aufsichtsbehörde nach Art. 33 DSGVO (**max. 72 Stunden**)“ – widerspricht der eigenen Lösung in schritt2 und erklaerungKurz („möglichst binnen 72 Stunden“). Klasse 7: Untertitel |
| M06-950 | 3 | 2 | – | – | Ä | T1-06.03 Risiko-Klassifikation mit Matrix | Zuordnung eindeutig. **Klasse 5 (Begriffe vermischt):** Achsen Eintrittswahrscheinlichkeit × Schadenshöhe = Risikomatrix (Kurs 6.3 Z. 312ff.), heißt aber „Schutzbedarfs-Matrix“ und verweist auf 6.2; erklaerungLang zieht das Maximumprinzip heran und sagt „Häufigkeit allein sagt nichts über den Schutzbedarf“ – Schutzbedarf (6.2) hängt gar nicht an der Häufigkeit. → „Risikomatrix“, Verweis „6.3 – Risikoanalyse und Risikomatrix“, Maximumprinzip-Satz streichen |
| M06-951 | 3 | 2 | – | – | Ä | T1-06.03 Risiko-Klassifikation mit Matrix | wie 950 (Klasse 5: „Schutzbedarfs-Matrix“ für eine Risikomatrix, Verweis 6.2 statt 6.3). Kleinigkeit: „zuletzt 2011 dokumentiert“ ist eine alternde Jahreszahl |
| M06-952 | 3 | 2 | – | – | B | T1-06.01 Phishing / T2 Z. 1242–1352 | Dringlichkeit × Risiko-Matrix eindeutig und in sich begründet (keine Risikomatrix nach 6.3, Klasse 5 nicht berührt). Klasse 7: Untertitel „IT-Sicherheit – Social Engineering und Phishing-Erkennung“ |
| M06-960 | 3 | 2 | – | – | Ä | T1-06.01 Incident Management | Reihenfolge Erkennen → Eindämmen → Beseitigen → Wiederherstellen → Lessons Learned richtig. **Klasse 1:** Kurs nennt nur „Berichtswesen und Incident Management“ (Z. 46) und „Incident-Response definiert“ (Z. 213), keine Phasen → Kurs 6.1 um die fünf Phasen ergänzen. Klasse 7: Untertitel |
| M06-961 | 3 | 2 | – | – | B | T1-06.01 CIA | drei Ziele eindeutig, Authentizität als Fehllabel sauber (Rendern siehe Bildfragen) |
| M06-970 | 3 | 2 | – | – | B | T1-06.04 Härtung | Zonen = Rechtecke (11.5/10+40n, 345×30) deckungsgleich; Telnet → SSH wie Kurs Z. 525; 12 Zeichen = Kurs. Hinweis: erklaerungLang Fließtext (Rendern siehe Bildfragen) |
| M06-971 | 3 | 2 | – | – | B | T1-06.04 Firewall | Zonen = Rechtecke deckungsgleich; erste passende Regel und Deny by Default stehen im Verweisziel „Personal Firewall konfigurieren“ (Z. 557ff.), obwohl Perimeter-Firewall – Hinweis, kein Ä. „Need-to-know/Least Privilege“ gleichgesetzt – Kleinigkeit (Rendern siehe Bildfragen) |
| M06-972 | 3 | 2 | – | – | Ä | T1-06.04 Zugriffskontrolle | Zonen = Rechtecke (10/10+40n, 300×30) deckungsgleich, Lösung „Jeder – Vollzugriff“ vertretbar. **Bestand widerspricht sich:** erklaerungKurz „erlaubt praktisch allen Netzwerkbenutzern uneingeschränkten Zugriff“ – erklaerungLang sagt richtig „es gilt stets die restriktivere Einstellung“ (NTFS: nur Konstruktion – Ändern) → Kurz auf „zu weit, widerspricht dem Minimalprinzip, Schutz hängt allein an NTFS“ ändern (Rendern siehe Bildfragen) |
| M06-973 | 3 | 2 | – | – | B | T1-06.04 Passwort-Policy bewerten | 0/2/3/4 richtig, kein anlassloser Wechsel = Kurs Z. 80. **Bestätigt Klasse 12** (Argon2/bcrypt gegen Kurs Z. 82 „SHA-256 + Salt“). Hinweis: Abgleich gegen Leak-Listen steht nicht im Kurs |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (01.12.2026, gmail, Opus – 30 Fragen, Index 0–29 = M06-001 … M06-030)

- **30 gelesen: 25 B, 5 Ä, 0 L** (aus der Tabelle gezählt: `awk -F'|' '/^\| M06-/{c[$7]++}'`).
- **Offen: Index 30–231 = M06-031 … M06-973, 202 Fragen** (Kontext-Schwelle Start+150k; die Pflichtlektüre kostete ~75k).
- **Fehlerklassen für die Folgeteile und den poolweiten Nachscan:**
  1. **Verweisziel ohne Begriff** (Kurs 6.x nennt den abgefragten Begriff nicht): 006 (Auskunftsfrist 1 Monat / Art. 12), 030 („Strukturanalyse“). Weitere Kandidaten beim Lesen: Fristen, Paragrafen, BSI-Begriffe (Strukturanalyse, Modellierung, Basis-/Standard-Absicherung).
  2. **Erfundene Normaussage:** Art. 32 DSGVO „empfiehlt MFA“ (016) – Regex `Art\. ?32[^.]{0,120}(MFA|Multi-Faktor|2FA|Zwei-Faktor)`.
  3. **Art. 15 vs. Art. 13/14 vermischt** („Kontaktdaten des Verarbeiters“ als Auskunftsinhalt, 020) – Regex `Art\. ?15[^"]{0,400}(Kontaktdaten|Verarbeiter)`.
  4. **Mehrdeutige Zuordnung** durch denselben Begriff in zwei rechten Spalten (012, „digitale Signatur“) – bei allen `zuordnung`-Fragen mitprüfen.
  5. **Bestand uneinheitlich (Kandidat):** Prozentbänder der Risikomatrix (019: 0–33/33–67/67–100 %) gegen Kurs 6.3 (<10/10–50/>50 %) – weitere Matrix-Fragen (051, 702, 950–952) mitlesen.
- **Längenausnahmen (Nutzer-Entscheid 27./28.07.) in M06:** 002, 008, 011, 306, 307 – stehen lassen, nicht melden.

## Stand Teil 2a (01.12.2026, gmail, Opus – 50 Fragen, Index 30–79 = M06-031 … M06-080)

- **80 gelesen: 71 B, 9 Ä, 0 L** (aus der Tabelle gezählt: `awk -F'|' '/^\| M06-/{c[$7]++}'`); davon Teil 2a: 46 B, 4 Ä.
- **Offen: Index 80–231 = M06-081 … M06-973, 152 Fragen** (Folgesitzung, Kontext-Schwelle Start+150k erreicht).
- **Neue Fehlerklassen:**
  6. **HTTPS-Inhalt ohne TLS-Inspection** (Bestand widerspricht sich; Kurs 6.4 „⚠️ Verschlüsselung“ und M06-062 sagen: bei HTTPS sieht ein NIDS/IPS nur Verbindungsdaten): 040, 073, 080. Nachscan-Regex (ganzes Objekt): `(443|HTTPS)[^"]{0,400}(Inhalt|Deep Packet|abwehr|erkennen)` und Gegenprobe ohne `TLS-Inspection` im selben Objekt.
  7. **Verweis-Untertitel ohne Kursüberschrift** (Hinweis, kein Ä allein): 052 („Sicherungsarten und Wiederherstellung“ statt „Datensicherung und Backup-Verfahren“), 053 („Datenschutzvorfall, Meldepflicht“ statt „Datenschutzverletzung, …“). Nachscan: Untertitel nach „Abschnitt 6.x – “ gegen die `###`-Überschriften der Kursdatei.
- **Bestätigt:** Klasse 4 (mehrdeutige Zuordnung) und 5 (Risikomatrix uneinheitlich) an **051**: Element „Fileserver ohne getestetes Backup“ nicht eindeutig „selten“; Quadranten „Aufwand begrenzen“/„vermeiden oder versichern“ ↔ Kurs 6.3 „vermindern“/„vermeiden oder übertragen“.
- **Hinweise ohne Ä:** Thema „IDS/IPS“ trägt auch alle AP2-Firewall-/DMZ-Fragen (065–077) – es ist das einzige AP2-Thema neben „RAID-Systeme“ (Themenliste gemessen: 13 Themen, 2 AP2). 053 „ohne unangemessene Verzögerung“ (engl. Fassung) neben Kurs „unverzüglich“ – B126 entschieden.
- **Bildfragen noch nicht gerendert** (019, 120, 701, 703, 961, 970–972) – Folgesitzung.

## Stand Teil 2b (01.12.2026, gmail, Opus – 50 Fragen, Index 80–129 = M06-081 … M06-216)

- **130 gelesen: 113 B, 17 Ä, 0 L** (aus der Tabelle gezählt: `awk -F'|' '/^\| M06-/{c[$7]++}'`); davon Teil 2b: 42 B, 8 Ä.
- **Offen: Index 130–231 = M06-217 … M06-973, 102 Fragen** (`b130.json` … `b230.json`; Folgesitzung, Kontext-Schwelle Start+150k).
- **Klasse 6 bestätigt + Wurzel gefunden:** 081 („Angriffe über Port 443 blieben sichtbar“), schwach 085 („kann ihn melden“). **Der Kurs selbst** nennt in 6.4 „Angriffserkennung: IDS und IPS“ (Einleitung, Z. 605–606) „Port 443 zum Webserver“ als Beispiel für das, was ein IDS erkennt, und widerspricht damit seinem eigenen Absatz „⚠️ Verschlüsselung“ (Z. 641–643) – Umsetzung: Kurssatz zuerst ändern, dann 040/073/080/081/085.
- **Klasse 7 bestätigt (Verweis-Untertitel ohne Kursüberschrift), jetzt auch mit falscher Abschnittsnummer:** 106, 107 (Untertitel), **208** („6.4 – Datenschutzgesetze: DSGVO und BDSG“, steht in 6.1). Nachscan: Untertitel nach „Abschnitt 6.x – “ gegen die `###`-Überschriften **und deren Abschnittsnummer**.
- **Neue Fehlerklassen:**
  8. **Art. 33 als harte Frist** („spätestens nach 72 Stunden“, 110) – Art. 33 Abs. 1: „unverzüglich und möglichst binnen 72 Stunden“. Regex: `spätestens[^"]{0,40}72|72[^"]{0,40}spätestens`.
  9. **Unbelegte Zahl/Statistik in Erklärungen** (205 „10-30 % der Konten“; Hinweis 202 Verizon DBIR) – Regex: `Statistisch|\d+ ?- ?\d+ ?%` über `erklaerungLang`.
  10. **Rechtsfolge überzogen** (112 „rechtlich bindend als qualifizierte elektronische Signatur nach eIDAS“) – Regex: `qualifizierte elektronische Signatur|eIDAS`.
  11. **Musterlösung gegen Kurs-Beispiel** (119: Schutzbedarf Verfügbarkeit „Hoch“ bei „1–2 h verkraftbar“, Kurs 6.2 „Normal“) – bei Schutzbedarfs-Freitexten Kategorien gegen Kurs 6.2 lesen.
- **Thema falsch:** 106 (CEO-Fraud unter „Schutzziele (CIA)“).
- **Bildfragen noch nicht gerendert** (019, 120, 701, 703, 961, 970–972).

## Stand Teil 2c (01.12.2026, gmail, Opus – 40 Fragen, Index 130–169 = M06-217 … M06-553)

- **170 gelesen: 144 B, 26 Ä, 0 L** (aus der Tabelle gezählt: `awk -F'|' '/^\| M06-/{c[$7]++}'`); davon Teil 2c: 31 B, 9 Ä.
- **Offen: Index 170–231 = M06-554 … M06-973, 62 Fragen** (`b170.json` … `b230.json`), danach Bildfragen rendern (019, 120, 701, 703, 961, 970–972) und poolweiter Nachscan der Klassen 1–12. Kontext-Schwelle Start+150k erreicht (Pflichtlektüre ~76k).
- **Bestätigt:** Klasse 2 (Art. 32 „empfiehlt MFA“) an **302**; Klasse 8 („72 h sind die Obergrenze“) an **313**; Klasse 10 (eIDAS „rechtsverbindlich“) an **305**; Klasse 4 (zweite fehlerhafte Zeile) an **501**; Klasse 1 (Begriff fehlt im Kurs) an **301** (Passwort-Manager) und **304** (ECDHE/PFS); Klasse 7 (Untertitel ohne Kursüberschrift) an fast jeder 3xx/4xx/5xx-Frage – ab hier nur noch als Hinweis gezählt.
- **Neue Fehlerklasse:**
  12. **Kurs veraltet gegen Pool (Passwort-Hash):** 501 sagt richtig „SHA-256 allein genügt für Passwörter nicht mehr (Argon2id/bcrypt)“, Kurs 6.1 Z. 82 „Speicherung nur gehashed (z. B. SHA-256 + Salt)“ und 6.4 Z. 537 (Hash-Tabelle „Passwort-Speicherung … SHA-256“) sagen das Gegenteil → Kurs zuerst ändern. Nachscan-Regex: `SHA-?256[^"]{0,80}(Salt|Passw)`.
- **Weitere Einzelbefunde:** 311 „CEO-Fraud zielt auf Führungskräfte“ (das ist Whaling, 309); 403 Merke nennt eine Option („Preisverhandlung“), die es nicht mehr gibt – Klasse „veraltete Erklärung“, Nachscan: Merke-/Erklärungsbegriffe gegen die Optionen; 303 „Passwort (8+ Zeichen)“ gegen Kurs 12 Zeichen.
- **Hinweis Kurs 6.2 Z. 251:** „Gesamtschutz: Sehr hoch (wegen Maximumprinzip)“ im Arbeitsplatz-Beispiel – bei Klasse 11 (119) mitlesen.

## Stand Teil 2d (01.12.2026, gmail, Opus – 62 Fragen, Index 170–231 = M06-554 … M06-973)

- **ALLE 232 GELESEN: 193 B, 39 Ä, 0 L** (aus der Tabelle gezählt: `awk -F'|' '/^\| M06-/{c[$7]++}'`); davon Teil 2d: 49 B, 13 Ä. Regel 3 (`tools/wichtigkeit.py`: AP2 ⇒ E1 = 0, AP1 ⇒ E1 > 0) gegen die `b*.json` geprüft: 0 Verstöße.
- **Offen:** Bildfragen rendern (Abschnitt „Bildfragen“) und poolweiter Nachscan (Abschnitt „Nachscan“), sofern unten noch nicht eingetragen.
- **Bestätigt in Teil 2d:**
  - Klasse 1 (Begriff fehlt im Verweisziel / im Kurs): **620, 621, 622** (VLAN nur Kurs 03 Z. 269, VPN Kurs 04 Z. 677), **702** („präventiv/reaktiv“: `grep präventiv` im Kurs 06 = 0), **940** (Marktortprinzip Art. 3 fehlt), **960** (Incident-Response-Phasen fehlen; Kurs nur „Incident Management“ Z. 46/213).
  - Klasse 5 (Risikomatrix): **950, 951** heißen „Schutzbedarfs-Matrix“, verweisen auf 6.2, sind aber Wahrscheinlichkeit × Schaden (6.3) und mischen das Maximumprinzip hinein. **702** ist keine Risikomatrix (TOM-Matrix) – Verdacht entkräftet; **952** (Dringlichkeit × Risiko) in sich stimmig.
  - Klasse 8 („Obergrenze“): **945** („max. 72 Stunden“ gegen eigene Lösung „möglichst binnen“). Schwach, ohne Ä (kein „spätestens“, B126): 704, 739 („muss binnen/innerhalb von 72 Stunden“).
  - Klasse 12 (Kurs veraltet, Passwort-Hash): **941, 973** nennen bcrypt/scrypt/Argon2 – stützen die Kursänderung Z. 82/537.
  - Klasse 6 (HTTPS-Inhalt): nur schwach an 630 (ALG prüft Downloads; Frage sagt ausdrücklich HTTP) – kein Ä.
  - Klasse 7 (Untertitel ohne Kursüberschrift): an rund der Hälfte der 7xx/9xx-Fragen; dazu Formatabweichungen „6.1: …“ (750), „6.1 Datenschutzgesetze“ ohne „ – “ (940, 942, 970, 971), Geviertstrich (944). Nur Hinweis.
- **Neue Fehlerklasse:**
  13. **Veraltete Erklärung zu einer ersetzten Option** (Teil 2c: 403): **771** (Erklärung „Löschen aller Backups nach einer Woche“, Option heute „nur auf demselben Server“), **774** (Erklärung „Veröffentlichen von Kundendaten“, Option „Weitergabe an alle Mitarbeiter“). Nachscan: Wörter der `erklaerungKurz/Lang`, die „Falsch ist …“/„Das … ist ein Verstoß“ einleiten, gegen die falschen Optionen – maschinell nur grob (Regex `Falsch ist|ist keine (geeignete )?Schutzmaßnahme|Zu kurze`), Rest beim Lesen.
- **Weitere Einzelbefunde:** 750 (Steuerkanzlei mit „Konstruktionsplänen“), 972 (erklaerungKurz „uneingeschränkter Zugriff“ gegen erklaerungLang „restriktivere Einstellung gilt“).
- **Hinweise ohne Ä:** 737, 738, 751, 970 noch im alten Fließtext-Format „(1) … (2)“; 626 Verweis nur Kurs 03, die Maßnahmen-Schichten stehen in Kurs 06 Z. 530; 627 AP1-Frage auf AP2-Abschnitt; 971 Perimeter-Firewall verweist auf „Personal Firewall konfigurieren“ (Regelreihenfolge steht dort, darum richtig).

## Bildfragen (gerendert 01.12.2026, eingebauter Browser, HTML mit utf-8 im Scratchpad über python -m http.server 127.0.0.1)

- **Alle acht gerendert:** 019, 120, 701, 703, 961, 970, 971, 972. Hotspot-Zonen als Overlay gezeichnet: bei **701, 970, 971, 972 deckungsgleich** mit den Rechtecken, je genau eine richtige Zone.
- **Textüberlauf gemessen** (getBBox jedes `<text>` gegen seinen Kasten, alle acht Bilder): **0 Überläufe.** 120: „1) verschlüsselte Daten“ x 477–603 im 160-px-Kasten 460–620 – passt.
- **Kein neuer Befund aus dem Rendern**; das Ä an 972 betrifft die Erklärung, nicht das Bild.

## Nachscan poolweit (ausgewertet 01.12.2026, web.de, Opus – Rohausgabe `nachscan_out.txt` aus `nachscan.js`, Pool nach M07-Umsetzung)

Je Klasse alle Treffer gelesen; **außerhalb der schon gelisteten M06-Ä kein neuer Befund.**
- **1 Begriff fehlt im Kurs:** Marktort nur 940 · präventiv: 702 (bekannt); M01-007, M07-603/604 nennen das Wort nur in Erklärung/Kür, fragen es nicht ab · Incident Response: 960 (bekannt); 119/204/403/740/750, M07-113 nennen es nur als Maßnahme · VLAN 55 Treffer, außer 620–627 (bekannt) alle in M03/M04 mit Kurs 03/04 als Ziel, M06-054 nur als Distraktor · Strukturanalyse nur 030 · Passwort-Manager 119, 205, 301, M07-035 – werden mit der Kursergänzung aus 301 mitgedeckt · ECDHE 120, 304, 503, 628 – mit der Kursergänzung aus 304 mitgedeckt; M03-014/606/607 sind Fehlalarme (Regex `PFS` in „APFS“).
- **2 Art. 32 „empfiehlt MFA“:** nur 016, 302 (bekannt). **3 Art. 15/Kontaktdaten:** 0 Treffer.
- **5 Risikomatrix:** 950, 951, 019 (bekannt).
- **6 HTTPS-Inhalt:** 040, 073, 080 (bekannt); Kurs 06:641 ist der richtige Warnsatz.
- **8 Obergrenze/72 h:** 313, 945 (bekannt); M03-626, M04-037, M04-110, M05-014, M07-200/216/409, M08-030 meinen andere Obergrenzen – Fehlalarme.
- **9 Statistik:** 205 (bekannt); M07-605/606 sind Aufgabendaten (Gewinn +15 %, CO2 −50 %) – Fehlalarme.
- **10 eIDAS:** 112, 305 (bekannt). **12 Passwort-Hash:** 501 richtig; Kurs 06:82 und 06:537 (bekannt, Kursänderung).
- **13 veraltete Erklärung:** 771, 774 (bekannt); M02-771, M03-775, M03-904, M07-211, M07-771 – „Falsch ist …“ passt jeweils zur vorhandenen falschen Option (gelesen) – Fehlalarme.
- **7 Verweis-Untertitel:** 762 Verweise in 762 Fragen ohne wörtliche Kursüberschrift – **Bestand nach Nutzer-Entscheid 27./28.07. „Positionsverweise als Inhaltszitat“ (regeln/pool.md), kein Befund.** Falsche Abschnittsnummer poolweit nur **208** (bekannt, Ä).

## Entscheide (01.12.2026, web.de, Nutzer per AskUserQuestion – E089)

- **Alle 39 Ä** wie in den Zeilen beschrieben umsetzen. **Kurs 06:** Widersprüche korrigieren (6.4 IDS „Port 443“; Passwort-Hash
  Z. 82/537 → bcrypt/scrypt/Argon2), Datenschutz ergänzen (Art. 12 Abs. 3 – 006; Marktortprinzip – 940), Sicherheit ergänzen
  (Strukturanalyse – 030; ECDHE/Forward Secrecy – 304; präventiv/reaktiv – 702; Incident-Response-Phasen – 960; Passwort-Manager – 301).
- **Kurs 7.4** (offen aus Q5): Sparten (M07-312), Prokura (M07-710/712), § 54 Abs. 2 HGB (M07-714) ergänzen.
- **Umsetzung** in eigener Sitzung „m06-umsetzung“ (BUILD_LOG 338), **Release v2.14.5**.

## Stand Umsetzung (01.12.2026, web.de, Opus – E089, BUILD_LOG 338, v2.14.5)

- **Alle 39 Ä umgesetzt:** 36 Fragen per Rohtext-Ersatz je Frageblock (`_to_delete/helfer/m06_umsetzung/edits.py`: 82 Eingriffe in 7 Pool-Dateien,
  je Fundstelle genau einmal im Block, `json.loads`-Probe, Gegenprobe: jede andere Frage unverändert); 006, 030, 702 nur über den Kurs.
  `pool_query.js laengen M06` Tell 0, überlang 0.
- **Lesarten, bewusst:** 012 Integrität → „Hashwert und Änderungsprotokoll“ (Kurs-6.1-Tabelle) · 020 Pflichtgruppe 2 „Kontaktdaten“ → „Herkunft der Daten“ ·
  051 Element 1 = einziges Backup im selben Raum wie der Fileserver (Brand; „Serverraum“ ist Matrix-Motiv, `test_matrix` Wächter 3), Quadranten „Vermeiden oder übertragen“/„Vermindern“ wie Kurs 6.3 ·
  081 Option bleibt, Erklärungen sprechen von Verbindungen (Inhalt nur mit TLS-Inspection) · 119 Verfügbarkeit Normal, Vertraulichkeit Hoch,
  Gesamt Hoch (Kür „sehr hoch“ → „Maximumprinzip“) · 301/304/960 Verweis auf die neue Kursstelle · 305 „Ratzeburg Notarkammer“ → „der Händler“ ·
  501 Zeile 2 → „Passwortwechsel: nur bei Verdacht auf Kompromittierung“ · 620–622 Mehrfachverweis (VLAN Modul 03 Abschnitt 3.1, VPN Modul 04 Abschnitt 4.5) ·
  771 Frage „Backup- und Verfügbarkeitskonzept“, USV ergänzt die Datensicherung · 951 „zuletzt 2011“ → „seit über zehn Jahren nicht mehr“.
- **Kurs 06:** TOM-Wirkungszeitpunkt präventiv/reaktiv · Passwort-Speicherung bcrypt/scrypt/Argon2 mit Salt (6.1 und Hash-Tabelle 6.4) · Passwort-Manager ·
  Marktortprinzip Art. 3 · Auskunft binnen eines Monats (Art. 12 Abs. 3) · Incident Response in fünf Phasen · „(Strukturanalyse)“ in 6.2 Schritt 1 ·
  ECDHE/Forward Secrecy in 6.4 · IDS-Einleitung mit Hinweis auf TLS-Inspection. **Spickzettel** geprüft: keine der geänderten Aussagen steht dort
  (`grep` SHA-256/443/Auskunft: nur Hash-Definition Z. 141 und Betroffenenrechte Z. 146, beide richtig).
- **Kurs 7.4:** Sparten-/Divisionsorganisation (M07-312) · Prokura: Erteilung § 48 Abs. 1, nicht übertragbar § 52 Abs. 2, Eintragung § 53 deklaratorisch (M07-710/712) ·
  § 54 Abs. 2 HGB vier Grenzen der Handlungsvollmacht (M07-714).
- **Anker** `begriffe_belegt.json` (6): „Art. 33“ (spätestens aber/Obergrenze/max. 72), „Art. 32“ (stark empfohlen), „eIDAS“ (rechtsverbindlich nach/rechtlich bindend als),
  „Salt“ (SHA-256 +), „Eintrittswahrscheinlichkeit“ (Schutzbedarfs-Matrix), „CEO-Fraud“ (zielt auf Führungskräfte). Gegenprobe im Wegwerf-Klon am Ur-Zustand
  10 Treffer (M06-110, 945, 016, 302, 112, 305, 06#76, 950, 951, 311), nach der Korrektur 0. 313 liegt außerhalb des Fensters (von Hand korrigiert).
