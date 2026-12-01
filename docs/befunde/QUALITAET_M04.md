# QUALITAET_M04 – Qualitätsrunde Q7 (E083/E084/E087), 01.12.2026, web.de, Opus

**Nenner:** 285 Fragen mit `modul == "M04"` (`tools/pool_laden.js` `laden().fragen`, nach id sortiert): **257 `pruefungsteil: AP1`, 28 AP2**.
Für AP2-Fragen gilt `tools/wichtigkeit.py` Regel 3 (ap1 > 0 → AP1, sonst AP2): E1 = 0 bei AP2, E1 > 0 bei AP1 – ein Widerspruch ist ein Befund.
**Ausgabe:** `_to_delete/helfer/m04/dump.js` schreibt je 10 Fragen als JSON-Zeilen nach `b<index>.json` (`b000.json` … `b280.json`).
Bildfragen (svg): 015 016, 082 119, 148 485, 149 486, 163 562, 164 563, 192 591, 196 701, 281–284 996–999 (Index Frage-ID) – gesammelt am Ende rendern.
Kurs `04_IT-Loesungen_Software_Programmierung.md` (1651 Zeilen) ganz gelesen (Teil 1).
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-04.01 | AP1 | 646–655 | Bedarfsanalyse, Lasten-/Pflichtenheft, Installation/Einrichtung (BS, BIOS/UEFI, Partitionierung, Netzanbindung, IPv4/v6, Remote-Desktop, KI-Software) |
| T1-04.02 | AP1 | 657–665 | Geräteklassen, mobile/stationäre Arbeitsplätze, Barrierefreiheit (Hardware) |
| T1-04.03 | AP1 | 667–687 | Anwendungssoftware, Betriebssysteme (Filemanagement, Freigaben), IDE, Standard/Individual, Open Source, proprietär, Beurteilungskriterien, KI-Software |
| T1-04.04 | AP1 | 689–693 | UrhG-Grundlagen, Lizenzarten (EULA, OEM, GNU), Pay-per-Use |
| T1-04.05 | AP1 | 695–709 | Installation/Konfiguration HW/BS, Kommandozeile, Netzwerk (IP, DHCP, WLAN PSK/Enterprise, VPN), Konsolenbefehle (dir, ls, mkdir, ipconfig, ifconfig/ip, alias, iproute2, arp, del, cp, copy, chmod, ping, traceroute, nslookup) |
| T1-04.06 | AP1 | 711–727 | Compiler/Linker/Interpreter, prozedural/OOP, Variablen/Datentypen/-strukturen, Kontrollstrukturen, Prozeduren/Funktionen, Klassen/Attribute/Objekte/Methoden/Sichtbarkeit, Bibliotheken/Frameworks, Skriptsprachen, Debugging (formale/inhaltliche Fehler) |
| T1-04.07 | AP1 | 746–761 | Pseudocode, UML (Use Case, Klassen-, Aktivitätsdiagramm), Bildschirmmasken (Ergonomie, CI, Barrierefreiheit), Fehler in Quellcode finden, Schreibtischtest |
| T1-04.08 | AP1 | 764–765 | Relationale Datenbanken: einfache ER-Modelle |
| T2 Z. 1113–1175 | AP2 | 1113–1175 | FK 02 übergreifend: Debugging/Tests, Algorithmen/UML, Datenbanken (Normalformen, ER, Schlüssel, SQL) |
| T2 Z. 1360–1440 | AP2 | 1360–1440 | Betreiben von IT-Systemen: Schichtenmodelle, Netzkonzepte, VPN-Modelle, DNS, DHCP |
| T2 Z. 1680 | AP2 | 1676–1684 | Wiederkehrende Abläufe mit Skripten automatisieren (PowerShell, Bash, Python) |
| T2 Z. 2157–2250 | AP2 | 2157–2250 | Lizenzmanagement (Lizenzmodelle, -verwaltung, -server, -audit) |

**Skala:** Ebel 0–3 je Teil (E084). F1/F2 nicht mehr vergeben („–“); die Spalten bleiben für `tools/wichtigkeit.py`.

## Kurs 04 – Befunde beim Lesen (Teil 1, ganz gelesen)

- **K1 Z. 518:** „GNU GPL … Copyleft-Lizenz für Open Source (z. B. Linux, **Apache**)“ – der Apache HTTP Server steht unter der Apache License 2.0 (permissiv, kein Copyleft). Z. 413 „Open Source (z. B. Linux, Apache)“ ist richtig. → „Apache“ in Z. 518 streichen (Fehlerklasse „Fachbegriff verdreht“; poolweit nach `Apache` + GPL scannen).
- **K2 Z. 756–766 Praxisbeispiel 2:** `ipconfig` zeigt 169.254.x.x, danach antwortet `ping 192.168.1.1` – mit APIPA-Adresse und ohne Gateway ist 192.168.1.1 nicht erreichbar (anderes Netz); Diagnosezeile mischt DHCP- und DNS-Ursache. → Beispiel in sich stimmig machen (entweder APIPA → DHCP-Fehler, oder gültige IP + Router antwortet + `nslookup` scheitert → DNS).
- **K3 Z. 1210, 1433:** `<<extend>>`-Pfeil zeigt in den ASCII-Beispielen vom Basis- zum Erweiterungsfall; in UML zeigt er vom erweiternden Anwendungsfall zum Basisfall (include: Basis → inkludierter Fall). Hinweis, im Zusammenhang mit Use-Case-Fragen prüfen.
- **K4 Z. 1246–1247:** abstrakte Klasse „enthält mindestens eine abstrakte Methode“ – nicht zwingend (UML/Java: eine abstrakte Klasse darf ohne abstrakte Methode sein; umgekehrt: wer eine abstrakte Methode hat, muss abstrakt sein). Hinweis.
- **Hinweis Z. 1344–1357:** ISO 9241-110 in den Namen der Fassung 2006 (Fehlertoleranz, Individualisierbarkeit, Lernförderlichkeit); die Fassung 2020 heißt „Robustheit gegen Benutzungsfehler“, „Benutzerbindung“, „Erlernbarkeit“. Kein Ä (Prüfungsaufgaben nutzen die alten Namen), bei Ergonomie-Fragen mitlesen.

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – **noch nicht vorgelegt**.

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M04-001 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | wie Kurs 4.1 Tabelle, sauber |
| M04-002 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; /26 und 62 Hosts nachgerechnet (Kurs 4.1 Rechenbeispiel 1), sauber |
| M04-003 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; 135 ÷ 64 = 2 Rest 7 → .128/26 wie Kurs, sauber |
| M04-004 | 3 | 2 | – | – | Ä | T1-04.05 DHCP | Lücken richtig. Tippfehler erklaerungKurz „Merkmerksatz“ → „Merksatz“ |
| M04-005 | 3 | 2 | – | – | B | T1-04.05 DHCP | T1 50 %/T2 87,5 %, APIPA nach Ablauf ohne Antwort wie Kurs Z. 640–642, sauber |
| M04-006 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | Paare wie Kurs-Tabelle, Extras netstat/ls gut, sauber |
| M04-007 | 3 | 2 | – | – | B | T1-04.05 WLAN PSK/Enterprise | wie Kurs Z. 672–675, sauber |
| M04-008 | 3 | 1 | – | – | Ä | T1-04.04 Lizenzarten | Paare richtig (Extra = Shareware). **Fehlerklasse A (GPL ohne Weitergabe-Bedingung):** erklaerungLang „Änderungen müssen auch veröffentlicht werden“ – Kurs Z. 519: nur bei Weitergabe → „wer eine geänderte Fassung weitergibt, muss deren Quellcode offenlegen“ |
| M04-009 | 3 | 1 | – | – | Ä | T1-04.04 GPL | Musterlösung richtig (Weitergabe). **Fehlerklasse B:** erklaerungLang „GPL-Software (z. B. Linux, **Apache**)“ – Apache steht unter der Apache License (permissiv), Kurs K1 → „Apache“ streichen (z. B. „Linux, GIMP“) |
| M04-010 | 3 | 1 | – | – | B | T1-04.06 Compiler/Interpreter | wie Kurs 4.6 Tabelle, sauber |
| M04-011 | 3 | 1 | – | – | B | T1-04.06 Schleifen | sauber |
| M04-012 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 2/6/12 nachgerechnet, = Kurs-Beispiel, sauber |
| M04-013 | 3 | 1 | – | – | B | T1-04.07 UML / T1-04.08 ER | Extra Sequenzdiagramm gut, ER ≠ UML ausdrücklich, sauber |
| M04-014 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER/Kardinalitäten | AP2; wie Kurs 4.8 Praxisbeispiel 1, sauber |
| M04-015 | 3 | 1 | – | – | B | T1-04.05 Fehlersuche | Reihenfolge Kabel → IP → Gateway/DNS = Kurs „Strukturierte Fehlersuche“. Hinweis: erklaerungLang „Erreichbarkeit (OSI Layers 3–4): ping schickt ICMP“ – ICMP ist Schicht 3; ohne Ä |
| M04-016 | 0 | 3 | – | – | Ä | T2 Z. 1113–1175 ER/Kardinalitäten | AP2, Bild. **Fehlerklasse C (Erklärung beschreibt anderes Bild):** erklaerungLang „Ein 1:n zwischen Kunde und **Produkt** reicht nicht aus“ und „Das Diagramm zeigt 1:n zwischen Kunde und **Produkt**“ – Bild zeigt Kunde–Bestellung → „Kunde und Bestellung“. Noch rendern |
| M04-017 | 3 | 1 | – | – | Ä | T1-04.01 Pflichtenheft | Lösung richtig. **Fehlerklasse D (Stamm gegen Erklärung):** Stamm „mit **lokaler** Datenverwaltung“, erklaerungLang zitiert Lastenheft „zentrale Datenspeicherung“ und Fileserver → Stamm „zentraler Datenspeicherung“ |
| M04-018 | 3 | 1 | – | – | B | T1-04.06 Fehlerarten | sauber |
| M04-019 | 3 | 1 | – | – | Ä | T1-04.04 GPL | **Lösung falsch / Bestand widerspricht sich (Fehlerklasse A):** Fall = eigene Buchhaltung, eigenes Modul, **keine Weitergabe** – nach Kurs Z. 519 und der eigenen erklaerungLang („Erst die Weitergabe löst die Pflichten aus“) wäre Option 2 richtig. Dazu „ERP-Lösung basierend auf Linux (GPL)“ – ein ERP auf Linux steht nicht deshalb unter GPL → Fall „GPL-lizenzierte ERP-Lösung … angepasstes Modul an Partnerbetriebe verkaufen“ oder Lösung auf „keine Offenlegungspflicht, solange intern“; Distraktorerklärungen 1/3 anpassen |
| M04-020 | 3 | 1 | – | – | B | T1-04.06 Prozedur/Funktion | sauber |
| M04-021 | 3 | 1 | – | – | B | T1-04.04 Lizenzarten | GPL-Pflicht ausdrücklich „bei Weitergabe“ (Klasse A nicht betroffen), sauber |
| M04-022 | 3 | 1 | – | – | B | T1-04.04 UrhG | Urheberrecht nicht übertragbar (§ 29 UrhG), nur Nutzungsrechte – sauber |
| M04-023 | 3 | 1 | – | – | B | T1-04.07 UML | Extra ER/Tabellen gut, sauber |
| M04-024 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | sauber |
| M04-025 | 3 | 1 | – | – | B | T1-04.05 Fehlersuche | Eingrenzen zuerst = Kurs Z. 786 ff., sauber |
| M04-026 | 2 | 1 | – | – | B | Kurs 01 1.3 Support-Level | Verweis Modul 01 1.3 trägt (01 Z. 514), sauber |
| M04-027 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | sauber |
| M04-028 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | Muss/Kann/Abgrenzung, sauber |
| M04-029 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | sauber |
| M04-030 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | sauber |
| M04-031 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | nichtfunktional = Antwortzeit, sauber |
| M04-032 | 3 | 1 | – | – | B | T1-04.01 Pflichtenheft | sauber |
| M04-033 | 2 | 1 | – | – | B | T1-04.01 Pflichtenheft | freigegebenes Pflichtenheft verbindlich, Änderungsantrag – sauber |
| M04-034 | 3 | 2 | – | – | B | T1-04.05 WLAN PSK/Enterprise | sauber |
| M04-035 | 2 | 2 | – | – | B | T1-04.05 WLAN Enterprise | RADIUS AAA, sauber |
| M04-036 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; 77 → .64/27, Broadcast .95 nachgerechnet, sauber |
| M04-037 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .70 in .64–.127, .130 in .128–.191 nachgerechnet, sauber |
| M04-038 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | sauber |
| M04-039 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | sauber |
| M04-040 | 3 | 2 | – | – | B | T1-04.05 VPN | Site-to-Site + End-to-Site, sauber |
| M04-041 | 2 | 2 | – | – | B | T1-04.05 VPN | Zero-Trust steht im Verweisziel (Kurs Z. 682–686), sauber |
| M04-042 | 3 | 2 | – | – | B | T1-04.05 WLAN Enterprise | sauber |
| M04-043 | 3 | 2 | – | – | B | T1-04.05 VPN | sauber |
| M04-044 | 3 | 1 | – | – | B | T1-04.05 Fehlersuche/DHCP | APIPA + Link-LED aus → Schicht 1, sauber |
| M04-045 | 3 | 1 | – | – | B | T1-04.05 nslookup/DNS | sauber |
| M04-046 | 2 | 1 | – | – | B | T1-04.05 Fehlersuche | sporadischer Fehler = Kurs Z. 788, sauber |
| M04-047 | 3 | 1 | – | – | B | T1-04.05 Fehlersuche/DHCP | gemeinsame Komponente Switch, sauber |
| M04-048 | 2 | 1 | – | – | B | T1-04.05 Konsolenbefehle | netstat/tasklist stehen in Kurs-Tabelle Z. 726/730, sauber |
| M04-050 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 27 → 2/1/1/0 = 4 Münzen nachgerechnet. Hinweis: DIV/MOD steht in 4.6 (Z. 1023), Verweis 4.7 trägt für Schreibtischtest; ohne Ä |
| M04-051 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode | fehlerZeile 4 (0-basiert) = Zeile 5 Division durch LAENGE, sauber |
| M04-052 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (ping, nslookup, tracert) | Loopback → Gateway → DNS → tracert, sauber |
| M04-053 | 3 | 1 | – | – | B | T1-04.05 ipconfig/DHCP | APIPA → /all, /release, /renew, /flushdns, sauber |
| M04-054 | 3 | 1 | – | – | B | T1-04.06 Kontrollstrukturen | Maximum mit Randfall, Bausteine eindeutig, sauber |
| M04-055 | 3 | 1 | – | – | B | T1-04.04 Lizenzarten | OEM/Volumen/Einzel, sauber |
| M04-056 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; 5 Netze ⇒ /27 (30), 40 Hosts ⇒ /26 (4 Netze), /23 ⇒ 8 × /26 nachgerechnet, sauber |
| M04-057 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .96/28 = .96–.111, 14 Hosts nachgerechnet, sauber |
| M04-058 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; 4 Bit, /28, 240, 14, 7. Netz .96 nachgerechnet, sauber |
| M04-059 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .128/.95/.192/.62/30 nachgerechnet, sauber |
| M04-060 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; 28 × 1,2 = 33,6 → 34 ≤ 62 (/26), sauber |
| M04-061 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .37/28 → .32–.47, GW .33, DHCP .34–.46 nachgerechnet, sauber |
| M04-062 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | Musskriterien vor Preis, sauber |
| M04-063 | 3 | 1 | – | – | B | T1-04.01 Pflichtenheft | sauber |
| M04-064 | 3 | 1 | – | – | B | T1-04.01 Lastenheft/Abnahme | sauber |
| M04-065 | 3 | 1 | – | – | B | T1-04.01 Lastenheft | 60.000 × 0,85 = 51.000; B streichen → 46.000 nachgerechnet, sauber |
| M04-101 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; /27, 30 Hosts, sauber |
| M04-102 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; /25 = 126 Hosts, sauber |
| M04-103 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .64/26 → Broadcast .127, sauber |
| M04-104 | 3 | 2 | – | – | Ä | T1-04.01 IPv4/IPv6 | Lücken richtig (128, fe80). **Fehlerklasse E (IPv6 verdreht):** erklaerungLang „Link-Local-Adressen … werden automatisch vergeben, **wenn kein DHCPv6-Server vorhanden ist**“ – jede IPv6-Schnittstelle hat immer eine Link-Local-Adresse, auch mit DHCPv6 (Kurs Z. 217–218 „normal und gewollt“) → „werden auf jeder IPv6-Schnittstelle automatisch erzeugt, auch ohne DHCP“; dazu „128 Bit = **16 Oktette à 2 Hexziffern**, durch Doppelpunkte getrennt“ – Kurs Z. 205–206: acht Gruppen zu je vier Hexziffern (16 Bit) → so ersetzen |
| M04-105 | 3 | 2 | – | – | B | T1-04.01 IPv4 private Bereiche | RFC-1918-Bereiche und Größen nachgerechnet (2^24/2^20/2^16), APIPA nicht RFC 1918 – sauber |
| M04-106 | 3 | 1 | – | – | Ä | T1-04.07 Schreibtischtest | Musterlösung 7/4/1/1 nachgerechnet. **Bestand widerspricht sich (Kurz ↔ Lang):** erklaerungKurz „Iteration 3: 4-3=1 (nicht >2, Schleife endet)“ unterschlägt die Ausgabe 1, die Lang und Musterlösung führen → „Iteration 3: 4-3=1 (Ausgabe 1); danach ist 1 > 2 falsch, die Schleife endet“. Dazu Grammatik „Finale Wert“ → „Finaler Wert“ (frage, musterloesung, erklaerungKurz/Lang, kuer) |
| M04-107 | 3 | 1 | – | – | B | T1-04.06 Kontrollstrukturen | Bereiche → if-else-if, sauber |
| M04-108 | 3 | 1 | – | – | B | T1-04.06 Datentypen | Extra Liste gut, sauber |
| M04-109 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Vererbung = leere Dreiecksspitze, sauber |
| M04-110 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Multiplizitäten, sauber |
| M04-111 | 3 | 1 | – | – | Ä | T1-04.07 Use Case | Lösung richtig. **Fehlerklasse F (UML-Notation verdreht, vgl. K3):** erklaerungLang „include (**volles Dreieck** bzw. <<include>>)“ – include ist ein gestrichelter Pfeil mit «include», das leere Dreieck ist die Generalisierung → „gestrichelter Pfeil mit <<include>>“; „Geld abheben extend Kontoauszug drucken“ – Richtung: der erweiternde Fall zeigt auf den Basisfall → „Kontoauszug drucken erweitert (<<extend>>) Geld abheben“ |
| M04-112 | 3 | 2 | – | – | Ä | T1-04.05 VPN | **Bestand widerspricht sich:** Merke „Ein VPN verschlüsselt den Transportweg (Tunnel), **nicht die Inhalte selbst**“ gegen die eigene Zeile „Alle Daten laufen verschlüsselt durch den Tunnel“ → „Ein VPN verschlüsselt die Daten auf dem Weg durch das unsichere Netz; hinter dem VPN-Gateway laufen sie wieder unverschlüsselt“. Tippfehler musterloesung „Unternehmensnetze“ (2×) → „Unternehmensnetz“ |
| M04-113 | 3 | 1 | – | – | B | T1-04.03 IDE | Verweis 4.3 trägt (Praxisbeispiel 2 IDE, Z. 449), sauber |
| M04-114 | 3 | 1 | – | – | Ä | T1-04.03 Open Source/proprietär | **Unbelegte Zahl:** musterloesung „Millionenbudget für Lizenzen“ bei 150 Beschäftigten → „hohe Lizenz- und Beratungskosten“. **Verweisziel ohne Begriff:** verweis „… — Kastenholz Armaturenwerk GmbH Fallstudie“ – keine solche Fallstudie in Kurs 04 → „Modul 04, Abschnitt 4.3: Open Source vs. proprietäre Software“ |
| M04-115 | 3 | 1 | – | – | B | T1-04.03 Betriebssysteme | sauber |
| M04-116 | 3 | 1 | – | – | B | T1-04.01 BS-Installation/Partitionierung | Partitionieren → Formatieren → Installieren, sauber |
| M04-117 | 3 | 1 | – | – | Ä | T1-04.01 Lasten-/Pflichtenheft | Reihenfolge richtig, Pflichtenheft bindend = Kurs Z. 41. **Firmenname ohne Umlaut:** erklaerungKurz „Duevelsbeck“ gegen Stamm „Düvelsbeck“ (Umlaut-Entscheid 25.08.) → „Düvelsbeck“ |
| M04-118 | 2 | 3 | – | – | Ä | T1-04.05 IP-Adressen / T2 Z. 1360–1440 Subnetting | /26, 62 Hosts, .0/.64/.128/.192 mit Broadcast .63/.127/.191/.255 nachgerechnet. Subnetting steht im AP1-Katalog nur als „IP-Adressen“ (Z. 703) → E1 2. **Fehlerklasse H:** verweis „… Praxisszenario Wenninghoff Kunststoffspritzguss GmbH“ – nicht in Kurs 04 (grep 0) → „Modul 04, Abschnitt 4.1 – Subnetting“. Dazu Stamm „50-köpfigen Maschinenpark“ → „Maschinenpark mit 50 Maschinen“ |
| M04-119 | 3 | 1 | – | – | B | T1-04.07 Aktivitätsdiagramm | Bild: Start, Aktion, Raute ja/nein, Rücksprung, Ende; Erklärung passt zum svg-Text (Klasse C nicht betroffen). Noch rendern |
| M04-120 | 3 | 1 | – | – | Ä | T1-04.04 Lizenzarten/EULA, T1-04.03 Open Source | Lösung richtig (MPL 2.0/LGPLv3, Pflicht erst bei Weitergabe – Klasse A nicht betroffen). **Fehlerklasse H:** verweis „… — Sassenhagen Planungsbüro GmbH Migration“ (grep 0 in Kurs 04) → „Modul 04, Abschnitt 4.4: Lizenzmodelle und EULA“ |
| M04-121 | 3 | 1 | – | – | B | T1-04.05 IP-Adressen | Netz-/Hostanteil, CIDR, 10.0.0.0/8 ≈ 16,7 Mio., APIPA nicht RFC 1918 – sauber |
| M04-200 | 3 | 1 | – | – | B | T1-04.06 Sichtbarkeit | + - # ~ richtig, Extra static gut, sauber |
| M04-201 | 3 | 1 | – | – | Ä | T1-04.01 Pflichtenheft | Lösung = Kurs Z. 41. **Klasse D (Erklärung nennt Firma, die im Stamm fehlt):** erklaerungLang „Nordhorner-Geschäftsführung“, „Nordhorner unterschreibt“ – Stamm ohne Firma → „die Geschäftsführung des Kunden“. Anglizismus Option 2 „Kostenestimation“ → „Kostenschätzung“ (Länge mitprüfen) |
| M04-202 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | sauber |
| M04-203 | 3 | 1 | – | – | B | T1-04.05 ping/nslookup | ping 8.8.8.8 ok, Name nicht → DNS, nslookup = Kurs-Fehlersuche, sauber |
| M04-204 | 3 | 1 | – | – | Ä | T1-04.05 Konsolenbefehle | **Mehrdeutige Zuordnung:** „ping <IP oder Domain>“ → „Prüft lokale Netzwerk-Erreichbarkeit“ passt ebenso auf „ping <Gateway-IP>“ („Zugang zum LAN“) und „ping 8.8.8.8“ – der allgemeine ping umfasst die beiden speziellen → Paar 2 auf „ping 127.0.0.1“ → „Prüft den eigenen TCP/IP-Stack (Loopback)“. Hinweis erklaerungLang „durch die unteren OSI-Schichten 1–3“ – nslookup ist Anwendungsschicht → „von Schicht 1 bis zur Namensauflösung“ |
| M04-205 | 0 | 3 | – | – | B | T2 Z. 1113–1175 Schlüssel | AP2; eindeutig + NOT NULL, sauber |
| M04-206 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER/Kardinalitäten | AP2; 1:n, FK in Gerät, sauber |
| M04-207 | 3 | 1 | – | – | B | T1-04.05 DHCP | IP/Maske/Gateway/DNS, DORA, sauber |
| M04-208 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Aggregation leere Raute am Ganzen, Distraktoren (Komposition, Vererbung, Realisierung) richtig erklärt, sauber |
| M04-209 | 3 | 1 | – | – | Ä | T1-04.07 Klassendiagramm | Lösung richtig. **Neue Fehlerklasse I (abstrakte Klasse ⇒ abstrakte Methode, vgl. Kurs K4):** erklaerungKurz „enthält mindestens eine abstrakte Methode“, erklaerungLang „Weil dieser Rumpf fehlt, lässt sich kein Objekt erzeugen“ – {abstract} verbietet die Instanziierung auch ohne abstrakte Methode → „kann abstrakte Methoden (Kopf ohne Rumpf) enthalten“; Begründung „weil sie als {abstract} gekennzeichnet ist“ |
| M04-210 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Syntax = Katalog-Anhang Z. 3821/3823 wörtlich, sauber |
| M04-211 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Realisierung gestrichelt + leere Spitze, sauber |
| M04-212 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | sauber |
| M04-213 | 3 | 1 | – | – | B | T1-04.06 Skriptsprachen | Extra SQL gut, sauber |
| M04-214 | 3 | 1 | – | – | B | T1-04.06 Compiler/Interpreter | Prüfungsniveau (Python-Bytecode bewusst weggelassen), sauber |
| M04-215 | 3 | 2 | – | – | Ä | T1-04.06 Skriptsprachen | Lösung richtig (Katalog T2 Z. 1680 PowerShell auch AP2). Grammatik erklaerungKurz „der Windows-Gegenstück“ → „das Windows-Gegenstück“ |
| M04-216 | 3 | 1 | – | – | B | T1-04.06 Skriptsprachen | sauber |
| M04-217 | 3 | 1 | – | – | B | T1-04.06 Compiler/Linker/Interpreter | = Kurs Z. 854 ff., Extra Versionsverwaltung gut, sauber |
| M04-218 | 3 | 1 | – | – | B | T1-04.06 Compiler/Linker | sauber |
| M04-219 | 3 | 1 | – | – | B | T1-04.06 Bibliotheken/Frameworks | = Kurs Z. 972–975, sauber |
| M04-220 | 3 | 1 | – | – | B | T1-04.06 Bibliotheken/Frameworks | sauber |
| M04-221 | 3 | 1 | – | – | B | T1-04.07 Bildschirmmasken | Ergonomie/CI/Barrierefreiheit = Katalog, sauber |
| M04-222 | 3 | 1 | – | – | B | T1-04.06 prozedural/OOP | sauber |
| M04-223 | 3 | 1 | – | – | Ä | T1-04.06 prozedural/OOP | Lösung 0/1/2 richtig. **Veraltete Erklärung zu ersetzter Option:** erklaerungLang „Nicht zutreffend: … und der Wegfall von Variablen und Kontrollstrukturen“ – Option 6 lautet „Daten bevorzugt in globalen Variablen“ → „… und Daten in globalen Variablen statt gekapselt in Objekten“ |
| M04-224 | 3 | 1 | – | – | B | T1-04.01 Remote-Desktop | VPN vor RDP = Kurs Z. 102–103, sauber |
| M04-225 | 3 | 1 | – | – | B | T1-04.01 Remote-Desktop | Aktivieren/Gruppe/NLA = Kurs Z. 90–100, sauber |
| M04-226 | 3 | 1 | – | – | B | T1-04.01 Remote-Desktop | 3389/SSH/22, sauber |
| M04-227 | 3 | 1 | – | – | B | T1-04.03 KI-Software | AVV bei Patientendaten, sauber |
| M04-228 | 3 | 1 | – | – | B | T1-04.03 KI-Software | sauber |
| M04-229 | 3 | 1 | – | – | B | T1-04.03 KI-Software | sauber |
| M04-230 | 3 | 1 | – | – | B | T1-04.05 alias | = Kurs Z. 717/740, sauber |
| M04-231 | 3 | 1 | – | – | B | T1-04.05 alias | alias/alias/unalias = Kurs Z. 740, sauber |
| M04-232 | 3 | 1 | – | – | B | T1-04.05 alias | doskey, ~/.bashrc = Kurs Z. 742, sauber |
| M04-300 | 3 | 2 | – | – | B | T1-04.05 DHCP | DORA, Offer ≠ Zuweisung, sauber |
| M04-301 | 3 | 1 | – | – | Ä | T1-04.01 Pflichtenheft | Lösung = Kurs Z. 41. **Fehlerklasse H (Verweistext widerspricht Lösung):** verweis „… Lastenheft und Pflichtenheft als Vertragsbestandteile“ – Lastenheft ist es nach eigener Erklärung nicht → „Modul 04, Abschnitt 4.1: Lastenheft und Pflichtenheft“ |
| M04-302 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | sauber |
| M04-303 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | sauber |
| M04-304 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | sauber |
| M04-305 | 3 | 1 | – | – | Ä | T1-04.01 Pflichtenheft | Lösung richtig. **Neue Fehlerklasse J (Rechtsaussage falsch):** distraktorErklaerung 4 „Mündliche Vereinbarungen sind … nicht rechtsverbindlich“ – mündliche Verträge sind grundsätzlich wirksam (Formfreiheit, § 125 BGB nur bei Formvorschrift) → „Mündliche Absprachen sind schwer nachzuweisen; Abweichungen gehören schriftlich ins Pflichtenheft“ |
| M04-306 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER/Kardinalitäten | AP2; sauber |
| M04-307 | 0 | 3 | – | – | B | T2 Z. 1113–1175 Schlüssel | AP2; sauber |
| M04-308 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER m:n | AP2; Längenausnahme (Nutzer-Entscheid), Zwischentabelle, sauber |
| M04-309 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER m:n | AP2; sauber |
| M04-310 | 3 | 1 | – | – | Ä | T1-04.04 GPL | **Fehlerklasse A:** Option 1 „abgeleitete Werke müssen ebenfalls unter GPL veröffentlicht werden“ und erklaerungLang „Jedes Programm, das GPL-Code nutzt, muss ebenfalls unter GPL veröffentlicht werden“ – ohne Weitergabe-Bedingung (Kurs Z. 519; erklaerungKurz sagt es richtig) → „wer abgeleitete Werke weitergibt, muss sie ebenfalls unter die GPL stellen“ (Länge mitprüfen) |
| M04-311 | 3 | 1 | – | – | B | T1-04.04 Lizenzarten | GPL mit Weitergabe-Bedingung, MIT/Freeware/OSS richtig, sauber |
| M04-312 | 3 | 1 | – | – | Ä | T1-04.04 GPL/Open Source | **Fehlerklasse A in der richtigen Option:** Option 1 „GPL-Software muss bei Änderungen offengelegt werden“, distraktorErklaerung 2 „… Und nur wenn geändert“, Merke „solange sie nicht modifizieren“ – Pflicht erst bei Weitergabe (eigene erklaerungKurz/Lang richtig, Kurs Z. 519) → „… wer GPL-Software geändert weitergibt, muss den Quellcode offenlegen“; Merke „solange sie nicht geändert weitergeben“. Hinweis: distraktorErklaerung 3 (Red Hat, SUSE) antwortet nicht auf die Option „ab zehn Systemen bezahlen“ → „Linux ist lizenzkostenfrei, unabhängig von der Zahl der Systeme; kostenpflichtig ist nur optionaler Support“ |
| M04-313 | 3 | 2 | – | – | B | T1-04.05 WLAN PSK/Enterprise | sauber |
| M04-314 | 3 | 2 | – | – | Ä | T1-04.05 VPN | Lücken richtig. **Klasse D (Erklärung nennt Firma, die im Stamm fehlt):** erklaerungLang „Trostberg Berlin zu Trostberg Hamburg“ → „Standort Berlin zu Standort Hamburg“ |
| M04-315 | 2 | 2 | – | – | B | T1-04.05 VPN / T2 Z. 1360–1440 VPN | IKE/DH, AES, SHA richtig; Detailtiefe eher AP2 → E1 2, sauber |
| M04-316 | 2 | 2 | – | – | Ä | T1-04.05 VPN | Zero Trust im Kurs Z. 682–686. **Klasse D:** erklaerungLang „Für Ravenhorst bei Remote-Arbeit“ – Stamm ohne Firma → „Bei Remote-Arbeit“. **Unbelegte Herstelleraussage:** musterloesung „Zero-Trust ist Standard bei Microsoft Entra ID und Okta“ → Satz streichen |
| M04-317 | 3 | 1 | – | – | B | T1-04.05 DHCP | Längenausnahme und bekannter Fehlalarm (regeln/pool.md); NTP Option 42 richtig, sauber |
| M04-318 | 3 | 2 | – | – | B | T1-04.05 DHCP/APIPA | T1 50 %, 169.254.0.0/16, sauber |
| M04-319 | 2 | 2 | – | – | Ä | T1-04.05 DHCP | Poolaufteilung richtig. **Zahl falsch:** erklaerungLang „.1–.127 (rund 120 Adressen)“, „.128–.254 (rund 120 Adressen)“ – es sind 127 → „127 Adressen“ (oder Gateway .1 ausnehmen: „.2–.127“). Tippfehler distraktorErklaerung 4 „Adresskonfikten“ → „Adresskonflikten“ |
| M04-320 | 3 | 1 | – | – | B | T1-04.05 ipconfig/ifconfig | sauber |
| M04-321 | 3 | 1 | – | – | B | T1-04.05 ping/tracert/nslookup | sauber |
| M04-322 | 3 | 1 | – | – | Ä | T1-04.05 Konsolenbefehle/Fehlersuche | Reihenfolge ipconfig → ping → tracert → nslookup = Kurs 4.5. **Distraktorfreie Fehlaussage in der Musterlösung:** „(5) Falls Firewall verdächtig: ping mit speziellen Parametern (z. B. ping -i TTL)“ – `-i` setzt unter Windows die TTL, unter Linux das Intervall, beides ist kein Firewall-Test → Punkt (5) auf „arp -a (MAC-Zuordnung prüfen), Firewall-Regeln am Server prüfen“; „Hardware-IP/Mask“ → „IP-Adresse und Subnetzmaske“. Hinweis erklaerungLang „antwortet Hop 5 nicht, liegt das Problem dort“ – viele Router beantworten tracert nicht; → „bricht die Kette ab Hop 5 ab, liegt das Problem dort oder dahinter“ |
| M04-401 | 3 | 1 | – | – | B | T1-04.05 IP-Adressen | RFC-1918-Bereiche und Größen (2^24/2^20/2^16) nachgerechnet, Loopback/APIPA richtig ausgegrenzt, sauber |
| M04-402 | 3 | 2 | – | – | Ä | T1-04.05 DHCP | Lösung 0/1/2/4 richtig. Grammatik erklaerungLang „oder die Leasing verlängern“ → „oder die Lease verlängern“ |
| M04-437 | 3 | 2 | – | – | B | T1-04.05 DHCP | DORA = Kurs, sauber (Lang nennt Discover „Broadcast-Request“ – unscharf, ohne Ä) |
| M04-438 | 3 | 1 | – | – | Ä | T1-04.05 Konsolenbefehle/Fehlersuche | Reihenfolge richtig. **Ungenaue Adressangabe:** erklaerungLang „nicht 169.x.x.x – das ist der APIPA-Fallback“ – 169.x umfasst öffentliche Adressen, APIPA ist nur 169.254.0.0/16 (Kurs) → „nicht 169.254.x.x“ |
| M04-439 | 3 | 1 | – | – | B | T1-04.01 BS-Installation/Partitionierung | Partitionieren → Formatieren → Installieren → Treiber → Updates = M04-116, sauber |
| M04-461 | 3 | 1 | – | – | Ä | T1-04.01 Lasten-/Pflichtenheft | Lücken 1/2 richtig. **Mehrdeutige Lücke:** Lücke 3 „konkretisiert die ___ Umsetzung“ – Distraktor „geplante“ passt sachlich ebenso (das Pflichtenheft beschreibt die geplante Umsetzung; verbindlich wird es erst mit der Freigabe, Kurs Z. 41) → Distraktor „geplante“ ersetzen, z. B. „unverbindliche“ |
| M04-462 | 3 | 1 | – | – | Ä | T1-04.05 IP-Adressen | Lösung richtig (Kurs-Tabelle Z. 117–121: A 1–126, C 192–223, 127 Loopback). **Ungenaue Netzangabe:** erklaerungKurz „Klasse C: 192–223 (192.168.0.0/16)“ – ein /16 ist kein Klasse-C-Netz (Kurs: Standardmaske /24) → „(z. B. 192.168.1.0/24)“ |
| M04-485 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Bild: Linie Auto → Fahrzeug mit leerer Dreiecksspitze am Fahrzeug (marker-end), Erklärung passt zum svg (Klasse C nicht betroffen). Noch rendern |
| M04-486 | 0 | 3 | – | – | Ä | T2 Z. 1113–1175 ER/Kardinalitäten | AP2, Bild: 1 bei Kunde, n bei Bestellung → 1:N richtig. **Neue Fehlerklasse K (Fremdschlüssel verdreht):** erklaerungLang „Fremdschlüssel in der N-Tabelle – hier BestellID mit foreign key zu KundenID“ – der Fremdschlüssel ist KundenID in Bestellung (BestellID ist deren Primärschlüssel) → „hier KundenID in der Tabelle Bestellung“. Grammatik erklaerungKurz „zu genau einem Kunde“ → „Kunden“. Noch rendern |
| M04-501 | 3 | 1 | – | – | Ä | T1-04.07 Fehler in Quellcode | fehlerZeile 0 richtig. **Bestand widerspricht sich (Kurz ↔ Lang, Klasse G):** erklaerungKurz sagt ausdrücklich, im Pseudocode WENN/DANN sei „=“ der Vergleich – erklaerungLang erklärt dagegen „Die Zeile 'WENN zaehler = 5 DANN' weist … zu“, „Korrekt ist 'WENN zaehler == 5 DANN'“ (veraltete Erklärung zur früheren Pseudocode-Fassung) → Lang auf die C-Zeilen „if (zaehler = 5)“ / „if (zaehler == 5)“; „(== bzw. eq)“ → „(==)“. Verweistext „Fehler im Pseudocode finden“ → „Fehler in Quellcode finden“ |
| M04-502 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode | Off-by-one, sauber |
| M04-503 | 3 | 1 | – | – | Ä | T1-04.07 Fehler in Quellcode | fehlerZeile 3 richtig. **Bestand widerspricht sich (Klasse G):** erklaerungLang „Die Variable wird nie verändert“ – die eigenen Punkte darunter zeigen ergebnis = 5 → „Die Variable bleibt ab dem ersten Durchlauf immer 5 und erreicht die 10 nie“ |
| M04-504 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | ping -c (Linux) / -n (Windows), sauber |
| M04-505 | 3 | 1 | – | – | B | T1-04.05 chmod | 644/755 richtig erklärt, sauber |
| M04-506 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; /27 = .224, .128 = /25 nachgerechnet, sauber |
| M04-507 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode | Ausgabe vor Initialisierung, sauber |
| M04-512 | 3 | 1 | – | – | B | T1-04.06 Datenstrukturen | Index ab 0, sauber |
| M04-513 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | ifconfig nicht unter Windows, ipconfig -all gilt auch, sauber |
| M04-514 | 3 | 1 | – | – | B | T1-04.05 DHCP | Broadcast als Gateway, sauber |
| M04-515 | 0 | 3 | – | – | B | T2 Z. 1360–1440 Subnetting | AP2; .0 ist Netzadresse, erste Host .1, letzte .126 nachgerechnet, sauber |
| M04-516 | 2 | 2 | – | – | Ä | T1-04.05 nslookup / T2 Z. 1360–1440 DNS | fehlerZeile 3 richtig, erklaerungKurz = Kurs Z. 781–783. **Fehlaussage in der Erklärung:** erklaerungLang „Ein CNAME darf … zeigen – nur nicht auf sich selbst und nicht auf einen Namen, der schon einen A-Record hat“ – das Ziel eines CNAME hat gerade einen A-Record (Kurs Z. 777 `shop IN CNAME www…`); verboten ist, dass der Aliasname selbst weitere Einträge trägt → „… nur darf der Aliasname selbst keinen weiteren Eintrag (z. B. A-Record) haben“. Zonendatei-Syntax steht im AP1-Katalog nicht (nur nslookup) → E1 2 |
| M04-538 | 0 | 3 | – | – | Ä | T2 Z. 1360–1440 Subnetting | AP2; Hauptfrage und Varianten (/27 30, /26 62, /28 14, Netzadressen) nachgerechnet. Grammatik erklaerungKurz (Hauptfrage und beide Varianten) und Varianten-erklaerungLang „Die neue Präfix ist“ / „Neue Präfix“ → „Das neue Präfix ist“ / „Neues Präfix“ |
| M04-562 | 0 | 3 | – | – | B | T2 Z. 1113–1175 ER | AP2, Bild: Rechteck/Oval/Raute = Entität/Attribut/Beziehung (Chen), Extra Primärschlüssel, sauber. Noch rendern |
| M04-563 | 3 | 1 | – | – | B | T1-04.07 Klassendiagramm | Bild: drei Bereiche Name/Attribute/Methoden, Extra Objekt, sauber. Noch rendern |
| M04-564 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | Relay/ip helper-address, giaddr, UDP 67/68 = Kurs Z. 622 ff., sauber. Relay ist Betriebsthema → E1 2 |
| M04-565 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | T1 4 h/T2 7 h, 11:30 → 19:30 nachgerechnet, Split-Scope/Failover richtig, sauber. E1 2 (Ausfallsicherheit eher AP2) |
| M04-566 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | Rogue-DHCP, DHCP-Snooping trusted/untrusted richtig, sauber |
| M04-567 | 3 | 2 | – | – | B | T1-04.05 ipconfig/DHCP | APIPA, /release, /renew, Ursachen außerhalb des Clients, sauber |
| M04-568 | 3 | 2 | – | – | B | T1-04.05 DHCP | .100–.199 = 100 Adressen nachgerechnet, Ausschluss/Reservierung/Optionen 003/006/015 richtig, sauber |
| M04-569 | 3 | 2 | – | – | B | T1-04.05 DHCP | UDP 67/68, DHCPv6 546/547, sauber |
| M04-570 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | Broadcast endet an Layer-3-Grenze, Distraktoren richtig erklärt, sauber |
| M04-571 | 3 | 2 | – | – | B | T1-04.05 DHCP | 003/006/015/051, 8 × 3600 = 28800 nachgerechnet, sauber |
| M04-572 | 3 | 2 | – | – | B | T1-04.05 DHCP | T1 11:00, T2 14:00, Ablauf 15:00 nachgerechnet, sauber |
| M04-573 | 2 | 3 | – | – | B | T1-04.05 DHCP | Aussagen nachgerechnet (11:00 → gültig bis 19:00, Ausfall bis 17:00; 11:30 → T1 15:30), sauber |
| M04-574 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | 80/20 = .100–.179 / .180–.199 nachgerechnet, sauber |
| M04-575 | 2 | 3 | – | – | B | T2 Z. 1360–1440 DHCP | Split-Scope/Failover/Hot-Standby, Extra richtig falsch, sauber |
| M04-576 | 3 | 2 | – | – | B | T1-04.05 DHCP | Reservierung per MAC, sauber |
| M04-577 | 3 | 2 | – | – | B | T1-04.05 DHCP | Gateway außerhalb des eigenen Netzes, sauber |
| M04-578 | 2 | 3 | – | – | B | T1-04.05 ipconfig/DHCP | Rogue-DHCP an Server-Eintrag erkannt, Distraktoren richtig, sauber |
| M04-579 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | trusted = Uplink, Bindungstabelle = Kurs Z. 653, sauber |
| M04-580 | 3 | 2 | – | – | B | T1-04.05 DHCP | Ack → T1 → T2 → Ende → Discover → APIPA, sauber |
| M04-581 | 3 | 2 | – | – | B | T1-04.05 DHCP | statisch/Reservierung/dynamisch, Extra APIPA, sauber |
| M04-582 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | Broadcast/Relay-Agent/Unicast/giaddr .40.1, sauber |
| M04-583 | 3 | 2 | – | – | B | T1-04.05 ipconfig/DHCP | /renew ohne Antwort → Weg zum Server, Distraktoren richtig, sauber |
| M04-584 | 3 | 2 | – | – | B | T1-04.05 DHCP | lange Lease: Puffer vs. Trägheit, sauber |
| M04-585 | 3 | 2 | – | – | B | T1-04.05 DHCP | Schicht 7 über UDP, sauber |
| M04-586 | 0 | 3 | – | – | B | T2 Z. 1360–1440 DHCP/IPv6 | AP2; SLAAC = Kurs Z. 662–663 „Überblick, AP2“, sauber |
| M04-587 | 0 | 3 | – | – | B | T2 Z. 1360–1440 DHCP/IPv6 | AP2; 546/547, ff02::1:2, SLAAC richtig, sauber |
| M04-588 | 3 | 2 | – | – | B | T1-04.05 DHCP | statisch für Dienste, sauber |
| M04-589 | 3 | 2 | – | – | B | T1-04.05 ipconfig/DHCP | 08:00–16:00 → T1 12:00, T2 15:00 nachgerechnet, sauber |
| M04-590 | 3 | 1 | – | – | B | T1-04.05 ipconfig | /release, /renew, /all, sauber |
| M04-591 | 2 | 3 | – | – | B | T1-04.05 DHCP / T2 Z. 1360–1440 DHCP | Bild: Gateways .10.1/.30.1/.40.1 auf (A) Core-Switch, Erklärung passt zum svg-Text, sauber. Noch rendern |
| M04-592 | 2 | 3 | – | – | B | T1-04.05 DHCP | APIPA im ganzen VLAN → Relay fehlt, sauber |
| M04-593 | 2 | 3 | – | – | B | T2 Z. 1360–1440 DHCP | Ausfall trifft neue Geräte, Failover-Lastenausgleich, sauber |
| M04-594 | 2 | 3 | – | – | B | T1-04.05 DHCP | Rogue-DHCP, Snooping, sauber |
| M04-701 | 3 | 1 | – | – | B | T1-04.07 Pseudocode/PAP | Bild: Oval/Parallelogramm/Rechteck/Raute nach DIN 66001, Extras richtig falsch, sauber. Noch rendern |
| M04-702 | 3 | 1 | – | – | B | T1-04.01 BS-Installation/UEFI | Boot → Partition → BS → Treiber/Updates → Anwendungen → Test, sauber |
| M04-703 | 3 | 1 | – | – | Ä | T1-04.04 Lizenzarten/UrhG | Lösung 0/2/4/5 richtig, § 29 UrhG richtig. **Fehlerklasse A in der richtigen Option:** Option 4 „Copyleft-Lizenzen wie die GPL verlangen, dass abgeleitete Werke unter derselben Lizenz veröffentlicht werden“ und erklaerungLang „verpflichten dazu, abgeleitete Werke … zu veröffentlichen“ – Pflicht nur bei Weitergabe (Kurs Z. 519) → „… dass abgeleitete Werke bei Weitergabe unter derselben Lizenz stehen“ (Länge mitprüfen) |
| M04-731 | 3 | 1 | – | – | B | T1-04.07 Bildschirmmasken | Aufgabenangemessenheit, sieben Grundsätze in den Namen der Fassung 2006 (siehe Kurs-Hinweis Z. 1344–1357, kein Ä), sauber |
| M04-732 | 3 | 1 | – | – | B | T1-04.07 Bildschirmmasken ISO 9241-110 | kryptischer Fehlercode = Selbstbeschreibungsfähigkeit, Fehlertoleranz als Nachbar benannt, sauber |
| M04-733 | 3 | 1 | – | – | B | T1-04.07 Barrierefreiheit | Kontrast 4,5:1 (WCAG AA) richtig, sauber |
| M04-734 | 3 | 1 | – | – | B | T1-04.07 ISO 9241-110 | Paare eindeutig, Namen Fassung 2006 (Kurs-Hinweis), sauber |
| M04-735 | 3 | 1 | – | – | Ä | T1-04.07 Bildschirmmasken/CI | **Klasse M04-735 (Aufgabe ↔ Bewertungsschlüssel) besteht weiter:** Aufgabe verlangt vier Mängel, pflicht deckt nur Mangel 1 (Selbstbeschreibung) und 2 (Barrierefreiheit/Kennzeichnung) – Mangel 3 (Fehlertoleranz, Sicherheitsabfrage) und 4 (Corporate Design, Styleguide) prüft weder pflicht noch kuer → je eine pflicht-Gruppe ergänzen (Trennschärfe-Wächter mitfahren) |
| M04-750 | 2 | 2 | – | – | B | T1-04.05 Konsolenbefehle (ping, traceroute) | Transfer Diagnosestrategie, netstat/Ereignisanzeige über Katalog hinaus → E1 2; Schlüssel trägt Musterlösung, sauber |
| M04-751 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode finden | Off-by-One, 11 Durchläufe nachgerechnet, sauber |
| M04-752 | 3 | 1 | – | – | B | T1-04.07 UML Klassendiagramm | Komposition 1 -- 1..* richtig, Distraktorerklärungen tragen, sauber |
| M04-901 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 1/3/6/10 nachgerechnet, sauber |
| M04-902 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 7/4/1 nachgerechnet, sauber |
| M04-903 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 2/4/6 nachgerechnet, sauber |
| M04-904 | 3 | 1 | – | – | B | T1-04.05 IP-Adressen | sauber |
| M04-905 | 3 | 1 | – | – | Ä | T1-04.05 IP-Adressen | **Neue Klasse L (Dokumentationsadresse als öffentlich):** Distraktor 203.0.113.7 ist TEST-NET-3 (RFC 5737) – nicht vergeben und im Internet ebenfalls nicht geroutet, erfüllt also den Stamm „im Internet nicht geroutet“ mit; distraktorErklaerung „öffentlich vergeben“ falsch → Stamm „private Adresse nach RFC 1918“ oder Distraktor tauschen, Erklärung „reserviert, nicht vergeben, aber nicht privat“ |
| M04-907 | 3 | 1 | – | – | B | T1-04.01 Pflichtenheft | Änderungsantrag, 5 × 2 × 80 = 800 EUR nachgerechnet, sauber |
| M04-911 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | ipconfig → ping IP → nslookup wie Kurs Fehlersuche, sauber |
| M04-912 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | tracert, arp -a, ipconfig /renew, sauber |
| M04-913 | 2 | 1 | – | – | B | T1-04.05 Konsolenbefehle | route print/netstat/flushdns über Katalogliste hinaus → E1 2, sauber |
| M04-914 | 3 | 1 | – | – | B | T1-04.05 iproute2, ping | sauber |
| M04-915 | 3 | 1 | – | – | B | T1-04.05 chmod | 755 = rwxr-xr-x nachgerechnet, sauber |
| M04-916 | 2 | 1 | – | – | B | T1-04.05 Kommandozeile | whoami/ps/kill nicht in Katalogliste → E1 2; SIGTERM/SIGKILL richtig, sauber |
| M04-917 | 2 | 1 | – | – | B | T1-04.05 Kommandozeile | getmac/tasklist/systeminfo nicht in Katalogliste → E1 2, sauber |
| M04-920 | 3 | 1 | – | – | B | T1-04.05 DHCP | T1/T2, Port 53 UDP/TCP richtig, sauber |
| M04-921 | 3 | 1 | – | – | B | T1-04.03 Open Source/proprietär, T1-04.04 GPL | Apache License 2.0 richtig als permissiv (Gegenbeispiel zu Klasse B), GPL-Pflicht mit Weitergabe, sauber |
| M04-922 | 3 | 1 | – | – | Ä | T1-04.06 Kontrollstrukturen | **Neue Klasse M (akzeptiert nimmt Nicht-Antwort):** freitext-akzeptiert Lücke 2 „Zählschleife“ ist kein Schlüsselwort (Stamm fragt nach dem Schlüsselwort for), Lücke 3 „Bedingung“ ergibt „Eine Bedingung steuert … abhängig von einer Bedingung“ → beide Einträge streichen |
| M04-923 | 3 | 1 | – | – | B | T1-04.06 Debugging | reproduzieren → Validierung, sauber |
| M04-924 | 3 | 1 | – | – | Ä | T1-04.05 Fehlersuche/APIPA | **Firmenname ohne Umlaut** im Stamm „Gemuendener“ → „Gemündener“ (pool_m_szenario2.json:46; ohne GmbH, darum evtl. nicht von pool_query firmen erfasst). **Veraltete Erklärung zu ersetzter Option:** erklaerungLang „format C: und ein bloßer Neustart sind keine Diagnosemittel“ – keine Option nennt das (Optionen ipconfig/netstat/tracert) → Satz streichen oder auf netstat/tracert umstellen |
| M04-925 | 3 | 1 | – | – | B | T1-04.05 IPv6 | 128 Bit, 8 × 4 Hex, sauber |
| M04-926 | 3 | 1 | – | – | B | T1-04.05 IPv6 | /64, fe80::/10, ::-Regel, kein Broadcast – Klasse E nicht betroffen, sauber |
| M04-927 | 3 | 1 | – | – | B | T1-04.05 IPv6 | „höchstens einmal“ begründet, sauber |
| M04-928 | 3 | 1 | – | – | B | T1-04.01 Lasten-/Pflichtenheft | Abweichung dokumentieren → Änderung, Distraktor 0 länger als Lösung, sauber |
| M04-931 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | sauber |
| M04-932 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | sauber |
| M04-933 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | sauber |
| M04-934 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | sauber |
| M04-935 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | sauber |
| M04-936 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | fußgesteuert WIEDERHOLE … BIS, sauber |
| M04-937 | 3 | 1 | – | – | B | T1-04.06 Prozeduren/Funktionen | Funktion vs. Prozedur wie Kurs 4.6, sauber |
| M04-940 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 1/3/6/10/15 nachgerechnet, sauber |
| M04-941 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 1/2/6/24/120 nachgerechnet. Hinweis: verweis „Schleifen und Rekursion“ – Rekursion kommt nicht vor; ohne Ä |
| M04-942 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | sauber |
| M04-943 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 1…16 → 32, Abbruch nachgerechnet, sauber |
| M04-944 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Minimum 3/3/2/2 nachgerechnet (Index ab 1), sauber |
| M04-945 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Maximum 8/8/10/10 nachgerechnet (Index ab 1), sauber |
| M04-946 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | gerade Zahlen 0/1/1/2/2/3 nachgerechnet (Index ab 1), sauber |
| M04-947 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | DIV/MOD 3/7/1 nachgerechnet (Index ab 1), sauber |
| M04-948 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Euklid 6/18, 6/12, 6/6 nachgerechnet (Index ab 1), sauber |
| M04-949 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 2^6 = 64 nachgerechnet (Index ab 1), sauber |
| M04-950 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Fibonacci 0,1,1,2,3,5 und a/b je Zeile nachgerechnet (Index ab 1), sauber |
| M04-951 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Quersumme 6/11/15 nachgerechnet (Index ab 1), sauber |
| M04-952 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Mittelwert 10/15/20/25 nachgerechnet (Index ab 1), sauber |
| M04-953 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Tausch 2,5,8,1 → 2,5,1,8 nachgerechnet (Index ab 1), sauber |
| M04-954 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | Länge 5 nachgerechnet, sauber |
| M04-955 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | MOD 2/MOD 4 je Zeile nachgerechnet, sauber |
| M04-956 | 3 | 1 | – | – | B | T1-04.07 Schreibtischtest | 1/5/14/30 nachgerechnet, sauber |
| M04-960 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | Fakultät FÜR/Multiplikation, sauber |
| M04-961 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | kopfgesteuert SOLANGE begründet, sauber |
| M04-962 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | fußgesteuert WIEDERHOLE … BIS, sauber |
| M04-963 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | WENN … SONST, sauber |
| M04-964 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | SONST WENN-Kette, sauber |
| M04-965 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | verschachtelte FÜR, 100 Ausgaben, sauber |
| M04-966 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | FUNKTION/RÜCKGABE vs. PROZEDUR, sauber |
| M04-967 | 3 | 1 | – | – | B | T1-04.06 Prozeduren/Funktionen | PROZEDUR ohne Rückgabe, sauber |
| M04-968 | 3 | 1 | – | – | B | T1-04.06 Datenstrukturen (Felder) | Akkumulator über Feld, sauber |
| M04-969 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | Zähler bei Treffer, sauber |
| M04-970 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | Maximumsuche, Distraktor maximum = i begründet, sauber |
| M04-971 | 3 | 1 | – | – | B | T1-04.06 Variablen | Tausch über temp, sauber |
| M04-972 | 3 | 1 | – | – | B | T1-04.07 Pseudocode | WIEDERHOLE … BIS mit Gültigkeitsbedingung, ODER-Bedingung richtig, sauber |
| M04-975 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | ipconfig/ping/tracert, ping -n 4 = Windows-Vorgabe, sauber |
| M04-976 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle | nslookup/netstat/arp, sauber |
| M04-977 | 1 | 2 | – | – | B | T1-04.05 Konsolenbefehle | route print/getmac/nbtstat – NetBIOS nicht im Katalog → E1 1; -a Name / -A IP richtig, sauber |
| M04-978 | 2 | 1 | – | – | B | T1-04.05 Kommandozeile | tasklist/taskkill/systeminfo nicht in Katalogliste → E1 2, sauber |
| M04-979 | 2 | 1 | – | – | B | T1-04.05 Kommandozeile | sfc/chkdsk/gpupdate nicht in Katalogliste und nicht im Kurs 4.5 (grep 0) → E1 2; akzeptiert passt (normBefehl senkt Großschreibung), sauber |
| M04-980 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (iproute2, ping) | ip a/ip r/ping -c 4, sauber |
| M04-981 | 2 | 1 | – | – | Ä | T1-04.05 Konsolenbefehle | akzeptiert zu eng (Klasse M): Prompt fordert TCP+UDP, lauschend, Prozess, numerisch = ss -tulpn – genau das wird abgelehnt (normBefehl vergleicht exakt, bewertung.ts:208–217), nur -tulpen/-tulnpe/-tlupen; Kurs Z. 726 nennt ss -tuln. → ss -tulpn, ss -tulnp, ss -tunlp, ss -lntup in akzeptiert. dig nicht im Katalog → E1 2 |
| M04-982 | 1 | 1 | – | – | B | T1-04.05 Kommandozeile | nmcli nicht in Katalogliste, nicht im Kurs → E1 1; Kurzformen nmcli d / nmcli c richtig (Standardaktion status/show), sauber |
| M04-983 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (ls) | pwd/cd/ls -l, sauber |
| M04-984 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (chmod, cp) | 750 = rwx/r-x/--- nachgerechnet, chown/cp -r, sauber |
| M04-985 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (mkdir) | mkdir -p/mv/grep; Prompt ERROR, akzeptiert klein – normBefehl senkt beides, trägt; sauber |
| M04-986 | 2 | 1 | – | – | B | T1-04.05 Konsolenbefehle (del, cp) | cat/find/rm -r – Katalog nennt del statt rm → E1 2, sauber |
| M04-987 | 2 | 1 | – | – | B | T1-04.05 Kommandozeile | ps aux/kill -9/systemctl status – nicht in Katalogliste → E1 2; kill -kill/-sigkill gültig; Hinweis: ps -ef nicht akzeptiert (Prompt „vollständige Details“ zielt auf aux), sauber |
| M04-993 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode finden | Off-by-one, fehlerZeile 1 = Zeile 2, Summe 10 statt 15 nachgerechnet, sauber |
| M04-994 | 3 | 1 | – | – | B | T1-04.07 Fehler in Quellcode finden | DANN-Zweig maximum = b, fehlerZeile 3 = Zeile 4 nachgerechnet, sauber |
| M04-996 | 3 | 1 | – | – | Ä | T1-04.07 UML Klassendiagramm | Klasse C: Erklärung nennt berechneGehalt()/anmelden(), Bild zeigt Kunde mit getName(); Satz und Merke „Schreibtischtest spielt die Methoden von Hand durch“ vermischt Klassendiagramm mit Schreibtischtest (Kurs 4.7 Z. 1371 ff. trennt beides). → Beispiel getName() aus dem Bild, Schreibtischtest-Satz streichen. Zonen gegen Linien y 47/87 geprüft |
| M04-997 | 3 | 1 | – | – | B | T1-04.05 Konsolenbefehle (ipconfig) | /displaydns zeigt nur an, /flushdns leert (Kurs Z. 725), sauber |
| M04-998 | 3 | 1 | – | – | B | T1-04.05 Netzwerk, ping | Innen-nach-außen-Reihenfolge (Kurs 4.5 Strukturierte Fehlersuche Z. 786), Schritt 4 = Gateway-IP, sauber |
| M04-999 | 2 | 1 | – | – | B | T1-04.05 Netzwerk (IP) | route add nicht in Katalogliste und nicht im Kurs → E1 2; Gateway 192.168.30.254 außerhalb 192.168.10.0/24, richtig erklärt, sauber |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (01.12.2026, web.de, Opus – 20 Fragen, Index 0–19 = M04-001 … M04-020)

- **20 gelesen: 13 B, 7 Ä, 0 L** (zählen: `awk -F'|' '/^\| M04-/{c[$7]++} END{for(k in c)print k,c[k]}' QUALITAET_M04_entwurf.md`).
- **Offen: Index 20–284 = M04-021 … M04-999, 265 Fragen** (`b020.json` … `b280.json`). Kontext-Schwelle Start+150k: Pflichtlektüre ~60k, Kurs 04 ganz ~60k. **Kurs 04 ist gelesen** – Folgesitzungen lesen ihn NICHT erneut ganz, sondern gezielt (`grep -n` / `python3 tools/abschnitt.py`) an den Stellen, die eine Frage berührt; Kurs-Befunde K1–K4 oben.
- **Arbeitsweise für Folgesitzungen (gemessen):** ein Block `b0x0.json` ≈ 17–22 KB ≈ 6k Token. Pflichtlektüre (START_PROMPT, regeln/pool.md, regeln/messen.md) + dieser Entwurf ≈ 60k → je Sitzung ~12–14 Blöcke (≈ 120–140 Fragen) bis zur Schwelle. Zeilen nach jedem 2. Block in die Tabelle schreiben (Absturzschutz).
- **Fehlerklassen M04 (für Folgeteile und Nachscan):**
  - **A GPL-Pflicht ohne Weitergabe-Bedingung** (008, 019; Kurs Z. 519/566/586–589 richtig). Regex: `GPL[^"]{0,300}(veröffentlich|offenleg|offen ?leg)` und Gegenprobe ohne `weitergeb|Weitergabe|verkauf|ausgeliefert|vertreib` im selben Satz.
  - **B Apache als GPL-Beispiel** (009; Kurs K1 Z. 518). Regex: `Apache[^"]{0,60}GPL|GPL[^"]{0,120}Apache`.
  - **C Erklärung beschreibt eine andere Beziehung/ein anderes Bild als gezeigt** (016). Beim Lesen jeder Bildfrage Erklärung gegen `svg`-Text.
  - **D Stamm gegen Erklärung** (017: lokal vs. zentral). Beim Lesen.
  - Mitprüfen aus M06/M07: Verweisziel ohne Begriff (Kurs 04 per `grep`), mehrdeutige Zuordnung (gleicher Begriff in zwei rechten Spalten), Distraktorerklärung erfindet Bedeutung, veraltete Erklärung zu ersetzter Option, falsche Paragrafen-/Normangabe, unbelegte Statistik, Bestand widerspricht sich (Erklärung kurz ↔ lang ↔ Lösung), M04-735 (Aufgabe ↔ Bewertungsschlüssel, regeln/pool.md).
- **Längenausnahmen (Nutzer-Entscheid 27./28.07.) in M04:** 308, 317 – stehen lassen, nicht melden. **M04-317 bleibt ein Fehlalarm** (DHCP-Option, regeln/pool.md).
- **Bildfragen** (am Ende rendern, Weg wie QUALITAET_M06 „Bildfragen“): 016, 119, 485, 486, 562, 563, 591, 701, 996–999.

## Stand Teil 2 (01.12.2026, web.de, Opus – Index 20–79 = M04-021 … M04-116, 60 Fragen)

- **Gesamt jetzt 80 gelesen: 69 B, 11 Ä, 0 L** (Zählbefehl wie oben). Neu Ä in Teil 2: 104, 106, 111, 112, 114.
- **Offen: Index 80–284 = ab M04-117, 205 Fragen** (`b080.json` … `b280.json`).
- **Gemessen Teil 2:** Pflichtlektüre + Entwurf + Start ≈ 145k Kontext (Start-Messung des Hooks bei 91k, Pflichtlektüre allein ~54k); je Block ≈ 7–9k. Bis Start+150k passen damit **~6 Blöcke** (60 Fragen) je Sitzung – mit Pflichtlektüre. Es bleiben ~21 Blöcke ⇒ ~3–4 Sitzungen.
- **Neue Fehlerklassen (Teil 2):**
  - **E IPv6 verdreht** (104: Link-Local „nur wenn kein DHCPv6“, „16 Oktette à 2 Hexziffern“; Kurs Z. 205–218 richtig). Regex Nachscan: `fe80[^"]{0,200}(wenn kein|falls kein|ohne DHCPv6-Server)|Oktette à 2 Hex`.
  - **F UML-Notation verdreht** (111: include als „volles Dreieck“, extend-Richtung Basis → Erweiterung; Kurs K3). Regex: `include[^"]{0,40}(Dreieck|gefüllt)|extend[^"]{0,80}(vom Basis|Basis-Use-Case aus)` und jede Aussage „X extend Y“ mit X = Basisfall.
  - **G Merksatz widerspricht eigener Erklärung** (112: VPN „nicht die Inhalte“; 106 Kurz unterschlägt Ausgabe). Beim Lesen: Merke-Zeile gegen die Punkte darüber.
  - **H Verweistext nennt Fallstudie/Abschnitt, den es nicht gibt** (114 „Kastenholz … Fallstudie“). Regex: `"verweis":"[^"]*(Fallstudie|GmbH)`.
- **Hinweise ohne Ä:** 050 DIV/MOD steht in 4.6, Verweis 4.7 trägt für Schreibtischtest. IDs 049, 066–100 gibt es nicht (Lücke in der Nummerierung, kein Befund).

## Stand Teil 3 (01.12.2026, web.de, Opus – Index 80–139 = M04-117 … M04-321, 60 Fragen)

- **Gesamt jetzt 140 gelesen: 114 B, 26 Ä, 0 L** (Zählbefehl wie oben). Neu Ä in Teil 3: 117, 118, 120, 201, 204, 209, 215, 223, 301, 305, 310, 312, 314, 316, 319.
- **Offen: Index 140–284 = ab b140.json (Frage nach M04-321), 145 Fragen** (`b140.json` … `b280.json`).
- **Gemessen Teil 3:** Start-Messung 91k, nach Pflichtlektüre + Entwurf Start+54k; 6 Blöcke ≈ 70k (je Block ≈ 10–12k inkl. Bewertung) → Schwelle bei ~6 Blöcken bestätigt. Es bleiben 15 Blöcke ⇒ ~3 Sitzungen.
- **Neue Fehlerklassen (Teil 3):**
  - **I Abstrakte Klasse ⇒ „mindestens eine abstrakte Methode“** (209; Kurs K4 Z. 1246–1247 selbst betroffen). Regex: `abstrakt[^"]{0,120}mindestens eine abstrakte Methode|Rumpf fehlt[^"]{0,80}kein Objekt`.
  - **J Rechtsaussage falsch** (305: mündliche Vereinbarungen „nicht rechtsverbindlich“). Regex: `mündlich[^"]{0,80}(nicht rechtsverbindlich|unwirksam|ungültig)`.
  - **A erweitert:** auch in der RICHTIGEN Option (310, 312) und in Merke-Zeilen („solange sie nicht modifizieren“) – Nachscan über `optionen` und `erklaerungLang`, nicht nur Distraktoren.
  - **D erweitert:** Erklärung nennt eine Firma, die im Stamm gar nicht vorkommt (201 „Nordhorner“, 314 „Trostberg“, 316 „Ravenhorst“). Nachscan: Firmenname aus `erklaerung*` gegen `frage` (Wort mit Großbuchstabe, nicht im Stamm, gefolgt von Geschäftsführung/unterschreibt/bei/für).
  - **H erweitert:** Verweistext nennt Praxisszenario/Firma (118 „Wenninghoff“, 120 „Sassenhagen“) oder widerspricht der Lösung (301 „Lastenheft und Pflichtenheft als Vertragsbestandteile“). Regex zusätzlich: `"verweis":"[^"]*(Praxisszenario|Migration|— [A-ZÄÖÜ])`.
  - **Firmenname ohne Umlaut** in Erklärungen (117 „Duevelsbeck“ gegen Stamm „Düvelsbeck“) – Nachscan `node tools/pool_query.js firmen` prüft evtl. nur `frage`; Gegenprobe mit grep `Duevelsbeck` (pool_m04.json:2486).
  - **Mehrdeutige Zuordnung** (204: allgemeiner „ping <IP oder Domain>“ umfasst die speziellen ping-Paare).
- **Hinweise ohne Ä:** 118 Subnetting unter AP1 (Katalog nur „IP-Adressen“, Z. 703) → E1 2; 315 IPSec-Detail → E1 2.

## Stand Teil 4 (01.12.2026, web.de, Opus – Index 140–199 = M04-322 … M04-731, 60 Fragen)

- **Gesamt jetzt 200 gelesen: 163 B, 37 Ä, 0 L** (Zählbefehl wie oben). Neu Ä in Teil 4: 322, 402, 438, 461, 462, 486, 501, 503, 516, 538, 703.
- **Offen: Index 200–284 = ab b200.json (M04-732), 85 Fragen** (`b200.json` … `b280.json`, 9 Blöcke).
- **Gemessen Teil 4:** Start-Messung 92k, nach Pflichtlektüre + Entwurf Start+~55k; 6 Blöcke bis Start+~140k (je Block ≈ 12–14k) → wieder ~6 Blöcke je Sitzung. Es bleiben 9 Blöcke ⇒ 2 Sitzungen (die zweite mit Bildfragen, Nachscan, Vorlage).
- **Neue Fehlerklasse (Teil 4):**
  - **K Fremdschlüssel verdreht** (486: „BestellID mit foreign key zu KundenID“ – FK ist KundenID in Bestellung). Regex: `(foreign key|Fremdschlüssel)[^"]{0,80}` – jeden Treffer lesen, ob der FK auf der N-Seite und als Schlüssel der 1-Seite benannt ist.
  - **G erweitert:** Kurz ↔ Lang widersprechen sich, weil die Lang-Erklärung zu einer früheren Fassung (Pseudocode) gehört (501); Lang sagt „wird nie verändert“ gegen eigene Punkte (503).
  - **A erweitert:** auch in mehrfach-Optionen und Copyleft-Formulierungen ohne „GPL“ davor (703 „Copyleft-Lizenzen wie die GPL verlangen … veröffentlicht“) – Nachscan zusätzlich `Copyleft[^"]{0,200}veröffentlich`.
  - **Mehrdeutige Lücke** (461: Distraktor „geplante“ passt ebenso wie „verbindliche“) – Klasse „mehrdeutige Zuordnung“ gilt auch für dropdown-Lücken.
  - **Ungenaue Adressangabe** (438 „169.x.x.x“ statt 169.254; 462 „Klasse C … 192.168.0.0/16“). Regex: `169\.x|169\.\*|Klasse C[^"]{0,40}/16`.
  - **CNAME-Regel verdreht** (516: CNAME „nicht auf einen Namen, der schon einen A-Record hat“). Regex: `CNAME[^"]{0,120}nicht auf`.
- **Hinweise ohne Ä:** DHCP-Betrieb (Relay, Failover, Split-Scope, Rogue, Snooping, 564–594) durchweg sauber; Relay/Failover-Fragen E1 2 / E2 3 (eher AP2). 516 Zonendatei E1 2.

## Stand Teil 5 (01.12.2026, web.de, Opus – Index 200–269 = M04-732 … M04-978, 70 Fragen)

- **Gesamt jetzt 270 gelesen: 229 B, 41 Ä, 0 L** (Zählbefehl wie oben). Neu Ä in Teil 5: 735, 905, 922, 924.
- **Offen: Index 270–284 = b270.json und b280.json, 15 Fragen** (ab der Frage nach M04-978; 281–284 = Bildfragen 996–999). Zeilen-Dateien r1–r14.txt vergeben, weiter ab r15.txt.
- **Gemessen Teil 5:** Start-Messung ~92k, nach Pflichtlektüre + Entwurf Start+~61k; 6 Blöcke bis Start+~135k (Trace-/Baukasten-Blöcke kleiner, ≈ 10k). Rest: 3 Blöcke + Bildfragen + Nachscan + Vorlage ⇒ 1 Sitzung.
- **Neue Fehlerklassen (Teil 5):**
  - **L Dokumentationsadresse als öffentlich** (905: 203.0.113.7 = TEST-NET-3 nach RFC 5737 als „öffentlich vergeben“; erfüllt zugleich den Stamm „im Internet nicht geroutet“). Regex: `(192\.0\.2|198\.51\.100|203\.0\.113)\.[0-9]+` – jeden Treffer lesen, ob er als öffentlich/erreichbar behauptet wird oder einen Stamm „nicht geroutet“ miterfüllt.
  - **M freitext-akzeptiert nimmt eine Nicht-Antwort** (922: „Zählschleife“ als Schlüsselwort, „Bedingung“ für Verzweigung). Nachscan: alle `dropdown` mit `freitext:true` und `lueckentext` – `akzeptiert` gegen den Lückensatz lesen.
  - **M04-735 (Aufgabe ↔ Bewertungsschlüssel) lebt noch:** Aufgabe verlangt vier Mängel, `pflicht` prüft zwei. Nachscan: freitext-Fragen mit Zählwort im Stamm („zu allen vier“, „drei Maßnahmen“, „je einen“) – Zahl der `pflicht`-Gruppen und Musterlösungsteile gegen die Forderung.
  - **Firmenname ohne Umlaut ohne Rechtsform** (924 „Gemuendener Handelsbetriebe“, pool_m_szenario2.json:46) – Nachscan `grep -n 'ue[a-z]*er [A-Z]' pool/*.json` auf `frage`, nicht nur `pool_query.js firmen` (sucht vermutlich nach Rechtsform).
  - **Veraltete Erklärung zu ersetzter Option** (924: „format C: und Neustart“ in erklaerungLang, keine Option mehr) – bei szenario2 Erklärung gegen schritt1/schritt2-Optionen lesen.
- **Hinweise ohne Ä:** 913/916/917/750 Konsolenbefehle über die Katalogliste hinaus → E1 2. 941 Verweis „Schleifen und Rekursion“, Rekursion kommt nicht vor. Trace-Fragen 901–956 alle nachgerechnet.

## Stand Teil 6 (01.12.2026, web.de, Opus – Index 270–284 = M04-979 … M04-999, 15 Fragen)

- **Befund komplett: 285/285 gelesen – 242 B, 43 Ä, 0 L** (Zählbefehl wie oben). Neu Ä in Teil 6: 981, 996.
- **Neue Ausprägungen:** M erweitert – `konsole`-akzeptiert zu eng (981: die übliche Form `ss -tulpn` wird abgelehnt; `normBefehl` in `neu/src/kern/bewertung.ts` vergleicht exakt nach Kleinschreibung). C bestätigt an 996 (Erklärung nennt Methoden, die das Bild nicht zeigt).
- **Hinweis ohne Ä:** Konsolenbefehle 979, 982, 987, 999 (sfc/chkdsk/gpupdate, nmcli, systemctl, route add) stehen weder in der Katalogliste noch im Kurs 4.5 → E1 1–2 (Klasse „Verweisziel ohne Begriff“, wie 977/978 in Teil 5 nicht als Ä geführt).
- **Bildfragen gerendert (erledigt):** 12 SVGs (016, 119, 485, 486, 562, 563, 591, 701, 996–999) über `bilder.html` + Vorschau-Server `.claude/launch.json` „m04-bilder“ (Port 8771) im eingebauten Browser, hell: alle vollständig, nichts außerhalb der Zeichenfläche. **016 C bestätigt** (Bild Kunde 1–n Bestellung, Kasten „Produkt – fehlt noch“; erklaerungLang spricht von Kunde–Produkt). **486 K bestätigt** (Bild Kunde[KundenID, Name] 1–n Bestellung[BestellID, Datum]; FK = KundenID in Bestellung). cairosvg fehlt auf dem PC → `tools/svg_bilder.py` läuft nicht (gemessen).
- **Poolweiter Nachscan (erledigt):** `nachscan.js` (A, B, E, F, H, I, J, K, 169.x, CNAME, L, Umlaut-Firma; Ausgabe `nachscan_out.txt`) + `nachscan2.js` (H eng, D, M04-735-Klasse) + `m_scan.txt` (26 Lücken mit freier Eingabe, gegen `gradeLueckeTolerant`: exakt nach `normAntwort` oder Levenshtein 1 ab Mindestlänge, keine Stammregel). Jeder Treffer bewertet:
  - A 8+3 Treffer: 008, 009, 019, 310, 312, 703 schon Ä; 120, 921 richtig (Weitergabe genannt). B: 009 schon Ä, 921 richtig (Apache License getrennt). E 104, F 111, I 209, K 486, 169.x 438/462, H 114/118/120 – alle schon Ä; K-Rest (014, 023, 206, 307, 308, 309) richtig. J, CNAME-Regex: 0. L: M03-001, M03-046, M04-203, M04-904 = Dokumentationsadressen als Beispiel, richtig; 905 schon Ä. Umlaut-Firma: 045, M07-701, M08-354, M02-760, M07-933 richtig (Ortsnamen), 924 schon Ä; `pool_query.js firmen` meldet 0 und übersieht 924 (Name ohne Rechtsform). D: M06-110, M08-323/331/333 sind „z. B.“-Beispiele, kein Befund. H-Rest: Rechtsquellen in M08-Verweisen, kein Befund.
  - **Zusatzfunde außerhalb M04 (Klasse M, akzeptiert zu eng):** **M06-943** Lücke 3 nur „Salz“ (Salt abgelehnt), Lücke 2 nur „Hash“ (Hashwert abgelehnt) · **M07-932** Lücke 1 nur „Service Level Agreement“ (SLA abgelehnt) · **M05-952** Lücke 3 ohne „KVP“ (M05-113 nimmt KVP), Lücke 1/2 ohne Plan/Check. → in die M04-Umsetzung mitnehmen (je Ergänzung in `akzeptiert`).
  - **Für Q8 M03 notiert:** M03-612 fordert vier Maßnahmen, `pflicht` 3 (Klasse M04-735) · M03-311 Lücke 4 nimmt „IT“.
  - Kurs: K1 (04:518 Apache) und K4 (04:1247) bestätigt; Spickzettel ohne Treffer.
- **Zählung bleibt 285: 242 B, 43 Ä, 0 L** (+ 3 Zusatz-Ä außerhalb M04).
- **Offen:** Entwurf → `docs/befunde/QUALITAET_M04.md` (Format QUALITAET_M06), Vorlage per AskUserQuestion (Ä-Liste; keine Löschkandidaten), E090, aufgaben.json (A31 erledigt, A35 prüfen, neue Aufgabe M04-Umsetzung), BUILD_LOG (Dependabot #10/#11, Live-Beleg v2.14.5 prüfen), check.sh, Commit, Push. Abbruch hier wegen 5h 89 % (Reset 13:40).

## Entscheide (01.12.2026, gmail, Nutzer per AskUserQuestion – E090)

- **Alle 43 Ä** wie in den Zeilen beschrieben umsetzen (darin 981 `ss -tulpn`), dazu die **3 Zusatz-Ä** außerhalb M04: M06-943 (Salt, Hashwert),
  M07-932 (SLA), M05-952 (KVP, Plan, Check) in `akzeptiert`.
- **Kurs 04:** K1 (Z. 518 Apache aus der GPL-Zeile), K2 (Z. 756–766 Praxisbeispiel stimmig), K3 (Z. 1210/1433 extend-Richtung), K4 (Z. 1246–1247
  abstrakte Klasse) korrigieren; ISO-9241-110-Namen bleiben. Spickzettel auf dieselben Sätze prüfen.
- **Umsetzung** in eigener Sitzung, **Release v2.14.6**.

## Stand Umsetzung (01.12.2026, gmail, Opus – E090, BUILD_LOG 342, v2.14.6)

- **Alle 43 Ä umgesetzt** per Rohtext-Ersatz je Frageblock (`_to_delete/helfer/m04u/edits.py`: 83 Eingriffe in 3 Pool-Dateien – `pool_m04.json`,
  `pool_m_lueckenkette.json` (922), `pool_m_szenario2.json` (924) –, je Fundstelle genau die erwartete Zahl im Block, `json.loads`-Probe, Gegenprobe:
  jede andere Frage unverändert, jede der 43 geändert). `pool_query.js laengen M04`: Tell 2 = M04-317 (Längenausnahme, regeln/pool.md) und M04-904
  (Gleichstand 79/79, Bestand B, nicht angefasst), überlang 0. `pool_laden.js --pruefe` 1451.
- **Lesarten, bewusst:** 019 Fall jetzt „GPL-lizenzierte ERP-Lösung, angepasstes Modul an Partnerbetriebe verkaufen“, Lösung „den Käufern den
  geänderten Quellcode unter der GPL zur Verfügung stellen“ · 204 Paar 2 → `ping 127.0.0.1` / eigener TCP/IP-Stack, Lang um die Loopback-Zeile ergänzt ·
  735 zwei `pflicht`-Gruppen ergänzt (Fehlertoleranz/Sicherheitsabfrage/Rückfrage · Corporate Design/Corporate Identity/Styleguide) · 905 Stamm
  „private IPv4-Adresse nach RFC 1918“, Distraktor 203.0.113.7 bleibt (Erklärung: reserviert, nicht vergeben, aber nicht privat) · 922 „Zählschleife“
  (Lücke 2) und „Bedingung“ (Lücke 3) aus `akzeptiert` · 924 Lang: netstat/tracert statt „format C:“ · 008/009 auch die Kurz-Erklärung (gleiche
  Klasse A) · 538 auch „32-neue Präfix“ in den Schritttexten (3×) · 312 richtige Option ohne „kostenlos“ (sonst Längen-Tell).
- **3 Zusatz-Ä (M06-943, M07-932, M05-952) NICHT umgesetzt – Fehlalarm, gemessen:** Die Wörter „Salt“, „Hashwert“, „SLA“, „KVP“, „Plan“, „Check“
  sind jeweils die RICHTIGE OPTION der Lücke. `dropdownAkzeptiert` (`neu/src/kern/bewertung.ts:158–161`) nimmt im Freitextmodus die richtige Option
  plus `akzeptiert` an – der Eintrag wäre wirkungslos doppelt. Dazu: `gradeDropdownText` wird in `neu/src` nirgends aufgerufen (`grep -rn` nur die
  Definition); die Registry bewertet `dropdown` mit `gradeDropdown` (Auswahl-Index). Der Nachscan hatte `akzeptiert` ohne die Option gelesen.
  Folge auch für 922: die Klasse-M-Einträge wirken in der neuen App derzeit nicht (Datenpflege, keine Lernerwirkung).
- **Kurs 04:** K1 Z. 518 Apache gestrichen (GIMP; Apache HTTP Server unter der permissiven Apache License), dazu Z. 413 „Lizenzen wie GPL, MIT oder
  Apache License“ (der Anker fand dort Apache neben „Lizenzen wie GPL“) · K2 Praxisbeispiel 2: APIPA ohne Standardgateway, ping 192.168.1.1
  Zeitüberschreitung, Diagnose DHCP-Fehler (Kabel/Port, DHCP-Dienst, Pool erschöpft, `ipconfig /renew`), ping 8.8.8.8/nslookup erst mit gültiger IP ·
  K3 beide `<<extend>>`-Pfeile (Z. 1211/1434) vom erweiternden zum Basisfall, dazu Zeile „Pfeilrichtung“ bei den Use-Case-Elementen ·
  K4 „kann abstrakte Methoden (Kopf ohne Rumpf) enthalten; umgekehrt muss jede Klasse mit einer abstrakten Methode selbst abstrakt sein“.
  **Spickzettel** geprüft: Z. 109 (UML, include/extend ohne Richtung) und Z. 92 (APIPA) richtig, kein Apache/GPL, keine abstrakte Klasse.
- **Anker** `begriffe_belegt.json` (5): „Copyleft“ (Klasse A: müssen auch veröffentlicht / ebenfalls unter GPL veröffentlicht / unter derselben Lizenz
  veröffentlicht|zu veröffentlichen, Fenster 150, ohne Entwarnung – der GPL-Anker schweigt dort wegen seiner Entwarnung „Weitergabe“), „bei Änderungen
  offengelegt“ (A, Nachbar GPL), „Apache“ (B, Nachbarn GPL/Copyleft, Entwarnung „Apache License“, Fenster 100), „abstrakte Methode“ (I, „mindestens
  eine“), „foreign key“ (K, „ID mit“). **Gegenprobe im Wegwerf-Worktree am Ur-Zustand (main `30f824c`): 10 Treffer** – M04-008, 310, 703 · 312 ·
  009, 04#411, 04#516 · 209, 04#1215 · 486; **nach der Korrektur `pool_query.js begriffe` SUMME 0.**
- **Wichtigkeit** 285/285 gesetzt (`wichtigkeit.py --setze docs/befunde/QUALITAET_M04.md`, 10 Pool-Dateien), `--pruefe` OK 1114 von 1451.
