# QUALITAET_M03 – Qualitätsrunde Q8 (E083/E084/E087), 01.12.2026, gmail, Opus

**Nenner:** 337 Fragen mit `modul == "M03"` (`tools/pool_laden.js` `laden().fragen`, nach id sortiert): **281 `pruefungsteil: AP1`, 56 AP2**.
Für AP2-Fragen gilt `tools/wichtigkeit.py` Regel 3 (ap1 > 0 → AP1, sonst AP2): E1 = 0 bei AP2, E1 > 0 bei AP1 – ein Widerspruch ist ein Befund.
**Ausgabe:** `_to_delete/helfer/m03/dump.js` schreibt je 10 Fragen als JSON-Zeilen nach `b<index>.json` (`b000.json` … `b330.json`, 34 Blöcke).
Bildfragen (svg, Index Frage-ID): 18 019, 50 051, 51 052, 52 053, 53 054, 55 056, 110 118, 158 313, 167 471, 168 472, 169 483, 170 484, 178 561, 179 562, 212–218 701–707, 285 851, 316–336 960–994 – gesammelt am Ende rendern.
Kurs `03_IT-Systeme_Hardware_Wirtschaftlichkeit.md` (1061 Zeilen) ganz gelesen (Teil 1).
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024).

## Katalogstellen (Kürzel in der Tabelle)

| Kürzel | Teil | Zeilen | Inhalt |
|---|---|---|---|
| T1-03.01 | AP1 | 520–557 | Marktgängige IT-Systeme: funktionale/ökonomische/ökologische Aspekte, Hardware (CPU, Board, Speicher, Netzteil, GPU, Peripherie, Sensoren, WLAN-Router, Switch, Gateway, AP), Software (Standard-, Branchen-, System-, Entwicklungssysteme), Cloud (SaaS, DaaS), KI-Software, virtuelle Desktops |
| T1-03.02 | AP1 | 559–572 | Typische IT-Systeme: Kommunikationssysteme, Client-Server, Domäne, mobile Geräte, Netzwerkprotokolle (Ethernet, IP, DNS) und OSI-Modell |
| T1-03.03 | AP1 | 574–597 | Leistungsfähigkeit/Energieeffizienz: BIOS/UEFI, CPU, RAM, SSD/HDD, Filesysteme, GPU, NIC, Router, Switch, LWL, Ethernet-/WLAN-Standards, Barrierefreiheit, Gütesiegel, Übertragungsraten/Datenmengen, Strom/Spannung/Leistung/Wirkungsgrad/Energiekosten |
| T1-03.04 | AP1 | 599–622 | Wirtschaftlichkeit: Anschaffungs-, Betriebs-, variable/fixe, Lizenz-, Finanzierungskosten, Kostenvergleich (Leasing, Kauf, Finanzierung, Pay-per-Use), PLV, Angebotsvergleich, Nutzwertanalyse, Wertschöpfung |
| T1-03.05 | AP1 | 624–626 | Angebote einholen, bewerten, Spezifikationen/Konditionen vergleichen |
| T2 Z. 1381 | AP2 | 1381 ff. | Netzwerkkonzepte (Topologien, Infrastrukturen), VLAN, STP, NAT |
| T2 Z. 1499 | AP2 | 1495–1505 | Verfügbarkeit: USV (elektrotechnisch), Redundanz, RAID |
| T2 Z. 1960 | AP2 | 1960 ff. | Geeignete Topologien und Übertragungswege bewerten |

**Skala:** Ebel 0–3 je Teil (E084). F1/F2 nicht mehr vergeben („–“); die Spalten bleiben für `tools/wichtigkeit.py`.
Katalog Z. 35: SQL und RAID ausschließlich Teil 2.

## Kurs 03 – Befunde beim Lesen (Teil 1, ganz gelesen)

- Rechnungen nachgerechnet, alle richtig: Z. 76 (11 HE, 31 frei), Z. 222–224 (1560 W, 1950 W, 2438 VA), Z. 633 (430 W, 559 W), Z. 658 (931 GiB), Z. 726–728 (400 s), Z. 751–753 (264 kWh, 92,40 €, 462 €), Z. 798–807 (10.100 / 10.500 €), Z. 832–836 (7,9 / 8,3), Z. 861 (10.100 / 10.400 €), Z. 883–884 (2,01; 17,9 Monate), Z. 900 (7.000 €), Selbsttest 2/3/5 (960 s, 1.401,60 €, 3.500/3.600 €).
- **K1 Z. 585:** Der Spiegelpunkt „802.11be (Wi-Fi 7)“ hängt hinter dem Merke-Kasten der WLAN-Planung statt in der Liste der WLAN-Standards Z. 569–572 (Gliederung). → Zeile in die Standardliste nach „Wi-Fi 6E“ verschieben.
- **Hinweis Z. 62:** „Gateway: Router an der Grenze zweier Netze, konvertiert Protokolle“ vermischt die zwei Bedeutungen, die Z. 481–483 sauber trennt. Hinweis, bei Gateway-Fragen mitlesen.
- **Hinweis Z. 692–703:** Richtwerte (50–70 cm, 90°) stehen so nicht im Verordnungstext ArbStättV Anhang 6, sondern in DGUV-Informationen/ASR A6 – Überschrift „ArbStättV, Anhang Nummer 6“ trägt die Pflicht, nicht die Zahlen. Kein Ä.
- **Hinweis Z. 341:** „Virtuelle Maschinen: Emuliert Computersystem (VirtualBox, Hyper-V)“ – virtualisiert, nicht emuliert; Katalog meint unter „Entwicklungssysteme“ eher Laufzeit-VMs (JVM). Kein Ä.

## Befunde je Frage

Spalten: E1/E2 = Ebel AP1/AP2 · V = Vorschlag (B behalten, Ä ändern, L löschen) – vorgelegt 01.12.2026 (Entscheid E091).

<!-- BEWERTUNG-START (maschinenlesbar: id|E1|E2|F1|F2|V|Katalog|Befund) -->
| id | E1 | E2 | F1 | F2 | V | Katalog | Befund |
|---|---|---|---|---|---|---|---|
| M03-001 | 3 | 1 | – | – | B | T1-03.02 OSI/DNS | wie Kurs 3.2, Beispiel-IP RFC 5737, sauber |
| M03-002 | 3 | 1 | – | – | B | T1-03.02 OSI | LWL Schicht 1 (Kurs Z. 453/476), sauber |
| M03-003 | 3 | 1 | – | – | B | T1-03.01 Switch | wie Kurs Z. 61/241, sauber |
| M03-004 | 3 | 1 | – | – | B | T1-03.03 SSD/HDD | sauber |
| M03-005 | 2 | 1 | – | – | B | T1-03.01 Peripherie/Schnittstellen | Paare trennbar (Consumer/Professional, Daten+Strom/Hochleistung). Hinweis: Verweis „Schnittstellen“ – USB-C, Thunderbolt, RJ45 stehen nicht in Kurs 3.1 (Klasse Verweisziel ohne Begriff), daher E1 2 |
| M03-006 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | 2,5 GB × 8 = 20.000 Mbit ÷ 100 = 200 s nachgerechnet, sauber |
| M03-007 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 200 W × 1.000 h = 200 kWh × 0,30 = 60 € nachgerechnet, sauber |
| M03-008 | 3 | 1 | – | – | Ä | T1-03.03 Gütesiegel, Barrierefreiheit | **Fehlerklasse A (BITV falsch zugeordnet):** Paar „BITV – Verordnung für barrierefreie **Arbeitsplatz**-IT“; Kurs Z. 680/685: BITV = öffentliche Stellen des Bundes (Websites, Anwendungen), Arbeitsplatz = § 164 SGB IX → „Verordnung für barrierefreie IT öffentlicher Stellen des Bundes“ |
| M03-009 | 3 | 1 | – | – | B | T1-03.04 Kauf/Leasing | 2.300/23.000 € und 2.400/24.000 € nachgerechnet, sauber |
| M03-010 | 3 | 1 | – | – | Ä | T1-03.03 Ergonomie | Aufgabe: 3 Kriterien + Begründung. **Fehlerklasse M04-735 (Aufgabe ↔ Bewertungsschlüssel):** 4. pflicht-Gruppe [Rückenschmerzen, Lesedistanzen, Flimmerfreiheit] mischt Begründung und Zusatzkriterium – eine richtige Antwort mit „schont die Augen, vermeidet Nackenschmerzen“ verfehlt sie (alle pflicht oder Score, `freitext.ts:248`). → Gruppe als Begründung fassen [Augen, Nacken, Rücken, Haltung, Kopfschmerz] |
| M03-011 | 3 | 1 | – | – | B | T1-03.03 Wirkungsgrad | Formel/Beispiel wie Kurs Z. 739–742, sauber. Hinweis: „Titanium > 95 %“ gilt nur bei 230 V (115 V: 94 %), Kurs Z. 715 „über 92 %“ – kein Ä |
| M03-012 | 3 | 1 | – | – | Ä | T1-03.04 TCO | **Fehlerklasse B (Bestand ↔ Kurs, TCO ohne Entsorgung):** Musterlösung „TCO = Anschaffung + (Betrieb × Jahre) − Restwert“; Kurs Z. 854–858 „Die Entsorgung gehört dazu“ → Formel „+ Entsorgung − Restwert“ |
| M03-013 | 3 | 1 | – | – | B | T1-03.03 WLAN-Standards | wie Kurs Z. 569–589, Wi-Fi 6/6E getrennt, sauber |
| M03-014 | 3 | 1 | – | – | B | T1-03.03 Filesysteme | sauber |
| M03-015 | 3 | 1 | – | – | B | T1-03.01 Cloud SaaS | sauber (Distraktor 3 „IaaS“ grob, aber Kurs Z. 353 trägt es) |
| M03-016 | 3 | 1 | – | – | B | T1-03.03 Energie | 150 W × 4.000 h = 600 kWh nachgerechnet, Distraktoren 540/666,67 = ×/÷ 0,9, sauber |
| M03-017 | 3 | 1 | – | – | B | T1-03.02 OSI | sauber |
| M03-018 | 3 | 1 | – | – | B | T1-03.01 CPU | Längenausnahme (Nutzer-Entscheid 27./28.07.), sauber |
| M03-019 | 3 | 1 | – | – | B | T1-03.01 Router | Bild: Internet–Router–Switch–Server/PCs, Erklärung passt. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-020 | 3 | 1 | – | – | Ä | T1-03.03 Barrierefreiheit | Lösung richtig. **Fehlerklasse A:** erklaerungKurz „BITV schreibt vor, dass **IT-Arbeitsplätze** … zugänglich sein müssen“ (Kurs Z. 682–685: Arbeitsplatz = § 164 SGB IX) → „verpflichtet öffentliche Stellen des Bundes, Websites und IT-Anwendungen barrierefrei zu gestalten“ |
| M03-021 | 3 | 1 | – | – | B | T1-03.01 Cloud | Abgrenzung IaaS/PaaS/SaaS wie Kurs Z. 346 ff., extra „Colocation“ trennt, sauber |
| M03-022 | 3 | 1 | – | – | B | T1-03.01 Virtualisierung | wie Kurs Z. 369 ff., sauber |
| M03-023 | 3 | 1 | – | – | B | T1-03.03 Filesysteme | wie Kurs Z. 547–555, extra APFS, sauber |
| M03-024 | 3 | 1 | – | – | Ä | T1-03.01 Software | Inhalt sauber. **Klasse Verweisziel ohne Begriff:** verweis „3.3 – Dateisysteme und Software“, Systemsoftware steht nur in 3.1 (Kurs Z. 324–337 „Softwareprodukte“), in 3.3 kein Wort dazu → verweis „Modul 03, Abschnitt 3.1 – Softwareprodukte“ |
| M03-025 | 3 | 1 | – | – | B | T1-03.01 Switch | wie Kurs Z. 245 ff., sauber |
| M03-026 | 3 | 1 | – | – | B | T1-03.01 Hardware | sauber (Kurs sagt „Patchpanel“ Z. 82/111, Pool „Patchfeld“ – Synonym, kein Ä) |
| M03-027 | 3 | 1 | – | – | B | T1-03.02 OSI | sauber |
| M03-028 | 3 | 1 | – | – | B | T1-03.02 Protokolle | sauber (APIPA 169.254, extra FTP/IMAP trennen) |
| M03-029 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | AP2, Ausfallverhalten wie Kurs Z. 130 ff., sauber |
| M03-030 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | AP2, extra Punkt-zu-Punkt trennt, sauber |
| M03-031 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | physisch/logisch, Hub-Beispiel, sauber |
| M03-032 | 0 | 2 | – | – | B | T2 Z. 1381 Netzarten | PAN…GAN, sauber |
| M03-033 | 0 | 2 | – | – | B | T2 Z. 1381 Vermaschung | 5 × 4 ÷ 2 = 10 nachgerechnet, Distraktoren 20/5/25 erklärt, sauber |
| M03-034 | 0 | 2 | – | – | B | T2 Z. 1381 Baum | sauber |
| M03-035 | 0 | 2 | – | – | B | T2 Z. 1381 Verkabelung | wie Kurs Z. 96–105 (Primär/Sekundär/Tertiär). Hinweis: erklaerungLang „Hauptverteiler“, Kurs „Gebäudeverteiler“ (Paar sagt es richtig) – kein Ä |
| M03-036 | 0 | 2 | – | – | B | T2 Z. 1960 Topologie bewerten | Firma mit Umlaut, sauber |
| M03-037 | 0 | 2 | – | – | B | T2 Z. 1381 Ring | Doppelring, sauber |
| M03-038 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | Hub = physisch Stern, logisch Bus, sauber |
| M03-039 | 0 | 2 | – | – | B | T2 Z. 1381 Stern | 3 richtig (0,1,2), Distraktoren eindeutig falsch, sauber |
| M03-040 | 0 | 2 | – | – | B | T2 Z. 1381 Mesh | sauber |
| M03-041 | 0 | 2 | – | – | B | T2 Z. 1381 Stern | Ausfallfolgen wie Kurs Z. 166, sauber |
| M03-042 | 3 | 1 | – | – | B | T1-03.01 Switch | Fluten außer Eingangsport, sauber |
| M03-043 | 3 | 1 | – | – | B | T1-03.01 Switch/Router | extra Kollisionsdomäne/ARP trennen, sauber |
| M03-044 | 3 | 1 | – | – | B | T1-03.02 IP | /24 → fremdes Netz, Ziel-IP bleibt, MAC des Gateways, sauber |
| M03-045 | 3 | 1 | – | – | B | T1-03.01 Switch/Router | Kollisions-/Broadcastdomäne, sauber |
| M03-046 | 3 | 2 | – | – | B | T1-03.01 Router | longest prefix /16 vor /8 nachgeprüft, sauber |
| M03-047 | 3 | 1 | – | – | B | T1-03.01 Switch/Router | 3 richtig, sauber |
| M03-048 | 0 | 2 | – | – | B | T2 Z. 1381 VLAN | Inter-VLAN-Routing, sauber |
| M03-049 | 0 | 2 | – | – | B | T2 Z. 1381 ARP | Broadcast-Request/Unicast-Reply, sauber |
| M03-050 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | 60.000 MB × 8 = 480.000 Mbit; ÷100 = 4.800 s = 1,33 h; ÷250 = 1.920 s = 0,53 h nachgerechnet, sauber |
| M03-051 | 3 | 1 | – | – | B | T1-03.02 OSI/DNS | Hotspot Schicht 7, Zonen passen zum Bild (Koordinaten = rect), sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-052 | 0 | 2 | – | – | Ä | T2 Z. 1391 VLAN | Lösung richtig (Trennung am Switch per VLAN). **Neue Fehlerklasse N (AP1-Frage verlangt AP2-Stoff):** Katalog Z. 1391 VLAN = Teil 2, Kurs Z. 269 „VLAN … AP2“; Frage steht als AP1/A2 → `pruefungsteil` AP2, `gebiet` B2 (wie M03-048). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-053 | 3 | 1 | – | – | B | T1-03.02 OSI | Kapselung Ethernet/IP/TCP/HTTPS, Bild 1 außen … 4 innen passt, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-054 | 3 | 1 | – | – | B | T1-03.03 CPU/RAM/SSD/GPU | Symptom → Bauteil, Bild 1–4 passt zu ziele, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-055 | 3 | 1 | – | – | B | T1-03.04 Kostenvergleich | 20 × 900 = 18.000; 20 × 60 × 4 = 4.800; Σ 22.800; Miete 20 × 30 × 48 = 28.800 nachgerechnet, sauber |
| M03-056 | 3 | 1 | – | – | B | T1-03.03 Ethernet/Kupfer | 100 m inkl. Patchkabel, Bild 45/120/30 m passt, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-057 | 0 | 2 | – | – | B | T2 Z. 1381 NAT/PAT | sauber (Firma mit Umlaut-Probe: „Bielefelder“ ohne Umlaut nötig) |
| M03-058 | 3 | 1 | – | – | B | T1-03.04 Amortisation | 24.000 ÷ 9.600 = 2,5 J; Distraktoren 0,4 / 3,0 / 7,5 erklärt, sauber |
| M03-059 | 3 | 1 | – | – | B | T1-03.04 Amortisation | 3 richtig, Abgrenzung TCO, sauber |
| M03-060 | 0 | 2 | – | – | B | T2 Z. 1371 ARP | ARP nach Gateway-MAC, sauber |
| M03-061 | 0 | 2 | – | – | B | T2 Z. 1381 NAT/PAT | Portweiterleitung 443, sauber |
| M03-062 | 0 | 2 | – | – | B | T2 Z. 1381 Bridge | sauber |
| M03-063 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | Trunk getaggt/Access ungetaggt wie Kurs Z. 271–273, sauber |
| M03-064 | 0 | 2 | – | – | B | T2 Z. 1381 STP | sauber |
| M03-065 | 3 | 1 | – | – | B | T1-03.02 OSI | PDU Bit/Frame/Paket/Segment, sauber |
| M03-066 | 3 | 1 | – | – | B | T1-03.01 Switch/Router | 16 − 1 = 15 PCs + Router, sauber |
| M03-067 | 0 | 2 | – | – | Ä | T2 Z. 1391 VLAN | Lösung [0,2,4] richtig. Stamm „an Port 20 ein Server; Welche Aussagen …“ – Satzzeichen → „… ein Server. Welche Aussagen …“ |
| M03-068 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | Trunk statt Access, sauber |
| M03-069 | 3 | 1 | – | – | B | T1-03.01 Router | .200 ∈ 172.16.5.128/25 → 10.0.0.4; .50 → /24 → 10.0.0.3 nachgeprüft, sauber |
| M03-070 | 0 | 2 | – | – | B | T2 Z. 1381 IP | /25: .130 und .140 in .128/25, Gateway .1 in .0/25 nachgerechnet, sauber |
| M03-071 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, Inter-VLAN nur über Schicht 3, sauber |
| M03-072 | 3 | 1 | – | – | B | T1-03.01 Switch | Lernen der Quell-MAC bei (1), (2) Port 3, (3) Fluten 1–3 nachgeprüft, sauber |
| M03-073 | 3 | 1 | – | – | B | T1-03.02 IP | ARP nach Gateway, Ziel-MAC R, Ziel-IP Server, sauber (ARP-Begriff im Distraktorkontext AP1-tauglich, Kurs Z. 245 ff.) |
| M03-074 | 3 | 1 | – | – | B | T1-03.04 TCO | A 780 + 5 × 67,584 + 150 + 25 = 1.292,92; B 940 + 183,04 + 150 + 25 − 100 = 1.198,04; Distraktoren 1.267,92/1.273,04/1.173,04 nachgerechnet, TCO mit Entsorgung (Klasse B erfüllt), sauber |
| M03-075 | 3 | 1 | – | – | B | T1-03.04 Amortisation | 36.000 ÷ 18.000 = 2 J; Distraktor 36.000 ÷ 21.000 = 20,6 Mon. nachgerechnet, sauber |
| M03-076 | 3 | 1 | – | – | B | T1-03.04 Leasing/Kauf | Kauf 12.000 + 5.400 − 3.000 = 14.400; L1 14.040 + 1.800 = 15.840; L2 11.880 + 5.400 = 17.280; Distraktor ohne Restwert 17.400 nachgerechnet, sauber |
| M03-077 | 3 | 1 | – | – | B | T1-03.02 Geräteklassen | All-in-One/Desktop/Thin Client wie Kurs Z. 431 ff., sauber |
| M03-078 | 3 | 1 | – | – | B | T1-03.03 Wirkungsgrad | 450 ÷ 0,85 = 529,4 W, ÷ 0,9 = 500 W; 29,4 W × 8.760 h × 0,30 = 77,29 €; 90 ÷ 77,29 = 1,16 J ≈ 14 Mon.; Distraktoren 18/16/7 Mon. nachgerechnet, sauber |
| M03-079 | 3 | 1 | – | – | B | T1-03.01 Topologie/Router | Ausfall Router im Stern: LAN weiter, Internet weg, APIPA für Neue, sauber (keine distraktorErklaerungen – Typ mehrfach erlaubt das) |
| M03-080 | 3 | 1 | – | – | Ä | T1-03.03 WLAN-Planung | Lösung wie Kurs Z. 574 ff. (mehrere AP, gleiche SSID, Roaming). **Satzbau Distraktor 1:** „Roaming ist dann überflüssig, weil dann nur noch …“ – doppeltes „dann“ → „…, weil nur noch ein einziger Access Point …“ (254 → 249 Zeichen, richtige 233, Fenster bleibt) |
| M03-081 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, falsches Access-VLAN, ARP-Broadcast bleibt im VLAN, sauber |
| M03-082 | 0 | 2 | – | – | B | T2 Z. 1381 Vermaschung | 8 × 7 ÷ 2 = 28; × 1.500 = 42.000 €; Distraktoren 56/36/7 erklärt, sauber |
| M03-083 | 0 | 2 | – | – | B | T2 Z. 1381 Baum | Lösung [0,1,2,5] richtig. Hinweis: erklaerungKurz „Kern-Switch → das ganze Netz“ – innerhalb einer Etage geht es weiter (Option 1 sagt es genau), kein Ä |
| M03-084 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | Hub physisch Stern/logisch Bus, Switch bleibt Stern, sauber |
| M03-085 | 0 | 2 | – | – | B | T2 Z. 1381 Verkabelung | Primär/Sekundär/Tertiär wie Kurs Z. 96–115, Patchpanel passiv, sauber |
| M03-086 | 0 | 2 | – | – | B | T2 Z. 1499 Redundanz/USV | 30 × 3 × 45 = 4.050 €, × 2 = 8.100 € gegen 1.050 € nachgerechnet, sauber |
| M03-087 | 0 | 2 | – | – | B | T2 Z. 1381 Ring | einfacher Ring offen, Doppelring umleiten, sauber |
| M03-088 | 3 | 1 | – | – | B | T1-03.02 OSI | Fehlereingrenzung wie Kurs Z. 515–518 (Port gesperrt → Schicht 4), sauber |
| M03-089 | 3 | 1 | – | – | B | T1-03.02 OSI | Switch L2/Router L3/Port L4; Distraktor Kapselung verdreht, sauber |
| M03-090 | 3 | 1 | – | – | B | T1-03.02 OSI | Zuordnung wie Kurs Z. 448/515–518 (TLS = Schicht 6), sauber |
| M03-091 | 3 | 1 | – | – | B | T1-03.02 OSI | DNS/TLS/TCP/Router/MAC wie Kurs Z. 448–524, sauber |
| M03-092 | 3 | 1 | – | – | B | T1-03.02 TCP | Sequenznummern/Neuversand wie Kurs Z. 499–505, sauber |
| M03-093 | 3 | 1 | – | – | B | T1-03.02 Protokolle | DHCP → ARP → DNS → TCP → TLS → HTTP wie Kurs Z. 524, sauber |
| M03-101 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | 4.000 × 3.000 × 3 = 36.000.000 Byte = 36 MB nachgerechnet, sauber |
| M03-102 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | 1.250 MB × 8 = 10.000 Mbit ÷ 100 s = 100 Mbit/s; Distraktoren 12,5/125/1.250 erklärt, sauber |
| M03-103 | 3 | 1 | – | – | Ä | T1-03.03 Datenmengen | 600.000 Byte = 600 KB richtig. **Distraktor 586 = 600.000 ÷ 1.024 (KiB)** – nach Kurs Z. 643–648 eine andere Einheit, aber ohne Erklärung bleibt die Falle stumm (dropdown ohne distraktorErklaerungen) → erklaerungKurz ergänzen: „… = 600 KB (dezimal, 1 KB = 1.000 Byte); 586 wäre der Wert in KiB (÷ 1.024).“ |
| M03-104 | 3 | 1 | – | – | B | T1-03.01 Netzteil | 700 W × 1,2 = 840 W nachgerechnet, sauber |
| M03-105 | 3 | 1 | – | – | Ä | T1-03.01 CPU | 16 × 2 = 32 Threads richtig (Kurs Z. 540). **Distraktorerklärung trifft den Fehler nicht:** zu „56 Threads“ steht „eine Addition oder Verwechslung“ – 56 = 16 Kerne × 3,5 GHz → „56 entsteht aus 16 Kernen × 3,5 GHz; der Takt bestimmt nicht die Zahl der Threads.“ |
| M03-106 | 3 | 1 | – | – | B | T1-03.03 RAM | Auslagerung (Swapping) wie Kurs Z. 625, sauber |
| M03-107 | 3 | 1 | – | – | B | T1-03.01 USV | sauber |
| M03-108 | 3 | 1 | – | – | B | T1-03.01 Hardware-Kenngrößen | Monitor/SSD/Netzteil/CPU/Drucker, extra Lautsprecher trennt, sauber |
| M03-109 | 3 | 1 | – | – | Ä | T1-03.03 LWL/WLAN | Paare richtig (Cat 6 10GbE ~55 m, Single-/Multimode). **Klasse Verweisziel ohne Begriff:** verweis „3.1 und 3.2, Netzwerkkomponenten und Übertragungsmedien“ – LWL (Z. 561) und WLAN-Standards (Z. 568 ff.) stehen in 3.3, in 3.2 nur die OSI-Zeile Z. 453 → verweis „Modul 03, Abschnitt 3.1 und 3.3 – Strukturierte Verkabelung, Kenngrößen und Leistungsdaten“. Hinweis: Single-/Multimode stehen in keiner Kursdatei (wie 005, kein eigenes Ä) |
| M03-110 | 3 | 1 | – | – | B | T1-03.01 Cloud | IaaS/PaaS/SaaS/DaaS richtig, extra Colocation trennt. Hinweis Stil: „Benutzer managed nichts“, „Kundenentwickler deployt“ – Denglisch, kein Ä |
| M03-111 | 3 | 1 | – | – | B | T1-03.01 ökologische Aspekte | 3 Kriterien gefordert, 3 pflicht-Gruppen passend (Kurs Z. 30, 713–714), sauber |
| M03-112 | 3 | 1 | – | – | B | T1-03.04 Angebotsvergleich | sauber |
| M03-113 | 3 | 1 | – | – | Ä | T1-03.01 virtuelle Desktops | Lösung richtig (Kurs Z. 406). **Distraktorerklärung erfindet eine Aussage:** zu Option 3 „… kann aber OPEX reduzieren und ist somit wirtschaftlicher“ – Kurs Z. 406 nennt nur „Infrastrukturkosten“, ein „somit wirtschaftlicher“ ist unbelegt und widerspricht dem Sinn der Option → „VDI braucht Server und Lizenzen und ist in der Anschaffung oft teurer; bessere Leistung folgt daraus nicht automatisch.“ |
| M03-114 | 3 | 1 | – | – | B | T1-03.02 Client-Server | sauber (Option 4 ohne Schlusspunkt – Kleinigkeit) |
| M03-115 | 3 | 1 | – | – | B | T1-03.02 Domäne | pflicht DC/AD/Richtlinien wie Kurs Z. 423, sauber |
| M03-116 | 3 | 1 | – | – | B | T1-03.03 IOPS | wie Kurs Z. 545; pflicht-Gruppe 3 (schneller/Performance) verlangt eine Bewertung über die Definition hinaus – Score fängt es (`freitext.ts:248`), kein Ä |
| M03-117 | 3 | 1 | – | – | Ä | T1-03.03 Ergonomie/Energie | Rechnung 20 W × 8 h × 250 = 40 kWh × 25 × 6 = 6.000 kWh × 0,30 = 1.800 € nachgerechnet. **Klasse M04-735 (wie 612):** gefordert „mindestens 4 Kriterien“, pflicht nur 3 Gruppen – drei Kriterien zählen schon als „richtig“ (`freitext.ts:248` allePflicht) → 4. pflicht-Gruppe [entspiegelt, matt, Blendung, Reflexion] aus Musterlösung Punkt 3 |
| M03-118 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | SVG-Text: A 20 W, B 28 W, C 35 W, D 22 W → A und D am günstigsten, sauber. Hinweis: erklaerungKurz „im Mittel 21 W“ ohne Nutzen. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-119 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 250 W × 10 h × 220 = 550 kWh × 0,35 = 192,50 € × 3 = 577,50 € nachgerechnet, sauber |
| M03-120 | 3 | 1 | – | – | B | T1-03.04 Kauf/Leasing | Kauf 1.800 + 1.250 − 360 = 2.690 €; Leasing 40 × 60 = 2.400 €; × 15 = 40.350/36.000 €, Differenz 4.350 € nachgerechnet; pflicht 2.690/2.400/Empfehlung passt zur Aufgabe, sauber |
| M03-200 | 3 | 1 | – | – | B | T1-03.01 Software | ERP/SCM/CRM als Branchensoftware wie Kurs Z. 331–334, extra Office trennt, sauber |
| M03-201 | 3 | 1 | – | – | B | T1-03.03 WLAN | 2,4 vs. 5 GHz, sauber |
| M03-202 | 3 | 1 | – | – | B | T1-03.03 WLAN-Standards | Werte wie Kurs Z. 569–572, extra 802.11g trennt, sauber |
| M03-203 | 3 | 1 | – | – | B | T1-03.03 Dateisysteme | FAT32/exFAT richtig. Hinweis: Distraktor 1 „NTFS … mit Zusatzsoftware von Macs lesbar“ – macOS liest NTFS nativ, nur Schreiben braucht Zusatzsoftware; Option ist ohnehin falsch (Autoradio), kein Ä |
| M03-204 | 3 | 1 | – | – | B | T1-03.03 Dateisysteme | Journaling/4 GB wie Kurs Z. 552–555, sauber |
| M03-205 | 3 | 1 | – | – | B | T1-03.02 OSI/Router | sauber |
| M03-206 | 3 | 1 | – | – | Ä | T1-03.03 Ergonomie | Lösung richtig (Werte wie Kurs Z. 692–703). **Fachbegriff verdreht:** Stamm „Nach der Arbeitsschutzbestimmung (ArbStättV)“ – ArbStättV ist die Arbeitsstättenverordnung → „Nach der Arbeitsstättenverordnung (ArbStättV) und …“ (Nachscan: einzige Fundstelle im Pool) |
| M03-207 | 3 | 1 | – | – | Ä | T1-03.01 Cloud SaaS | Lösung richtig. **Klasse Verweisziel ohne Begriff:** verweis „3.1 – Cloud-Service-Modelle und Lengerich-Fallbeispiel“ – ein Lengerich-Fallbeispiel gibt es im Kurs nicht (`grep -n Lengerich` 0 Treffer) → „Modul 03, Abschnitt 3.1 – Cloudlösungen“. Hinweis: „Email“ → „E-Mail“ (Option 3, Erklärungen) gleich mitziehen |
| M03-208 | 3 | 1 | – | – | B | T1-03.01 Software CRM | sauber |
| M03-209 | 3 | 1 | – | – | B | T1-03.01 Software ERP | wie Kurs Z. 332, sauber |
| M03-210 | 3 | 1 | – | – | B | T1-03.01 Software | sauber |
| M03-211 | 3 | 1 | – | – | B | T1-03.02 Kommunikationssysteme | Richtwerte wie Kurs Z. 416, sauber |
| M03-212 | 3 | 1 | – | – | B | T1-03.02 Kommunikationssysteme | 50 ÷ 2,5 = 20-fach, 400 > 150 ms, sauber |
| M03-213 | 3 | 1 | – | – | B | T1-03.02 Kommunikationssysteme | sauber |
| M03-214 | 3 | 1 | – | – | B | T1-03.03 Dateisysteme | exFAT ohne Rechte/Journaling wie Kurs Z. 552, sauber |
| M03-215 | 3 | 1 | – | – | B | T1-03.03 UEFI | Secure Boot wie Kurs Z. 535, sauber |
| M03-216 | 3 | 1 | – | – | B | T1-03.03 UEFI | wie Kurs Z. 535, sauber |
| M03-217 | 3 | 1 | – | – | B | T1-03.03 BIOS/UEFI | BIOS/UEFI/Secure Boot/Hyperthreading wie Kurs Z. 535/540, extra CMOS-Knopfzelle/Mehrprozessor trennen, sauber |
| M03-218 | 3 | 1 | – | – | B | T1-03.01 Sensoren | Kriterien wörtlich Kurs Z. 57 (Kommunikation, Messgenauigkeit, Batterie), sauber |
| M03-219 | 3 | 1 | – | – | B | T1-03.01 Sensoren/Aktoren | sauber |
| M03-220 | 3 | 1 | – | – | B | T1-03.01 Sensoren/Aktoren | sauber |
| M03-221 | 3 | 1 | – | – | B | T1-03.02 mobile Geräte | Tablet wie Kurs Z. 429, Distraktorerklärungen treffen, sauber |
| M03-222 | 3 | 1 | – | – | B | T1-03.02 mobile Geräte | Kriterien wie Kurs Z. 427, sauber |
| M03-223 | 3 | 1 | – | – | B | T1-03.02 mobile Geräte | extra Server trennt, sauber |
| M03-224 | 3 | 1 | – | – | B | T1-03.04 Finanzierungskosten | 10.000 × 5 % × 2 = 1.000; 11.000 nachgerechnet; Distraktoren 500 (1 Jahr), 2.000, 100. Hinweis: einfache Zinsen (Kurs Z. 778 ohne Zinseszins); bei aufgelaufenen Zinsen wären es 1.025 € – Stamm „Zinsen pro Jahr“ trägt es, kein Ä |
| M03-225 | 3 | 1 | – | – | B | T1-03.04 Kostenvergleich | sauber |
| M03-226 | 3 | 1 | – | – | B | T1-03.04 Kostenvergleich | 12.500 × 4 % × 3 = 1.500; 12.500 + 1.500 + 3.000 − 2.500 = 14.500; 420 × 36 = 15.120; Δ 620 nachgerechnet; pflicht 3 Zahlen, Empfehlung über Score/kür, sauber (Zinsen-Hinweis wie 224) |
| M03-227 | 3 | 1 | – | – | B | T1-03.02 Geräteklassen | Thin Client/Terminalserver wie Kurs Z. 431 ff., sauber |
| M03-228 | 3 | 1 | – | – | B | T1-03.01 virtuelle Desktops | Nachteile Netz-/Serverabhängigkeit und Rechenleistung, Distraktoren treffen, sauber |
| M03-229 | 3 | 1 | – | – | B | T1-03.02 Geräteklassen | extra Server/Notebook trennen, sauber |
| M03-230 | 3 | 1 | – | – | B | T1-03.03 Barrierefreiheit | sauber |
| M03-231 | 3 | 1 | – | – | B | T1-03.03 Barrierefreiheit | sauber |
| M03-232 | 3 | 1 | – | – | B | T1-03.03 Barrierefreiheit | sauber |
| M03-301 | 3 | 1 | – | – | Ä | T1-03.03 Leistung | 24 V × 0,5 A = 12 W richtig. **Distraktorerklärung trifft den Fehler nicht (wie 105):** zu „48 W“ steht „das Doppelte der korrekten Leistung“ – 48 = 24 V ÷ 0,5 A → „48 W entsteht aus 24 V ÷ 0,5 A – geteilt statt multipliziert; richtig ist P = U × I.“ Hinweis: erklaerungKurz „x“ statt „×“ |
| M03-302 | 3 | 1 | – | – | B | T1-03.03 Leistung | 12 W ÷ 5 V = 2,4 A nachgerechnet; Distraktoren 0,5 (alter Strom), 0,42 (U ÷ P), 2,0. Hinweis: „24V-Netzteil“ → „24-V-Netzteil“, kein Ä |
| M03-303 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 1.000 W × 6 h × 240 = 1.440 kWh × 0,32 = 460,80 € nachgerechnet; Distraktoren 384 (5 h), 552,96 (× 1,2), 1.440 (kWh als €), sauber |
| M03-304 | 3 | 1 | – | – | Ä | T1-03.03 Wirkungsgrad | 500 ÷ 0,9 = 555,56 ≈ 556 W richtig; Distraktoren 450 (× 0,9), 500, 610. **Satzbau:** erklaerungKurz „Mit Wirkungsgrad η = 90 % wird die Formel P_in = … = 555,56 W.“ (Satz ohne Aussage) → „Eingangsleistung P_in = P_out ÷ η = 500 W ÷ 0,90 = 555,56 W ≈ 556 W.“ |
| M03-305 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | 3 GB × 8.000 = 24.000 Mbit ÷ 100 = 240 s nachgerechnet; Distraktoren 30 (ohne × 8), 300, 2.400, sauber |
| M03-306 | 3 | 1 | – | – | Ä | T1-03.03 Datenmengen | 45 × 8 GB = 360 GB richtig. **Distraktorerklärungen rechnen falsch (Klasse 105):** „270 = 8 GB × 30 Tage“ (= 240), „540 = 8 GB × 60 Tage“ (= 480), „320 ist keine korrekte Multiplikation“ (= 8 × 40) → Optionen 240/320/360/480 GB mit Erklärungen „8 GB × 30 Tage“, „8 GB × 40 Tage“, „8 GB × 60 Tage“ (gleich lang, kein Längen-Tell). Hinweis: verweis „Speicherplanung und Datenmengen“ – Begriff nicht im Kurs, Datenmengen Z. 641 ff. trägt es |
| M03-307 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | sauber |
| M03-308 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | 50 × 15 = 750 MB × 8 = 6.000 Mbit ÷ 3.600 = 1,67 Mbit/s nachgerechnet; Distraktoren 0,21 (ohne × 8), 12,50 (÷ 60), 100, sauber |
| M03-309 | 3 | 1 | – | – | B | T1-03.01 Netzwerkkomponenten | extra Medienkonverter trennt, sauber. Hinweis: erklaerungKurz ohne Inhalt („spezialisierte Aufgaben“) |
| M03-310 | 3 | 1 | – | – | Ä | T1-03.03 LWL/Ethernet | Paare richtig. **Klasse Verweisziel ohne Begriff (wie 109):** verweis „3.1 und 3.2, Übertragungsmedien“ – LWL Kurs Z. 561 und Ethernet-Raten Z. 564 stehen in 3.3 → „Modul 03, Abschnitt 3.1 und 3.3 – Strukturierte Verkabelung, Kenngrößen und Leistungsdaten“. Hinweis: Cat 5e/6/7 stehen in keiner Kursdatei (`grep -n "Cat"` 0); Cat 6 „bessere Schirmung“ – Cat 6 ist nicht zwingend geschirmt (U/UTP üblich), kein eigenes Ä |
| M03-311 | 3 | 1 | – | – | Ä | T1-03.04 Wertschöpfung | **Klasse M (zu weit), bekannter Kandidat:** Lücke 4 „Zusätzlich unterstützen ___ diesen Prozess“ nimmt „IT“, „Personal“, „Verwaltung“ – je ein Beispiel statt des Oberbegriffs (Spickzettel Z. 83) → akzeptiert [„Unterstützungsprozesse“, „Unterstützungsprozess“, „Supportprozesse“]. Lücke 1–3 sauber. Kurs: siehe K2 |
| M03-312 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Reihenfolge eindeutig (Beschaffung → Lagerung → Produktion → Prüfung → Absatz), sauber. Hinweis: Du-Form „Bringe“ (auch 313/314) – Pool sonst „Sie“; Kurs siehe K2 |
| M03-313 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Felder 1–3 Kern, 4 IT, 5 Personal, extra Verwaltung; Stamm macht 4/5 eindeutig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-314 | 3 | 1 | – | – | Ä | T1-03.04 Wertschöpfung | 250 − 150 = 100; 180 − 120 = 60; 90 − 50 = 40; Σ 520/320/200 nachgerechnet. **Bekannter Kandidat bestätigt:** erklaerungLang „(kontrollrechnung: 520.000-320.000 = 200.000 EUR)“ → „(Kontrollrechnung: 520.000 − 320.000 = 200.000 EUR)“ (Großschreibung, Minuszeichen auch in den übrigen Termen) |
| M03-315 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | 35 − 20 = 15; (35 + 10) = 45, 60 − 45 = 15; (60 + 15) = 75, 100 − 75 = 25 nachgerechnet, sauber |
| M03-316 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Bausteine Jahresabschluss/Betriebsausflug trennen, sauber. Hinweis: Du-Form „Setze“; Kurs siehe K2 |
| M03-317 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | 22.000 − 15.000 = 7.000 wie Kurs Z. 899–900, pflicht 3 passt zur Aufgabe, sauber |
| M03-401 | 3 | 1 | – | – | B | T1-03.02 OSI | Ethernet/MAC/Switch L2, IP/Router L3, sauber. Hinweis: „IP-Protokoll“ (Tautologie) |
| M03-436 | 3 | 1 | – | – | B | T1-03.02 TCP | SYN → SYN-ACK → ACK → Daten wie Kurs Z. 499–505, sauber |
| M03-461 | 3 | 1 | – | – | B | T1-03.02 OSI | sauber |
| M03-462 | 3 | 1 | – | – | B | T1-03.01 CPU/Cache/SSD | IOPS wie Kurs Z. 545, sauber |
| M03-471 | 3 | 1 | – | – | B | T1-03.01 Router | SVG-Text Internet/Router/Switch/PC 1–3, Zonen Router/Switch/PC 2 passen, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-472 | 3 | 1 | – | – | B | T1-03.02 OSI | 7 Zonen, Schicht 3 richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-483 | 3 | 1 | – | – | B | T1-03.01 Switch | SVG-Text Switch zentral mit PC 1–3/Server/Drucker, Lösung und Erklärungen passen, sauber. Hinweis Klasse N: Topologien sind Katalog Teil 2 (Z. 1381) – wie 079 als AP1 belassen, beim Nachscan mit entscheiden. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-484 | 3 | 1 | – | – | B | T1-03.01 CPU/Speicher | L1 Cache / RAM / Festplatte eindeutig (Register als Distraktor in Lücke 2 ist kleiner und schneller als L1 – trennt), SVG-Text 1–3 schnell/klein … langsam/groß passt. Hinweis: verweis „CPU und Speicherhierarchie“ – „Speicherhierarchie“ nicht im Kurs, Cache steht Z. 35 (3.1) und Z. 541 (3.3), Begriff da, kein Ä. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-501 | 3 | 1 | – | – | B | T1-03.02 Protokolle | HTTPS 443 wie Kurs Z. 469/511, sauber |
| M03-502 | 3 | 1 | – | – | B | T1-03.02 OSI | TCP in Schicht-3-Zeile, übrige Zeilen richtig, sauber |
| M03-531 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | W ÷ 1.000 × h × 365 × Preis; Schritte und Formeln nachgeprüft, sauber |
| M03-532 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | mb × 8 ÷ Bandbreite ÷ 60; Anzeige {mb/1000\|1} GB = 0,5–3,0 GB passt zu Schritt 1 (1 GB = 1.000 MB), sauber |
| M03-533 | 3 | 1 | – | – | Ä | T1-03.03 Datenmengen | Rechnung tagesMB × redundanz × tage ÷ 1.000 richtig. **Klasse N (AP1-Frage mit AP2-Stoff):** „{redundanz}-fache Datenredundanz (RAID-Lösung)“ – RAID ist Teil 2 (Katalog Z. 35, Kurs Z. 10 „Absolute Tabus: RAID“), zudem ist RAID kein Backup und 3-/4-fache RAID-Redundanz unüblich → „Jede Sicherung wird {redundanz}-fach an getrennten Orten abgelegt“, Schritt 1 „(tägliche Menge × Zahl der Kopien)“ |
| M03-541 | 3 | 1 | – | – | Ä | T1-03.04 TCO | Rechnung richtig. **Klasse B (TCO ohne Entsorgung):** erklaerungKurz „TCO = Anschaffung + (jährliche Kosten × Jahre) - Restwert. Die TCO umfasst ALLE Kostenfaktoren“ – Kurs Z. 854–858 zählt Entsorgung dazu → „TCO = Anschaffung + Betriebskosten über die Nutzungsdauer + Entsorgung − Restwert (Entsorgungskosten sind hier nicht angegeben).“; Minuszeichen „−“ statt „-“ auch in Schritt 3 |
| M03-544 | 3 | 1 | – | – | B | T1-03.03 Wirkungsgrad | last × η ÷ 100; Verlust; Verlust ÷ last × 100 nachgeprüft; {s3} in erklaerungKurz wird gefüllt (`rechenaufgabe.ts:141/192`), sauber. Hinweis: „-“ statt „−“ im Text |
| M03-561 | 3 | 1 | – | – | B | T1-03.02 OSI | Schichtnamen und Merksatz wie Kurs Z. 933, sauber. Hinweis: Schlusszeichen „\"“ statt „“ “ nach dem Merksatz. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-562 | 3 | 1 | – | – | B | T1-03.01 Switch | Switch/Client/Server/Drucker, extra Router trennt; SVG nur Ziffern 1–4 – Zuordnung erst im Rendern prüfbar. Hinweis Klasse N: Stern-Topologie (Katalog Teil 2 Z. 1381) wie 483/079. Gerendert 01.12.: 1 Mitte = Switch, 2 Monitor = Client-PC, 3 Tower = Server, 4 = Drucker – Zuordnung passt. |
| M03-601 | 3 | 1 | – | – | B | T1-03.01 Cloud | A IaaS, B PaaS, C SaaS wie Kurs Z. 346 ff., Distraktorerklärungen treffen, sauber |
| M03-602 | 3 | 1 | – | – | B | T1-03.01 Virtualisierung | Typ 1/Typ 2 wie Kurs Z. 379, extra Container trennt, sauber |
| M03-603 | 3 | 1 | – | – | Ä | T1-03.01 Virtualisierung | Musterlösung richtig (Kurs Z. 392–401: VM gewinnt bei Isolation, Altsoftware **und dauerhaft hoher Last**). **Klasse M04-735 (strenge Richtung):** der Stamm betont hohe Last („hoher Durchsatz, tausende Prozesse“), der passende Grund „Ressourcen fest zuteilbar“ steht nur in kür; pflicht verlangt [Isolation …] UND [Kompatibilität, Treiber, Legacy, ältere Software] – wer „feste Ressourcen, Container bremsen sich unter Last“ + „Isolation“ schreibt, ist nur über den Score richtig (`freitext.ts:248`) → pflicht-Gruppe 2 erweitern um [„Ressourcen“, „fest zuteil“, „zugewiesen“, „Last“] oder als dritte Wahlgruppe nicht pflicht |
| M03-604 | 3 | 1 | – | – | B | T1-03.01 Cloud | CapEx privat + OpEx public, Distraktorerklärungen treffen, sauber. Hinweis: **Public/Private/Hybrid Cloud steht in keiner Kursdatei** (`grep -n -i "hybrid.cloud\|public cloud\|private cloud" 0*_*.md 99_*.md` = 0) – Verweisziel 3.1 ohne Begriff, siehe K3; Stamm „Welches Kostenmodell und Sicherheitsansatz charakterisiert“ → „welcher … charakterisieren“ (Kleinigkeit) |
| M03-605 | 3 | 1 | – | – | B | T1-03.03 Dateisysteme | 4 GB wie Kurs Z. 552–555, sauber |
| M03-606 | 3 | 1 | – | – | Ä | T1-03.03 Dateisysteme | NTFS richtig (erfüllt 1, 2, 4; exFAT nur 3, 4). **Distraktorerklärung nennt falsche Anforderungen:** zu FAT32 „erfüllt Anforderungen 2, 3 nicht (kein Journaling, max 4 GB)“ – FAT32 erfüllt 3 (Kompatibilität), verfehlt 1, 2 und 4 → „FAT32 erfüllt die Anforderungen 1, 2 und 4 nicht (keine Rechte, kein Journaling, Dateien nur bis 4 GB).“ Hinweis: Option 1 „Schreib-Kompatibilität muss unterstützt werden“ holprig |
| M03-607 | 3 | 1 | – | – | B | T1-03.03 Dateisysteme | [0,1,2] richtig, ext4 wie Kurs Z. 555, Distraktorerklärungen treffen, sauber. Hinweis: Partitionieren steht nur in Kurs 04 Z. 70–71 (nur Distraktor, kein Ä) |
| M03-608 | 3 | 1 | – | – | Ä | T1-03.03 Filesysteme | Inhalt und pflicht sauber. **Klasse Verweisziel ohne Begriff:** verweis „3.3 – … Partitionieren vs Formatieren“ – Partitionieren/Formatieren steht in Kurs 03 nicht, nur in Kurs 04 Z. 70–71 (4.1 „Installation und Einrichtung von Systemen“) → verweis „Modul 04, Abschnitt 4.1 – Installation und Einrichtung von Systemen“ |
| M03-609 | 3 | 1 | – | – | Ä | T1-03.03 Ergonomie | Lösung richtig, Werte wie Kurs Z. 692–703. **Alternde Namen:** verweis „Bildschirmarbeitsplatz nach BildschArbV“ – die Bildschirmarbeitsverordnung ist seit 2016 in der ArbStättV (Anhang 6) aufgegangen, Stamm sagt es richtig → verweis „Modul 03, Abschnitt 3.3 – Ergonomie am Bildschirmarbeitsplatz (ArbStättV Anhang 6)“ (Nachscan `BildschArbV`: 2 Fundstellen, 609/610). Hinweis: Bereiche „50−70 cm“ mit Minuszeichen statt Halbgeviertstrich |
| M03-610 | 3 | 1 | – | – | Ä | T1-03.03 Ergonomie | Paare richtig, extra trennt. **Alternde Namen wie 609:** verweis „…; BildschArbV“ → „Modul 03, Abschnitt 3.3 – Ergonomie am Bildschirmarbeitsplatz (ArbStättV Anhang 6)“; dabei „Höhenverstellbar Tisch/Stuhl“ → „Höhenverstellbarer Tisch und Stuhl“, „(Accommodation); zu nah = Myopie-Reiz“ → „(Akkommodation); zu nah strengt an“ |
| M03-611 | 3 | 1 | – | – | B | T1-03.03 Barrierefreiheit | Kontrast/Screenreader/Tastatur eindeutig („Große Schriftgröße“ trennt Blinde von Sehbehinderten), sauber |
| M03-612 | 3 | 1 | – | – | Ä | T1-03.03 Barrierefreiheit | Musterlösung wie Kurs Z. 665–669. **Bekannter Kandidat bestätigt, Klasse M04-735 milde Richtung (wie 117):** gefordert „mindestens vier Maßnahmen“, pflicht nur 3 Gruppen (Screenreader, Lupe, Tastatur/Trackball) – drei Maßnahmen zählen schon als „richtig“ (`freitext.ts:248` allePflicht) → 4. pflicht-Gruppe [„Kontrast“, „dunkle“, „Armstütze“, „größerer Bildschirm“, „Auflösung“] (Kurs Z. 667–668), „Kontrast“ dafür aus kür. Hinweis: „200−300%“ Minuszeichen, „blaulichtsperrende Brille“ ohne Bezug zur Sehschärfe |
| M03-613 | 3 | 1 | – | – | Ä | T1-03.03 WLAN-Standards | Lösung richtig. **Bestand widerspricht sich selbst:** Distraktorerklärung 3 „802.11a, ac, ax arbeiten im 5 GHz (ax auch 6 GHz)“ – erklaerungKurz derselben Frage: „Wi-Fi 6 (802.11ax) = 2,4/5 GHz – 6 GHz erst mit Wi-Fi 6E“; 802.11n fehlt → „802.11b/g nutzen nur 2,4 GHz, 802.11a/ac nur 5 GHz, 802.11n und ax beide Bänder; 6 GHz erst mit Wi-Fi 6E.“ |
| M03-614 | 3 | 1 | – | – | B | T1-03.03 WLAN | größere Reichweite / mehr APs wie Kurs Z. 576, sauber |
| M03-615 | 3 | 1 | – | – | B | T1-03.03 WLAN | [0–3] richtig (1/6/11 = 25 MHz Mittenabstand, Kanal 14 Japan), Distraktor 4 (11n max. 40 MHz) erklärt, sauber. Hinweis: erklaerungKurz „80-MHz-Kanäle riskieren Interferenz“ – 11n kann gar keine 80 MHz |
| M03-616 | 3 | 1 | – | – | Ä | T1-03.03 WLAN-Planung | pflicht passt. **Musterlösung rechnet und plant falsch:** „bei 50 m Diagonale“ – √(50² + 30²) = 58,3 m; „AP1 und AP2 an gegenüberliegenden Ecken (z. B. 35 m Abstand)“ – gegenüberliegende Ecken liegen 58 m auseinander, und in der Ecke strahlt ein AP zur Hälfte nach außen; Punkt (2) „One-Channel-SSID-Übergang → Voice-Dropouts“ ohne Aussage → „bei rund 58 m Diagonale (√(50² + 30²))“, „je ein AP mittig in jeder Gebäudehälfte (ca. 25 m Abstand)“, Punkt (2) streichen; Kanäle 5 GHz nur „36–48“ (149–165 in DE nicht frei nutzbar, angenommen – vor Umsetzung messen) |
| M03-617 | 3 | 1 | – | – | B | T1-03.03 Hardwareplanung | 1.850 − 1.600 = 250 €, 250 ÷ 1.600 = 15,6 % ≈ 16 % nachgerechnet; pflicht Budget/RAM/VRAM/Anforderungen passt zu 4.1, alternative Entscheidung zugelassen, sauber |
| M03-618 | 3 | 1 | – | – | Ä | T1-03.03 SATA/NVMe | Musterlösung wie Kurs Z. 605–613. **Klasse M04-735 strenge Richtung:** 4.2 bewertet „Schnittstelle 1 Punkt, Leistungsfähigkeit 1 Punkt“, pflicht-Gruppe 3 [AHCI] verlangt den „Zusatz“ (Protokoll) – eine volle 2-Punkte-Antwort (PCIe, 550 MB/s) ist nur über den Score richtig → [„AHCI“, …] nach kür (oder Zusatz streichen) |
| M03-619 | 3 | 1 | – | – | Ä | T1-03.03 Engpässe | Musterlösung wie Kurs Z. 625. **Klasse M04-735 strenge Richtung:** „zwei Paare genügen“ und „Ebenfalls richtig: VRAM, Massenspeicher, Überhitzung“ – pflicht verlangt aber alle drei RAM-Gruppen [RAM] [Auslagerung] [aufrüsten]; die zugelassene Antwort „VRAM → Grafikkarte, SATA → NVMe“ trifft keine pflicht-Gruppe → pflicht [„Arbeitsspeicher“, „RAM“, „VRAM“, „Grafikspeicher“, „Datenträger“, „SSD“], [„aufrüsten“, „erweitern“, „ersetzen“, „NVMe“, „Grafikkarte“], „Auslagerung“ nach kür |
| M03-620 | 3 | 1 | – | – | B | T1-03.01 Netzteil | pflicht Absturz/Lastspitzen/Netzteil passt zu „warum + zwei Probleme“, Reserve 20–30 % wie Kurs, sauber |
| M03-621 | 3 | 1 | – | – | B | T1-03.03 Hardwareplanung | X im Budget (1.540 €) mit 32 GB/12 GB VRAM/NVMe, Distraktorerklärungen treffen, sauber. Hinweis: Erklärung 3 ohne „Falsch:“ (Stil uneinheitlich) |
| M03-622 | 3 | 1 | – | – | B | T1-03.03 Hardwareplanung | 1.850 − 1.600 = 250 € nachgerechnet, w/w/f/f richtig, sauber |
| M03-623 | 3 | 1 | – | – | B | T1-03.03 SATA/NVMe | Werte wie Kurs Z. 605–613 (AHCI 1 × 32, 65.535 Queues), sauber |
| M03-624 | 3 | 1 | – | – | B | T1-03.03 SATA/NVMe | Hyper-V-Host (parallele Zugriffe) richtig, sauber. Hinweis: Option 3 „…, sonst nichts“ wirkt als Längenpolster |
| M03-625 | 3 | 1 | – | – | B | T1-03.03 Engpässe | Task-Manager-Werte → RAM/VRAM/Datenträger, CPU 35 % kein Engpass, wie Kurs Z. 625, sauber |
| M03-626 | 3 | 1 | – | – | B | T1-03.01 Netzteil | 300 + 200 = 500 W > 450 W nachgerechnet, Distraktorerklärungen treffen, sauber |
| M03-627 | 3 | 1 | – | – | B | T1-03.04 Angebotsvergleich | 1.850 − 1.600 = 250 €, Schritt 2 RAM + VRAM + Netzteil, sauber |
| M03-628 | 3 | 1 | – | – | B | T1-03.03 Netzteil/Gütesiegel | 125 + 220 + 50 + 10 + 10 + 15 = 430 W × 1,3 = 559 W → 650 W; feedback 2/3 rechnen richtig; 80 PLUS = Wirkungsgrad, sauber |
| M03-629 | 3 | 1 | – | – | B | T1-03.01 Netzteil | 170 + 285 + 60 + 16 + 20 = 551 W × 1,25 = 688,75 ≈ 689 W → 750 W; Erklärungen 551/689 nachgerechnet, sauber |
| M03-630 | 3 | 1 | – | – | B | T1-03.01 CPU | SMT/Hyper-Threading 12 → 24 wie Kurs Z. 540, sauber |
| M03-631 | 3 | 1 | – | – | B | T1-03.01 CPU/RAM/GPU | M.2 Bauform, DDR4/DDR5 nicht steckkompatibel, PCIe-Verdopplung je Lane wörtlich Kurs Z. 603/617/618; mehr Kerne nur bei Parallelität, sauber |
| M03-632 | 3 | 1 | – | – | B | T1-03.03 Engpässe | Definition wörtlich Kurs Z. 620, Distraktorerklärungen treffen, sauber |
| M03-701 | 3 | 1 | – | – | B | T1-03.01 Mainboard | SVG-Text CPU-Sockel/DIMM/PCIe/SATA/ATX, Zone DIMM (160/30/76×110) deckt die 4 Slots x 165–229, y 35–135, Fehlzonen = rects, sauber. Hinweis: Bild beschriftet „DIMM-Steckplätze“ selbst – Frage prüft nur RAM = DIMM. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-702 | 3 | 1 | – | – | B | T1-03.01 Switch/SPOF | SVG-Text Server/Switch/PC 1–4, Zonen = rects, SPOF wie Kurs Z. 927, sauber. Hinweis Klasse N: Stern-Topologie als AP1 (wie 079/483/562). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-703 | 3 | 1 | – | – | B | T1-03.02 OSI | 7 Schichten im SVG, Zone Schicht 4, TCP/UDP/Ports wie Kurs 3.2, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-704 | 2 | 2 | – | – | B | T1-03.01 USV | SVG-Text USV/Server/Switch/NAS/Laserdrucker, Zonen = rects, Lösung fachlich richtig. Hinweis **Verweisziel ohne Begriff:** „Laserdrucker“/Anlaufstrom steht in keiner Kursdatei (`grep -n -i laserdrucker 0*_*.md 99_*.md` = 0), USV-Konzept Kurs Z. 212–219 → Kurs-Vorschlag K4 (ein Satz „Laserdrucker nicht an die USV – Fixiereinheit zieht hohe Anlaufströme“ in Z. 212 ff.). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-705 | 3 | 1 | – | – | B | T1-03.01 Mainboard | Begriffe wie Kurs Z. 38, extra ATX-Netzteil/VGA trennen; SVG trägt nur Ziffern 1–4 – Zuordnung erst im Rendern prüfbar. Gerendert 01.12.: 1 großes Quadrat = CPU-Sockel, 2 vier Riegel = RAM, 3 langer Schlitz = PCIe x16, 4 kleine Blöcke = SATA – passt. |
| M03-706 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | **Klasse N umgesetzt (E091 Punkt 2): AP2/B2, Topologie-Vergleich.** Stern/Bus/Ring, extra Mesh/Baum; SVG nur Ziffern 1–3 – im Rendern prüfen. Hinweis Klasse N: Topologien Katalog Teil 2 (wie 702). Gerendert 01.12.: 1 Stern (Mittelknoten), 2 Bus, 3 Ring – passt. |
| M03-707 | 3 | 1 | – | – | B | T1-03.03 Ergonomie | Werte wie Kurs Z. 692–703, extra 20–30 cm/über Augenhöhe trennen; SVG nur Ziffern 1–4 (Reihenfolge 1, 3, 2, 4 im Quelltext) – Zuordnung im Rendern prüfen. Gerendert 01.12.: 1 Linie Auge → Monitor (Sehabstand), 2 Ellenbogen, 3 Bildschirmoberkante, 4 Knie – passt. |
| M03-708 | 3 | 1 | – | – | B | T1-03.03 Ergonomie | [0,1,3,5] richtig wie Kurs Z. 692–703, Distraktorerklärungen treffen, sauber |
| M03-709 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | 8 × 10¹² ÷ 2⁴⁰ = 7,276 ≈ 7,28 TiB < 7,4 < 7,5 nachgerechnet; Distraktor 4 „8,8 TiB“ = 8 × 1,0995 (multipliziert statt geteilt), Erklärung trifft; Präfixe wie Kurs Z. 641–651, sauber |
| M03-710 | 3 | 1 | – | – | B | T1-03.04 fixe/variable Kosten | wie Kurs Z. 772–774, Distraktorerklärungen treffen, sauber |
| M03-711 | 3 | 1 | – | – | B | T1-03.04 fixe/variable Kosten | [0,1,3] richtig wie Kurs Z. 772–774, sauber |
| M03-712 | 3 | 1 | – | – | B | T1-03.04 Angebotsvergleich | Lösung richtig, Distraktorerklärungen treffen, sauber. Hinweis **Verweisziel ohne Begriff:** „Break-even“ steht in keiner Kursdatei (`grep -n -i "break-even" 0*_*.md 99_*.md` = 0), wie 715 |
| M03-713 | 3 | 1 | – | – | B | T1-03.04 Pay-per-Use | wie Kurs Z. 772/787, Distraktoren Kauf/Abo/Open Source treffen, sauber |
| M03-714 | 3 | 1 | – | – | B | T1-03.04 Pay-per-Use | [0,1,3] richtig wie Kurs Z. 787 (Kosten niedrig–hoch, keine Anfangsinvestition), sauber |
| M03-715 | 3 | 1 | – | – | B | T1-03.04 Kostenvergleich | 4.800 ÷ 0,25 = 19.200; Distraktoren 1.200 (÷ 4), 12.000 (÷ 0,40), 24.000 (÷ 0,20) nachgerechnet, Längenausnahme (Nutzer-Entscheid 27./28.07.), sauber. Hinweis: verweis „(Angebotsvergleich, Break-even)“ – Break-even nicht im Kurs (wie 712) |
| M03-716 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Definition wie Kurs Z. 894–902, Distraktoren Umsatz/Investition/Jahresüberschuss treffen, sauber |
| M03-717 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | 900.000 − 540.000 = 360.000; Distraktoren 540.000/900.000/1.440.000 (Addition) erklärt, sauber |
| M03-720 | 3 | 1 | – | – | B | T1-03.03 Präfixe | wie Kurs Z. 641–651, Distraktorerklärungen treffen, sauber |
| M03-721 | 3 | 1 | – | – | B | T1-03.03 Präfixe | 10¹² ÷ 2³⁰ = 931,3 GiB nachgerechnet wie Kurs Z. 658, Distraktorerklärungen treffen, sauber |
| M03-722 | 3 | 1 | – | – | B | T1-03.03 Präfixe | 1.024 / 1.000 / Gibi / Tebi wie Kurs Z. 641–651, sauber |
| M03-723 | 3 | 1 | – | – | Ä | T1-03.03 Präfixe | 500 × 10⁹ ÷ 2³⁰ = 465,7 GiB richtig. **Einheiten-Falle ohne Erklärung (wie 103):** Distraktor 488 = 500 × 10⁹ ÷ 1.024 ÷ 10⁶ (nur einmal durch 1.024 geteilt), dropdown ohne distraktorErklaerungen → erklaerungKurz ergänzen: „488 entstünde, wenn man nur einmal durch 1.024 teilt; richtig ist ÷ 2³⁰ = 1.073.741.824.“ (416 ohne erkennbaren Rechenweg, bleibt) |
| M03-724 | 3 | 1 | – | – | B | T1-03.03 Präfixe | Zweierpotenzen nachgerechnet, extra 10⁶ trennt, sauber |
| M03-725 | 3 | 1 | – | – | B | T1-03.03 Präfixe | [0–3] richtig: 2³⁰ Bit, Übertragungsraten dezimal, 64 × 10⁹ ÷ 2³⁰ = 59,6 GiB, 1 MB = 8 Mbit nachgerechnet; Distraktorerklärungen treffen, sauber |
| M03-726 | 3 | 1 | – | – | B | T1-03.03 Präfixe | tb × 10¹² ÷ 2³⁰, dezimalen 1, {s3\|1} wird gefüllt, sauber |
| M03-727 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | mb × 10⁶ × 8 ÷ 10⁶ = mb × 8, sauber |
| M03-728 | 3 | 1 | – | – | B | T1-03.03 Präfixe | 2³⁰ ÷ 10⁹ = 1,0737 → „rund 7,4 % größer“ nachgerechnet, sauber |
| M03-741 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Definition wie Kurs Z. 894–902, Distraktorerklärungen treffen, sauber |
| M03-742 | 3 | 1 | – | – | B | T1-03.04 Wertschöpfung | Lösung richtig (Outsourcing senkt Wertschöpfungstiefe), Distraktorerklärungen treffen, sauber. Hinweis **Verweisziel ohne Begriff:** „Wertschöpfungstiefe“/„Outsourcing“ in keiner Kursdatei (`grep -n -i "wertschöpfungstiefe\|outsourc" 0*_*.md 99_*.md` = 0) → beim Kurs-Absatz K2 (Wertschöpfungskette 3.4) einen Satz Wertschöpfungstiefe/Make or Buy mitnehmen |
| M03-743 | 3 | 1 | – | – | Ä | T1-03.04 Wertschöpfung | **Bekannter Kandidat bestätigt:** erklaerungLang „meist kaufmännisch gefragt (FK03)“ – internes Kürzel ohne Bedeutung für den Lerner (`grep -rn "FK0[0-9]" pool/ 0*_*.md 99_*.md` = nur diese Stelle) → „(FK03)“ streichen. **Zusätzlich Klasse M04-735 strenge Richtung (wie 619):** gefordert „zwei Kriterien“, Musterlösung lässt ausdrücklich „Qualität, Abhängigkeit, Datenschutz, Kapazitäten“ zu – pflicht verlangt aber [Kosten …] UND [Kernkompetenz …]; „Qualität + Abhängigkeit“ ist nur über den Score richtig (`freitext.ts:248`) → pflicht 2 und 3 zu einer Gruppe [„Kosten“, „günstiger“, „wirtschaftlich“, „Kernkompetenz“, „Know-how“, „Qualität“, „Abhängigkeit“, „Datenschutz“, „Kapazität“] zusammenlegen. **Fachlich:** Musterlösung „(nach Porter) … primäre Aktivitäten (z. B. Beschaffung/Eingangslogistik …)“ – bei Porter ist Beschaffung eine unterstützende Aktivität; Spickzettel Z. 83 zählt Beschaffung zu den Kernprozessen → „(nach Porter)“ streichen und „Beschaffung, Produktion, Absatz“ wie Spickzettel/K2 |
| M03-744 | 3 | 1 | – | – | B | T1-03.03 Hardwareplanung | GPU/RAM/SSD wie Kurs Z. 591–639, Distraktorerklärungen treffen, sauber |
| M03-745 | 3 | 1 | – | – | B | T1-03.01 Netzwerkkomponenten | [0,1,2] richtig (Cat 6a 10 Gbit/s 100 m, PoE wie Kurs Z. 63, Switch L2, Repeater L1 wie Z. 476), Distraktorerklärungen treffen, sauber. Hinweis: Cat 6a in keiner Kursdatei (wie 310) |
| M03-746 | 3 | 1 | – | – | B | T1-03.01 Peripherie | Docking-Station richtig, Distraktorerklärungen treffen, sauber. Hinweis: Option 4 „im Büro und im Lager“ wirkt als Längenpolster; Docking-Station in keiner Kursdatei |
| M03-747 | 3 | 1 | – | – | B | T1-03.01 Serverraum | USV / 44,45 mm (IEC 60297) / Klimaanlage wie Kurs Z. 71/89/92, sauber |
| M03-750 | 3 | 1 | – | – | B | T1-03.02 OSI/DNS | Analyse richtig (Ping per IP → L1–3, Seite per IP → L4, DNS L7) wie Kurs Z. 515–518; pflicht Ping/Transport/DNS passt zu den drei Teilfragen, sauber |
| M03-760 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | watt × stunden ÷ 1.000 × preisCent ÷ 100 nachgeprüft, sauber. Hinweis: erklaerungKurz „x“ statt „×“ (wie 301) |
| M03-761 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | bitrate × 10⁶ × dauer ÷ 8 ÷ 10⁹ nachgeprüft, sauber. Hinweis: „x“ statt „×“ |
| M03-770 | 3 | 1 | – | – | Ä | T1-03.04 TCO | Lösung richtig, Distraktorerklärungen treffen. **Verweisziel ohne Begriff:** verweis „3.1 – Hardware-Komponenten gekoppelt mit Wirtschaftlichkeit/TCO“ – TCO steht nur in 3.4 (Kurs Z. 840–866) → „Modul 03, Abschnitt 3.4 – Total Cost of Ownership (TCO)“. Datei: `pool/pool_m_transfer.json` |
| M03-771 | 3 | 1 | – | – | Ä | T1-03.04 TCO | 500 + 5 × 90 = 950; 700 + 5 × 25 = 825; Δ 125; Distraktor 590/725 = Einjahreswert nachgerechnet. **Verweisziel ohne Begriff wie 770:** „3.1 – Wirtschaftlichkeit/TCO-Berechnung …“ → „Modul 03, Abschnitt 3.4 – Total Cost of Ownership (TCO)“. Datei: `pool/pool_m_transfer.json` |
| M03-772 | 3 | 1 | – | – | Ä | T1-03.04 TCO | Lösung [0–3] richtig wie Kurs Z. 854–858 (Entsorgung dabei). **Veraltete Erklärung zu ersetzter Option:** erklaerungKurz „Fremdmodell-Preise gehören nicht dazu“ – der Distraktor heißt „Marketingkosten des Herstellers“ → „Marketingkosten des Herstellers fallen beim Betreiber nicht an und gehören nicht dazu.“ Hinweis: thema „Hardware-Komponenten“ für TCO |
| M03-773 | 3 | 1 | – | – | B | T1-03.02 OSI/DNS | IP geht, Name nicht → DNS/Schicht 7, nslookup; Distraktorerklärungen treffen; Verweis Kurs 04 Abschnitt 4.5 existiert (Z. 594), sauber |
| M03-774 | 3 | 1 | – | – | Ä | T1-03.02 Protokolle | APIPA 169.254.0.0/16 + ipconfig /renew richtig (Kurs Z. 468). **Fachbegriff verdreht:** Distraktorerklärung 1 „169.254.x.x ist eine **private** Auto-Konfigurationsadresse“ – „privat“ ist der Fachbegriff für RFC-1918-Bereiche (10/8, 172.16/12, 192.168/16), APIPA ist link-lokal → „169.254.x.x ist eine link-lokale Auto-Konfigurationsadresse (APIPA), keine öffentliche Internetadresse.“ |
| M03-775 | 3 | 1 | – | – | B | T1-03.02 OSI | [0–3] richtig, Distraktor ping ↔ MAC erklärt, sauber |
| M03-776 | 3 | 1 | – | – | Ä | T1-03.01 USV/Redundanz | Musterlösung sauber. **Klasse M04-735 strenge Richtung:** Aufgabe verlangt die drei Begriffe SPOF, Redundanz, gemeinsame Stromversorgung – pflicht hat eine 4. Gruppe [„gleichzeitig“, „zugleich“] (steht zusätzlich in kür). Antwort mit genau den drei Begriffen: 3/4 pflicht, Score 6/13 = 0,46 < 0,65 → nur „teilweise“ (`freitext.ts:244–251`) → pflicht-Gruppe [gleichzeitig, zugleich] streichen (bleibt in kür) |
| M03-777 | 3 | 1 | – | – | B | T1-03.01 USV | vier Aspekte = vier pflicht-Gruppen (Akku/Laufzeit/Shutdown/zwei Netzteile), wie Kurs Z. 212–219, sauber |
| M03-778 | 3 | 1 | – | – | B | T1-03.01 USV | 450 + 550 + 80 + 80 + 4 × 40 + 60 + 180 = 1.560 W; × 1,25 = 1.950 W; ÷ 0,9 = 2.167 VA nachgerechnet (Kurs Z. 222–224 rechnet mit 0,8 → 2.438 VA, Pool „z. B.“ – kein Widerspruch); pflicht passt zu a/b/c, sauber |
| M03-779 | 0 | 2 | – | – | B | T2 Z. 1381 STP/Redundanz | AP2/B2 richtig, drei Aspekte = drei pflicht-Gruppen, sauber |
| M03-780 | 3 | 1 | – | – | Ä | T1-03.01 USV/Redundanz | Musterlösung sauber. **Klasse M04-735 strenge Richtung:** pflicht-Gruppe 1 [unzureichend, nicht ausreichend, ungenügend, mangelhaft] – die naheliegende Bewertung „nicht ausfallsicher“ trifft sie nicht; Antwort „nicht ausfallsicher, SPOF, zwei USV“: 2/3 pflicht, Score 4/10 = 0,40 → „teilweise“ → Gruppe erweitern um [„nicht ausfallsicher“, „Schwachstelle“, „nicht redundant“, „ungeeignet“] |
| M03-781 | 0 | 2 | – | – | B | T2 Z. 1381 STP | AP2/B2 richtig, Problem (Schleife + Broadcast-Sturm), Protokoll, Aufgabe passen zu vier pflicht-Gruppen, sauber |
| M03-782 | 3 | 1 | – | – | B | T1-03.01 USV/Redundanz | SPOF = zentrale USV wie Kurs Z. 200–205, Distraktorerklärungen treffen (Management-VLAN nur Distraktor – kein Klasse-N-Befund), sauber |
| M03-783 | 3 | 1 | – | – | B | T1-03.01 USV | 700 + 150 + 120 + 50 + 180 = 1.200 W; × 1,25 = 1.500 W; ÷ 0,8 = 1.875 VA nachgerechnet wie Kurs Z. 223–224, akzeptiert mit Einheit, sauber |
| M03-784 | 3 | 1 | – | – | B | T1-03.01 USV | [0,1,2] richtig wie Kurs Z. 212–219, Notstromaggregat „sofort“ falsch (Kurs Z. 90), sauber. Hinweis: keine distraktorErklaerungen (Typ mehrfach erlaubt das) |
| M03-785 | 3 | 1 | – | – | B | T1-03.01 USV | 2.000 VA × 0,8 = 1.600 W < 1.950 W nachgerechnet; Distraktor 3 (÷ statt ×) erklärt, sauber |
| M03-786 | 0 | 2 | – | – | B | T2 Z. 1499 USV | AP2/B2 richtig (USV elektrotechnisch), Bauarten wie Kurs Z. 229–231, extra Überspannungsschutz trennt, sauber. Hinweis: thema „Netzwerktopologien“ für USV-Bauarten |
| M03-787 | 0 | 2 | – | – | B | T2 Z. 1381 STP | AP2/B2 richtig, RSTP-Freigabe wie Kurs Z. 203, Distraktor VRRP trifft, sauber |
| M03-788 | 3 | 1 | – | – | B | T1-03.01 USV/Redundanz | A/B-Einspeisung richtig, „in Reihe“ und „doppelte Leistung“ treffend erklärt, sauber |
| M03-789 | 0 | 2 | – | – | B | T2 Z. 1381 STP | AP2/B2 richtig, Broadcast-Sturm/TTL wie Kurs Z. 209, sauber |
| M03-790 | 0 | 2 | – | – | B | T2 Z. 1381 Redundanz | AP2/B2 richtig, fünf Paare wie Kurs Z. 202–205, extra VLAN trennt, sauber |
| M03-791 | 0 | 2 | – | – | B | T2 Z. 1381 VRRP | AP2/B2 richtig wie Kurs Z. 205, Distraktorerklärungen treffen, sauber |
| M03-792 | 3 | 1 | – | – | B | T1-03.01 USV | Shutdown-Software wie Kurs Z. 212–219, Distraktorerklärungen treffen, sauber. Hinweis: „Management-VLAN 99“ im Stamm nur Kulisse (kein Klasse-N-Befund) |
| M03-793 | 3 | 1 | – | – | B | T1-03.01 USV/Redundanz | 20 min Ausfall, Akku nach 15 min leer – stimmig; SPOF/zweite USV, feedback1 trifft, sauber (kein feedback2 – poolweit nirgends genutzt) |
| M03-794 | 0 | 2 | – | – | B | T2 Z. 1381 STP | AP2/B2 richtig, Schleife/Broadcast-Sturm, LACP zu einem Core als Distraktor trennt, sauber |
| M03-795 | 0 | 2 | – | – | B | T2 Z. 1381 LACP | AP2/B2 richtig wie Kurs Z. 202, sauber |
| M03-840 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, zwei Punkte, pflicht Broadcastdomäne/Schicht 2/Schicht 3 passt, sauber |
| M03-841 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, Access/Trunk/Tag wie Kurs Z. 271–273, sauber |
| M03-842 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, IP bleibt/MAC neu/Routingtabelle, pflicht = drei geforderte Aspekte, sauber |
| M03-843 | 0 | 2 | – | – | Ä | T2 Z. 1391 Inter-VLAN | Musterlösung sauber. **Klasse M04-735 strenge Richtung (wie 619):** Musterlösung lässt „Ebenfalls richtig: ACL/Firewall, falsche Subnetzmaske“ zu, pflicht verlangt aber [Gateway] UND [SVI/Routing] UND [Trunk]; Antwort „Gateway, ACL, Subnetzmaske + ipconfig/ping“: 1/3 pflicht, Score (2 + 4)/12 = 0,50 → „teilweise“ → pflicht 2 und 3 zu einer Gruppe [SVI, VLAN-Schnittstelle, Routingtabelle, Inter-VLAN-Routing, Trunk, erlaubte VLANs, ACL, Firewall, Subnetzmaske] zusammenlegen und eine Gruppe Prüfmaßnahme [ipconfig, ping, tracert, show] pflicht machen |
| M03-844 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, Distraktorerklärungen treffen, sauber |
| M03-845 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, 802.1Q 4 Byte/12-Bit-VID, natives VLAN, SVI richtig, extra LACP trennt, sauber |
| M03-846 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, Reihenfolge eindeutig (Maske → ARP Gateway → Frame → Routingtabelle → ARP Ziel → neuer Frame), sauber. Hinweis: Schritt 3 „NAS1“, Stamm sagt „dem NAS“ |
| M03-847 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, [0,1,2], Distraktoren 100 Mbit/s und DNS bei ping auf IP treffend erklärt, sauber |
| M03-848 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, fünf Paare eindeutig, extra Loopback trennt, sauber |
| M03-849 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, Ziel-MAC = SVI, IP bleibt, feedback trifft, sauber |
| M03-850 | 0 | 2 | – | – | B | T2 Z. 1391 Trunk | AP2/B2 richtig, Lease erklärt die gültige Adresse, erlaubte VLANs 10/20/30/99 ohne 40 → VLAN 40 erlauben, feedback trifft, sauber |
| M03-851 | 0 | 2 | – | – | B | T2 Z. 1391 Trunk | Bild, AP2/B2 richtig. SVG-Text: Trunk-Kästen liegen auf den Linien (x 187 → Verwaltung „20, 99“, 302 → Entwicklung „10, 99“, 422 → Fertigung „20, 99“, 535 → Serverraum „30, 99“, nachgerechnet an den Linien bei y = 191); SVI 40 vorhanden, Access-Ports VLAN 40 → Lösung „VLAN 40 auf dem Trunk fehlt“ eindeutig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-852 | 0 | 2 | – | – | B | T2 Z. 1391 Inter-VLAN | AP2/B2 richtig, Router-on-a-Stick-Engpass, Distraktorerklärungen treffen, sauber |
| M03-853 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, natives VLAN ungetaggt, VID 0 reserviert, sauber |
| M03-854 | 3 | 1 | – | – | Ä | T1-03.02 OSI | Lösung richtig (Hub L1, Switch L2, Router L3, L3-Switch L2+L3, ARP L2, STP L2, DHCP L7). **Klasse N (AP1-Frage verlangt AP2-Stoff):** Zeile „Spanning Tree Protocol“ – STP ist Katalog Teil 2 (Z. 1381), Kurs Z. 191 und 303 „STP … AP2“ → Zeile durch „Repeater“ (L1, Kurs Z. 476) ersetzen. Hinweis: Du-Form „Kreuze an“ |
| M03-855 | 0 | 2 | – | – | B | T2 Z. 1391 VLAN | AP2/B2 richtig, 4 Byte, 12 Bit, 1–4094 nachgerechnet (2¹² = 4.096, 0 und 4.095 reserviert), sauber |
| M03-856 | 3 | 1 | – | – | B | T1-03.02 IP/MAC | IP Ende zu Ende, MAC je Abschnitt wie Kurs Z. 245 ff., Distraktorerklärungen treffen, sauber |
| M03-900 | 3 | 1 | – | – | B | T1-03.01 Virtualisierung | Kernel geteilt vs. eigenes BS wie Kurs Z. 369–401, Distraktorerklärungen treffen, sauber. Datei: `pool/pool_m_g2.json` |
| M03-901 | 3 | 1 | – | – | B | T1-03.01 Cloud | vier Aussagen richtig (geteilte Verantwortung), sauber. Hinweis: „Public Cloud“ nicht im Kurs (K3). Datei: `pool/pool_m_g2.json` |
| M03-902 | 3 | 1 | – | – | B | T1-03.01 Cloud | Matrix IaaS/PaaS/SaaS nachgeprüft (RZ immer, BS/Laufzeit ab PaaS, Anwendung nur SaaS), sauber. Datei: `pool/pool_m_g2.json` |
| M03-903 | 2 | 1 | – | – | B | T1-03.01 Peripherie/Schnittstellen | USB4 Pflicht 20 Gbit/s, 40/80 optional – fachlich richtig, Distraktorerklärungen treffen, sauber. Hinweis **Verweisziel ohne Begriff (wie 005):** USB4/Thunderbolt in keiner Kursdatei (`grep -o -i "usb4\|thunderbolt" 0*_*.md 99_*.md` = 0), daher E1 2; Stamm „mit USB4\"“ – Schlusszeichen ASCII. Datei: `pool/pool_m_g2.json` |
| M03-904 | 2 | 1 | – | – | B | T1-03.01 Peripherie/Schnittstellen | [0–3] richtig (80 Gbit/s bidirektional, 120 Boost, Intel-Mindestanforderungen, Basis USB4 v2), Stecker USB-C, sauber. Hinweis: Thunderbolt nicht im Kurs (wie 903). Datei: `pool/pool_m_g2.json` |
| M03-905 | 3 | 1 | – | – | B | T1-03.03 WLAN-Standards | MLO richtig, Distraktorerklärungen (5 GHz seit 11a, MU-MIMO seit Wi-Fi 5/6, 6 GHz seit 6E) treffen; Wi-Fi 7 Kurs Z. 585 (K1), sauber. Datei: `pool/pool_m_g2.json` |
| M03-906 | 3 | 1 | – | – | Ä | T1-03.03 WLAN-Standards | [0–3] richtig (320 MHz, 4K-QAM, 2,4/5/6 GHz, MLO). **Umlaut-Ersatz im Lerner-Text (neu):** Distraktorerklärung „Wi-Fi 7 erlaubt hoechstens 320 MHz“ → „höchstens“. Datei: `pool/pool_m_g2.json` |
| M03-907 | 3 | 1 | – | – | Ä | T1-03.01/03.03 Hardwareplanung | [0,1,2,4] richtig, SATA III ~600 MB/s, Distraktorerklärungen treffen. **Verweisziel ohne Begriff (wie 109/310):** verweis „3.1, Hardwareprodukte (Grafik, Speicher, Datenspeicher, Netzteil)“ – NVMe/SATA steht nur in 3.3 Z. 591–627 („Hardwareplanung: SATA vs. NVMe, Engpässe, Netzteil“), in 3.1 kein Wort → „Modul 03, Abschnitt 3.3 – Hardwareplanung: SATA vs. NVMe, Engpässe, Netzteil“ (zugleich Format „ – “ statt Komma). Hinweis: nur Erklärung 3 mit „Falsch:“. Datei: `pool/pool_m_g2_st4.json` |
| M03-908 | 3 | 1 | – | – | Ä | T1-03.03/03.04 Energie/Amortisation | Formeln s1–s5 richtig. **Zufallsaufgabe liefert unplausible Werte (neu):** Variablenraum gemessen (470.400 Ziehungen): 18,6 % ergeben über 5 Jahre Amortisation, Höchstwert 83,0 Jahre (6 × 150 W alt, 5 × 160 W neu, 22 ct, 16.000 €) – länger als jede Nutzungsdauer → anzahlAlt 8–12, wattAlt 200–300, invest 4.000–8.000 (nachgerechnet: max. 5,2 Jahre, 1 von 87.318 Ziehungen über 5). Hinweis: „x“ und „/“ statt „×“ und „÷“ in den Schritten. Datei: `pool/pool_m_g2_st4.json` |
| M03-909 | 3 | 1 | – | – | Ä | T1-03.03 Ethernet/Verkabelung | 120 m > 100 m, Maßnahme aktive Komponente/LWL richtig, feedback1 trifft. **Verweisziel ohne Begriff:** verweis „3.3 – Übertragungsmedien und Segmentlängen“ – die 100-m-Grenze für Twisted Pair steht in keiner Kursdatei (`grep -n -i "100 m\|100 Meter" 0*_*.md 99_*.md` = 0; auch M03-056 prüft sie) → Kurs-Befund K5 (Satz in Strukturierte Verkabelung Z. 108–112) und verweis „Modul 03, Abschnitt 3.1 – Strukturierte Verkabelung“. Hinweis: feedback1 „'zu hoch'“ mit ASCII-Apostrophen. Datei: `pool/pool_m_szenario2.json` |
| M03-910 | 3 | 1 | – | – | B | T1-03.04 TCO/Angebotsvergleich | A 12.400 + 20 × 60 W × 2.000 h × 5 × 0,30 = 3.600 → 16.000; B 14.000 + 1.800 = 15.800, Δ 200 nachgerechnet; Schritt 1 TCO mit Entsorgung, feedback1 trifft, sauber. Datei: `pool/pool_m_szenario2.json` |
| M03-930 | 3 | 1 | – | – | B | T1-03.02 OSI | vier Aussagen richtig, sauber. Datei: `pool/pool_m_mtf.json` |
| M03-931 | 3 | 1 | – | – | B | T1-03.01 Hardware | SSD/RAM/Netzteil in W/64 Bit > 4 GiB richtig, sauber. Datei: `pool/pool_m_mtf.json` |
| M03-932 | 3 | 1 | – | – | B | T1-03.02 OSI | IP L3, TCP/UDP L4, HTTP/DNS L7, sauber. Datei: `pool/pool_m_kreuztabelle.json` |
| M03-933 | 3 | 1 | – | – | B | T1-03.02 OSI | Hub/Repeater L1, Switch L2, Router L3 wie Kurs Z. 472–483, sauber. Datei: `pool/pool_m_kreuztabelle.json` |
| M03-934 | 3 | 1 | – | – | B | T1-03.02 Protokolle | TCP/UDP/DHCP eindeutig, sauber. Datei: `pool/pool_m_lueckenkette.json` |
| M03-940 | 3 | 1 | – | – | Ä | T1-03.04 TCO | 6.000 + 1.500 + 900 = 8.400 ÷ 3 = 2.800 nachgerechnet. **Klasse B (TCO ohne Entsorgung, wie 541):** erklaerungKurz „Die TCO setzt sich aus Anschaffungskosten sowie … Wartungs- und Stromkosten zusammen“ – Kurs Z. 854–858 zählt Entsorgung dazu → „… zusammen; Entsorgungskosten und Restwert gehören ebenfalls dazu, sind hier aber nicht angegeben.“ |
| M03-941 | 3 | 1 | – | – | B | T1-03.04 Kauf/Miete | 4.800 + 4 × 200 = 5.600; 150 × 12 = 1.800 × 4 = 7.200 nachgerechnet, sauber |
| M03-942 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 0,4 kW × 24 = 9,6 kWh × 30 = 288 kWh × 0,30 = 86,40 € nachgerechnet, sauber |
| M03-943 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 0,25 kW × 8 = 2 kWh × 220 = 440 kWh × 0,32 = 140,80 € nachgerechnet, sauber |
| M03-944 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | 0,065 × 8 = 0,52 kWh × 200 = 104 kWh × 0,30 = 31,20 € nachgerechnet, sauber |
| M03-950 | 3 | 1 | – | – | B | T1-03.03 Übertragungsraten | mb × 10⁶ × 8 ÷ (bw × 10⁶) nachgeprüft, Bereich 8–360 s, nicht ganzzahlige Werte mit Standard 2 Nachkommastellen (`rechenaufgabe.ts:152`), sauber |
| M03-951 | 3 | 1 | – | – | B | T1-03.03 Datenmengen | Pixel × Farbtiefe ÷ 8 ÷ 1.000 nachgeprüft (640 × 480 × 8 Bit = 307,2 KB), dezimal wie Kurs Z. 641 ff., sauber |
| M03-952 | 3 | 1 | – | – | B | T1-03.03 Energiekosten | watt × h ÷ 1.000 × preisCent ÷ 100 nachgeprüft, sauber |
| M03-953 | 3 | 1 | – | – | B | T1-03.03 Präfixe | gib × 1.024³ × 8 nachgeprüft wie Kurs Z. 641–651, sauber |
| M03-960 | 3 | 1 | – | – | B | T1-03.02 Protokolle/Modelle | Bild: Ziffern 1–4 von oben (y 33/73/113/153), Lösung Anwendung → Netzzugang passt zu „oben = anwendungsnah“, extra Sitzungsschicht trennt, sauber. Hinweis **Verweisziel ohne Begriff:** das TCP/IP-Modell (vier Schichten) steht in keiner Kursdatei (`grep -n -i "tcp/ip\|Netzzugang\|Internetschicht" 0*_*.md 99_*.md` = nur Kurs 04 Z. 124 „TCP/IP-Stack“) → Kurs-Befund K6. Gerendert 01.12.: vier Kästen untereinander, 1 oben – passt. |
| M03-961 | 0 | 2 | – | – | B | T2 Z. 1381 Topologien | **Klasse N umgesetzt (E091 Punkt 2): AP2/B2, Kurzbeschreibung → Topologie = Vergleich.** Bild-Text Stern/Bus/Ring eindeutig, extra Masche trennt, sauber. Hinweis Klasse N: Topologien als AP1 (wie 079/483/562/706). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-962 | 3 | 1 | – | – | B | T1-03.01 Hardware | Bild-Text CPU/RAM/SSD/Netzteil eindeutig, extra Grafikkarte trennt, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-963 | 3 | 1 | – | – | B | T1-03.02 OSI | Bild-Text Anwendung/Vermittlung/Sicherung → HTTP/IP/Ethernet, extra TCP trennt, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-964 | 3 | 1 | – | – | Ä | T1-03.02 OSI | Bild-Text Schicht 1/2/3 → Hub/Switch/Router richtig. **Mehrdeutige Zuordnung (neu für M03):** Zusatz-Label „Repeater“ gehört ebenfalls auf Schicht 1 (Kurs Z. 476; M03-933 kreuzt Hub und Repeater als L1 an) – wer Repeater auf Ziel 1 legt, liegt fachlich richtig und wird als falsch gewertet → Zusatz-Label „Repeater“ durch „Proxy-Server“ (Schicht 7, Kurs Z. 479) ersetzen. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-970 | 3 | 1 | – | – | B | T1-03.02 OSI | 7 Zonen = rect-Koordinaten (y 10 … 250, Text-Reihenfolge Anwendung → Bitübertragung), Vermittlungsschicht y 170 richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-971 | 3 | 1 | – | – | B | T1-03.02 OSI | Zonen = rects wie 970, Transportschicht y 130 richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-972 | 3 | 1 | – | – | B | T1-03.02 OSI | Zonen = rects wie 970, Bitübertragungsschicht y 250 richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-973 | 3 | 1 | – | – | B | T1-03.01 Router | Zonen = rects (PC/Switch/Router), Router richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-974 | 3 | 1 | – | – | B | T1-03.03 LWL | Zonen = rects, Glasfaser wie Kurs Z. 561 (immun gegen EM-Störungen), sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-975 | 3 | 1 | – | – | B | T1-03.01 Hardware | Zonen = rects (CPU/RAM/SSD/Netzteil), SSD richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-976 | 3 | 1 | – | – | B | T1-03.01 Hardware | Zonen = rects wie 975, RAM richtig, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-977 | 3 | 1 | – | – | Ä | T1-03.01 Gateway/Firewall | Zonen = rects, Firewall richtig. **Verweis auf nicht vorhandenen Abschnitt:** „Modul 03, Abschnitt 3.1 – Netzwerksicherheit“ – Kurs 03 hat keinen solchen Abschnitt (Firewall nur Z. 62 und 479 als Nebensatz; einzige Fundstelle des Verweistexts poolweit) → „Modul 06, Abschnitt 6.4 – Personal Firewall konfigurieren“ (Kurs 06 Z. 575). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-980 | 3 | 1 | – | – | B | T1-03.02 IP | Zonen = rects, SVG-Text 192.168.10.50/255.255.255.0, Gateway 192.168.20.1 außerhalb .10.0/24 → Gateway fehlerhaft, erklaerungKurz nachgerechnet, Firma mit Umlaut-Probe ok, sauber. Hinweis: verweis „3.1, Netzwerkkomponenten“ mit Komma statt „ – “. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-981 | 3 | 1 | – | – | B | T1-03.02 IP | Zonen = rects, SVG-Text 192.168.30.87 / 255.255.0.0 / Gateway .30.1: mit /16 gilt 192.168.40.20 als lokal → direkte Zustellung statt Gateway, Maske fehlerhaft; erklaerungKurz nachgeprüft, sauber. Hinweis: verweis „3.1 und 3.2, … Übertragungsmedien“ (Komma, Subnetzmaske dort nicht erklärt). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-982 | 3 | 1 | – | – | B | T1-03.02 IP/DNS | Zonen = rects, DNS-Server 192.168.40.255 = Broadcast von .40.0/24, Symptom (Name nein, IP ja) passt, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-990 | 0 | 2 | – | – | B | T2 Z. 1389 Verkabelung | **Klasse N umgesetzt (E091 Punkt 2): AP2/B2, Verteilerhierarchie wie 035/085.** Bild-Text Standort-/Gebäude-/Etagenverteiler/Dose mit 1/2/3 dazwischen → Primär/Sekundär/Tertiär wie Kurs Z. 100–104, extra Rangier-/Anschlussbereich trennen, sauber. Hinweis **Bestand uneinheitlich:** dieselbe Gliederung steht in M03-035/085 als AP2 (E1 0), hier und in 991 als AP1 – Kurs Z. 96 markiert sie nicht als AP2 → beim Nachscan `pruefungsteil` der Verkabelungsfragen angleichen. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-991 | 3 | 1 | – | – | B | T1-03.01 Verkabelung | Dose → Patchpanel → Switch wie Kurs Z. 108–111, extra Router/Medienkonverter trennen; SVG nur Ziffern 1–3 – Reihenfolge im Rendern prüfen. Gerendert 01.12.: drei Kästen links → rechts, 1 links (arbeitsplatznah) – passt. |
| M03-992 | 3 | 1 | – | – | B | T1-03.03 LWL | Zonen = rects, 250 m → LWL richtig, erklaerungKurz (Twisted Pair max. 100 m) fachlich richtig, sauber. Hinweis: 100-m-Grenze und Cat 5e/6a nicht im Kurs (K5, wie 909/310). Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
| M03-993 | 3 | 1 | – | – | B | T1-03.01 Rack | Patchpanel/Switch/Server/USV von oben nach unten wörtlich Kurs Z. 78–85, extra Router/Kabelkanal; SVG nur Ziffern 1–4 – im Rendern prüfen. Gerendert 01.12.: vier Kästen von oben, 3 größer (Server) – passt. |
| M03-994 | 3 | 1 | – | – | B | T1-03.01 Rack/HE | 2 + 2 × 1 + 4 + 3 = 11 HE, 42 − 11 = 31 nachgerechnet (= Kurs Z. 75–76), Zonen = rects, sauber. Gerendert 01.12.: vollständig, innerhalb der Zeichenfläche. |
<!-- BEWERTUNG-ENDE -->

## Stand Teil 1 (01.12.2026, gmail, Opus – 20 Fragen, Index 0–19 = M03-001 … M03-020)

- **20 gelesen: 16 B, 4 Ä, 0 L** (zählen: `awk -F'|' '/^\| M03-/{c[$7]++} END{for(k in c)print k,c[k]}' QUALITAET_M03_entwurf.md`). Zeilen-Dateien r1–r2.txt vergeben, weiter ab r3.txt.
- **Offen: Index 20–336 = M03-021 … M03-994, 317 Fragen** (`b020.json` … `b330.json`, 32 Blöcke).
- **Kurs 03 ist gelesen** (Befunde K1 + Hinweise oben, alle Rechnungen nachgerechnet) – Folgesitzungen lesen ihn NICHT erneut ganz, sondern gezielt (`grep -n`) an den Stellen, die eine Frage berührt. Wichtige Kurs-Anker: Rack/HE Z. 65–94, Verkabelung Z. 96–115, Topologien Z. 117–187, Redundanz/USV Z. 189–234, Switch/Router/VLAN/ARP/NAT Z. 236–322 (AP2-Teile markiert), Software/Cloud/Virtualisierung Z. 324–406, 3.2 Z. 410–524 (OSI-Geräte Z. 472–483, PDU Z. 485–497), 3.3 Z. 528–753 (Dateisysteme 547–555, WLAN 568–589, SATA/NVMe/Netzteil 591–639, Präfixe 641–661, Barrierefreiheit/BITV/BFSG/§164 SGB IX 663–690, Ergonomie 692–708, Siegel 710–715), 3.4 Z. 757–908 (Leasing Z. 780–809, NWA 826–838, TCO 840–866, ROI 868–892, Wertschöpfung 894–902).
- **Gemessen Teil 1:** Start-Messung 78k; Pflichtlektüre + Vorlage QUALITAET_M04 ≈ +55k, Kurs 03 ganz ≈ +45k, je Block ≈ 10–12k → mit Pflichtlektüre ~6 Blöcke je Folgesitzung (wie M04). Es bleiben 32 Blöcke ⇒ ~5–6 Sitzungen. **Parallel möglich:** Folgesitzungen auf getrennte Index-Bereiche ansetzen, jede schreibt eigene Zeilen-Dateien (r<bereich>-<n>.txt), die Leitung fügt sortiert ein.
- **Fehlerklassen M03 (für Folgeteile und Nachscan):**
  - **A BITV als Arbeitsplatz-Vorschrift** (008, 020; Kurs Z. 680–685: BITV = öffentliche Stellen des Bundes, Arbeitsplatz = § 164 SGB IX, Produkte = BFSG). Regex: `BITV[^"]{0,160}(Arbeitsplatz|Arbeitsplätze|Unternehmen)`.
  - **B TCO-Formel ohne Entsorgung** (012; Kurs Z. 854–858). Regex: `TCO[^"]{0,200}(− ?Restwert|- ?Restwert)` und Gegenprobe ohne `Entsorgung`.
  - **M04-735 Aufgabe ↔ Bewertungsschlüssel** (010: pflicht-Gruppe passt nicht zur geforderten Antwort). Bei jeder freitext/erklaeren-Frage: Zahl und Inhalt der `pflicht`-Gruppen gegen den Stamm („Nennen Sie 3 …“). Bekannte Kandidaten: **M03-612** (vier Maßnahmen gefordert, pflicht 3).
  - Mitprüfen aus M04/M06/M07: Verweisziel ohne Begriff (005: Schnittstellen nicht in 3.1 → Hinweis, kein Ä), mehrdeutige Zuordnung, Distraktorerklärung erfindet Bedeutung, veraltete Erklärung zu ersetzter Option, Erklärung beschreibt anderes Bild (Klasse C M04), Stamm ↔ Erklärung (Firma, Zahlen), Klasse M (akzeptiert zu eng/zu weit; **M03-311 Lücke 4 nimmt „IT“**), Dokumentationsadressen (L), Firmennamen ohne Umlaut.
  - **Bekannte Kandidaten aus früheren Runden:** M03-743 „FK03“ · M03-314 „kontrollrechnung“ · M03-612 · M03-311.
- **Längenausnahmen (Nutzer-Entscheid 27./28.07.) in M03:** 001, 002, 018, 020, 715 – stehen lassen, nicht melden.
- **Bildfragen** (am Ende rendern, Weg wie QUALITAET_M04 Teil 6: `bilder.html` + Vorschau-Server im eingebauten Browser; cairosvg fehlt auf dem PC): siehe Kopf.

## Stand Teil 2 (01.12.2026, gmail, Opus – Index 20–69 = M03-021 … M03-070, 50 Fragen)

- **Gesamt jetzt 70 gelesen: 63 B, 7 Ä, 0 L** (Zählbefehl wie Teil 1; 70 Zeilen `^| M03-`). Neu Ä in Teil 2: 024, 052, 067. Zeilen-Dateien r3–r5.txt vergeben, weiter ab **r6.txt**.
- **Offen: Index 70–336 = ab M03-071, 267 Fragen** (`b070.json` … `b330.json`, 27 Blöcke).
- **Gemessen Teil 2:** Start-Messung 78k; Skill + start.sh + Pflichtlektüre + Entwurf ≈ +61k; 5 Blöcke ≈ +65k (b050 mit SVG am größten ~15k). Bis Start+150k passen mit Pflichtlektüre **~6 Blöcke** je Sitzung. SVG beim Lesen abkürzen spart Kontext: `python3 -c "import json;[print(json.dumps({k:v for k,v in json.loads(l).items() if k not in('svg','erklaerungLang')},ensure_ascii=False)) for l in open('b070.json',encoding='utf-8')]"` (erklaerungLang dann nur bei Verdacht nachlesen; Windows-Konsole zeigt Umlaute als �, Datei ist richtig).
- **Neue Fehlerklassen (Teil 2):**
  - **N AP1-Frage verlangt AP2-Stoff** (052: VLAN als AP1/A2; Katalog Z. 1391 VLAN = Teil 2, Kurs Z. 269 markiert „AP2“). Nachscan: AP1-Fragen mit `VLAN|Trunk|802\.1Q|Spanning Tree|STP\b|PAT\b|NAT\b|ARP\b` im ganzen Objekt (Treffer nur in Distraktor/extra sind kein Befund).
  - **Verweisziel ohne Begriff** (024: Systemsoftware nur in 3.1 „Softwareprodukte“ Z. 324–337, verweis 3.3) → Ä verweis. Verweistexte, die nur anders formuliert sind als die Überschrift (z. B. „3.3 – Datenmengen und Übertragungsdauer“ für „Übertragungsraten und Rechenbeispiele“), sind **kein** Befund, solange der Begriff im Abschnitt steht.
  - **Satzzeichen im Stamm** (067 „Server; Welche“). Regex: `; [A-ZÄÖÜ][a-zäöü]+ (Aussagen|Maßnahme|Antwort)`.
- **Hinweise ohne Ä:** 026 Pool „Patchfeld“, Kurs „Patchpanel“ (Synonym) · 035 erklaerungLang „Hauptverteiler“ statt „Gebäudeverteiler“ · Bildfragen 051–054, 056 inhaltlich gegen SVG-Quelltext geprüft, rendern steht aus.

## Stand Teil 3 (01.12.2026, gmail, Opus – Index 70–129 = M03-071 … M03-216, 60 Fragen)

- **Gesamt jetzt 130 gelesen: 115 B, 15 Ä, 0 L** (Zählbefehl wie Teil 1; 130 Zeilen `^| M03-`). Neu Ä in Teil 3: 080, 103, 105, 109, 113, 117, 206, 207. Zeilen-Dateien r6–r11.txt vergeben (alle eingefügt), weiter ab **r12.txt**.
- **Offen: Index 130–336 = ab M03-217, 207 Fragen** (`b130.json` … `b330.json`, 21 Blöcke).
- **Gemessen Teil 3:** Start-Messung 78k; Skill + start.sh + Pflichtlektüre + Entwurf ≈ +75k (Entwurf wächst); 6 Blöcke ≈ +57k (≈ 9–10k je Block mit dem Einzeiler ohne svg/erklaerungLang). Bei Start+132k übergeben. Ab Teil 4: Pflichtlektüre + Entwurf ≈ +80k ⇒ **~5 Blöcke** je Sitzung.
- **Grading freitext gelesen** (`neu/src/kern/freitext.ts` Z. 236–256): „richtig“ = alle pflicht ODER Score ≥ TEILPUNKTE_RICHTIG (pflicht ×2, kür ×1). Folge für M04-735: **zu wenig pflicht-Gruppen** (Aufgabe 4, pflicht 3) macht zu milde („richtig“ schon bei 3) – **zu viele/fachfremde Gruppen** macht zu streng (nur Score rettet).
- **Neue Fehlerklassen / Funde (Teil 3):**
  - **M04-735 milde Richtung** (117: „mindestens 4 Kriterien“, pflicht 3; wie Kandidat 612). Nachscan: Stamm `(mindestens |)(vier|4|fünf|5) (Kriterien|Maßnahmen|Vorteile|Gründe|Punkte)` gegen `len(pflicht)`.
  - **Distraktorerklärung trifft/erfindet** (105: „56 Threads – Addition oder Verwechslung“ statt 16 × 3,5 GHz; 113: „somit wirtschaftlicher“ unbelegt). Kein Regex – beim Lesen jede Distraktorerklärung gegen die Zahl des Distraktors rechnen.
  - **Fachbegriff verdreht** (206: „Arbeitsschutzbestimmung (ArbStättV)“ statt Arbeitsstättenverordnung; Nachscan `grep -o 'Arbeitsschutzbestimmung' pool/*.json` = 1, nur 206).
  - **Verweistext nennt nicht vorhandenen Inhalt** (207 „Lengerich-Fallbeispiel“; 109 LWL/WLAN auf 3.2 statt 3.3). Regex für Nachscan: `verweis` mit `Fallbeispiel` → gegen Kurs `grep`.
  - **Einheiten-Falle ohne Erklärung** (103: Distraktor 586 = KiB, dropdown ohne distraktorErklaerungen). Nachscan: dropdown/lueckentext mit Option = Lösung ÷ 1,024 (±1).
  - **Satzbau** (080: „dann … weil dann“).
- **Hinweise ohne Ä:** 083 erklaerungKurz „Kern-Switch → ganzes Netz“ · 110 Denglisch („managed“, „deployt“) · 116 pflicht-Gruppe „schneller“ · 118 „im Mittel 21 W“ · 203 NTFS am Mac nativ lesbar · 109 Single-/Multimode in keiner Kursdatei.
- **Bildfragen in Teil 3:** 118 (SVG-Text geprüft, rendern steht aus). Kurs-Anker zusätzlich: Stationäre Geräteklassen Z. 431, OSI-Fehlereingrenzung Z. 515–518, TCP/Sequenznummern Z. 499–505, Kapselung Z. 495, Videokonferenz Z. 416, UEFI/Secure Boot Z. 535, Threads Z. 540, IOPS Z. 545, Dateisystem-Tabelle Z. 552–555, Präfixe kB/KiB Z. 643–648, Branchensoftware ERP/CRM Z. 331–334, VDI Z. 406, Domäne Z. 423.

## Stand Teil 4 (01.12.2026, gmail, Opus – Index 130–169 = M03-217 … M03-483, 40 Fragen)

- **Gesamt jetzt 170 gelesen: 149 B, 21 Ä, 0 L** (Zählbefehl wie Teil 1; 170 Zeilen `^| M03-`). Neu Ä in Teil 4: 301, 304, 306, 310, 311, 314. Zeilen-Dateien r12–r15.txt vergeben (alle eingefügt), weiter ab **r16.txt**.
- **Offen: Index 170–336 = ab M03-484, 167 Fragen** (`b170.json` … `b330.json`, 17 Blöcke). Nächster Block **`b170.json`**.
- **Gemessen Teil 4:** Start-Messung 78k; Skill + start.sh + Pflichtlektüre + Entwurf = +79k (gemessen am Hook nach dem ersten Block); 4 Blöcke ≈ +40k. ⇒ **4 Blöcke** je Sitzung, dann übergeben. **Windows-Konsole:** den Einzeiler mit `PYTHONIOENCODING=utf-8` davor fahren, sonst bricht er an „−“ ab (cp1252); `cd` in verketteten Befehlen setzt das Arbeitsverzeichnis der Sitzung um – absolute Pfade benutzen.
- **Kurs-Befund K2 (neu):** Die **Wertschöpfungskette** (Kernprozesse Beschaffung → Produktion → Absatz, Unterstützungsprozesse IT/Personal/Verwaltung) steht nur im Spickzettel Z. 83, **nicht in Kurs 03** (`grep -n -i "Wertschöpfungskette\|Unterstützungsprozess\|Kernprozess" 0*_*.md` = 0); 15 Fundstellen in `pool_m03.json` verweisen auf „3.4 – Wertschöpfung“ (Kurs Z. 894–902 = nur Differenz-Definition) → Absatz „Wertschöpfungskette“ in 3.4 nach Z. 902 ergänzen (Wortlaut aus Spickzettel Z. 83). Betrifft 311–316.
- **Neue Fehlerklassen / Funde (Teil 4):**
  - **Distraktorerklärung rechnet falsch** (306: „270 = 8 × 30“, „540 = 8 × 60“; 301: „48 W = das Doppelte“ statt 24 ÷ 0,5). Nachscan-Regex über `distraktorErklaerungen`: `(\d[\d.,]*) ?(GB|W|€|EUR)? ?[x×] ?(\d[\d.,]*)` → Produkt nachrechnen gegen die Zahl am Satzanfang.
  - **Satz ohne Aussage** (304: „Mit Wirkungsgrad η = 90 % wird die Formel …“). Regex: `wird die Formel [^".]{0,80}= `.
  - **Klasse M zu weit, bestätigt** (311 Lücke 4 nimmt Beispiele „IT“/„Personal“/„Verwaltung“ statt Oberbegriff).
  - **Kleinschreibung am Satzanfang in Klammern** (314 „(kontrollrechnung:“). Regex: `\((kontrollrechnung|probe|hinweis|beispiel):`.
  - **Verweisziel ohne Begriff, wie 109** (310 LWL/Ethernet auf „3.1 und 3.2“). Nachscan: `verweis` mit `3\.1 und 3\.2` und Begriff `LWL|Glasfaser|Cat|WLAN|802\.11` im Objekt.
- **Hinweise ohne Ä:** 224/226 einfache Zinsen (Kurs Z. 778) · 302 „24V-Netzteil“ · 309 erklaerungKurz inhaltsleer · 310 Cat 5e/6/7 in keiner Kursdatei, Cat 6 „bessere Schirmung“ · 312/313/314/316 Du-Form („Bringe“, „Setze“, „Vervollständige“) – poolweit zählen, ob Klasse · 401 „IP-Protokoll“ · **483 Stern-Topologie als AP1** (Katalog Teil 2 Z. 1381, wie 079) – beim Nachscan Klasse N mit entscheiden.
- **Bildfragen in Teil 4:** 313, 471, 472, 483 (SVG-Text geprüft, rendern steht aus). Kurs-Anker zusätzlich: Sensoren/Aktoren Z. 56–57, Mobile Geräte Z. 425–429, Finanzierungskosten Z. 778, LWL Z. 561, Ethernet-Raten Z. 564–565, Wertschöpfung Z. 894–902.
- **Kandidaten erledigt:** 314 „kontrollrechnung“ (Ä), 311 Lücke 4 „IT“ (Ä). **Offen:** 612 (vier Maßnahmen, pflicht 3), 743 „FK03“.

## Stand Teil 5 (01.12.2026, gmail, Opus – Index 170–209 = M03-484 … M03-630, 40 Fragen)

- **Gesamt jetzt 210 gelesen: 177 B, 33 Ä, 0 L** (Zählbefehl wie Teil 1; 210 Zeilen `^| M03-`). Neu Ä in Teil 5: 533, 541, 603, 606, 608, 609, 610, 612, 613, 616, 618, 619. Zeilen-Dateien r16–r19.txt vergeben (alle eingefügt), weiter ab **r20.txt**.
- **Offen: Index 210–336 = ab M03-631, 127 Fragen** (`b210.json` … `b330.json`, 13 Blöcke). Nächster Block **`b210.json`**.
- **Gemessen Teil 5:** Start-Messung 79k; Skill + start.sh + Pflichtlektüre + Entwurf + erster Block = +89k (Hook nach b170); 4 Blöcke inkl. Kurs-`grep` ≈ +45k. ⇒ weiter **4 Blöcke** je Sitzung.
- **Kandidaten erledigt:** **612 bestätigt** (vier Maßnahmen, pflicht 3 → Ä 4. Gruppe Kontrast/Armstütze, Kurs Z. 665–669). **Offen:** 743 „FK03“.
- **Kurs-Befund K3 (neu, Vorschlag):** **Public/Private/Hybrid Cloud** steht in keiner Kursdatei (`grep -n -i "hybrid.cloud\|public cloud\|private cloud" 0*_*.md 99_*.md` = 0), M03-604 verweist auf 3.1 → kurzer Absatz „Bereitstellungsmodelle“ in 3.1 Cloudlösungen nach der Tabelle Z. 352 ff. (Public: geteilte Infrastruktur, OpEx; Private: eigene, CapEx; Hybrid: sensible Daten lokal). Katalog T1-03.01 nennt nur SaaS/DaaS – daher Vorschlag, kein Muss.
- **Neue Fehlerklassen / Funde (Teil 5):**
  - **M04-735 strenge Richtung** (603, 618, 619): pflicht verlangt einen Inhalt, den die Aufgabe nicht fordert („Zusatz“-Teil, 618 AHCI) oder schließt eine ausdrücklich zugelassene Alternative aus („zwei Paare genügen … ebenfalls richtig“, 619; Stamm betont Last, Grund nur in kür, 603). Nachscan: freitext/erklaeren mit `Zusatz:` im Stamm oder `Ebenfalls richtig|Ebenfalls vertretbar` in der Musterlösung → pflicht-Gruppen gegen die Alternativen lesen.
  - **Alternde Namen: BildschArbV** (609, 610; seit 2016 in ArbStättV Anhang 6). Nachscan `grep -o BildschArbV pool/*.json` = 2 (nur 609/610); Kurs/Spickzettel 0.
  - **Verweisziel ohne Begriff, anderes Modul** (608 Partitionieren/Formatieren nur Kurs 04 Z. 70–71). Nachscan: `Partitionier|Formatier` im verweis → Ziel 4.1.
  - **Bestand widerspricht sich in derselben Frage** (613: Distraktorerklärung „ax auch 6 GHz“ ↔ erklaerungKurz „6 GHz erst mit 6E“). Nachscan: `802\.11ax[^"]{0,40}6 ?GHz` poolweit, gegen Wi-Fi 6E prüfen.
  - **Distraktorerklärung nennt falsche Anforderungsnummern** (606 „FAT32 erfüllt 2, 3 nicht“). Kein Regex – bei nummerierten Anforderungen im Stamm jede Erklärung gegen die Nummern lesen.
  - **Musterlösung rechnet/plant falsch** (616: Diagonale 50 m statt 58,3 m, APs in gegenüberliegenden Ecken 35 m). Nachscan: `Diagonale` poolweit nachrechnen.
  - **Klasse N bestätigt: RAID in AP1** (533 „(RAID-Lösung)“; Kurs Z. 10 „Absolute Tabus“). Nachscan `RAID` in AP1-Fragen (ganzes Objekt; Treffer nur in Distraktor/extra kein Befund).
  - **Klasse B bestätigt in rechenassistent** (541 erklaerungKurz ohne Entsorgung) – Nachscan-Regex aus Teil 1 deckt `- Restwert` mit ASCII-Minus ab.
- **Hinweise ohne Ä:** 484 „Speicherhierarchie“ nicht im Kurs · 544 „-“ statt „−“ · 561 Schlusszeichen `\"` · 562 Stern-Topologie AP1 (Klasse N wie 483/079) · 604 Stamm-Grammatik · 607 Partitionieren nur Distraktor · 615 erklaerungKurz „80 MHz“ · 616 Kanäle 149–165 in DE (angenommen, vor Umsetzung messen) · 621/624 Erklärungen ohne „Falsch:“, 624 „sonst nichts“ als Längenpolster.
- **Bildfragen in Teil 5:** 484, 561, 562 (SVG-Text geprüft; 562 trägt nur Ziffern – Zuordnung erst im Rendern prüfbar). Kurs-Anker zusätzlich: VM/Container Z. 382–401, Hypervisor Z. 379, Barrierefreiheit-Hilfsmittel Z. 665–669, Ergonomie Z. 692 ff., WLAN-Planung Z. 574–589, SATA/NVMe/Engpässe Z. 591–639 (AHCI Z. 613, Engpass-Tabelle Z. 625), Merksatz OSI Z. 933, Partitionieren Kurs 04 Z. 70–71.

## Stand Teil 6 (01.12.2026, gmail, Opus – Index 210–249 = M03-631 … M03-771, 40 Fragen)

- **Gesamt jetzt 250 gelesen: 213 B, 37 Ä, 0 L** (Zählbefehl wie Teil 1; 250 Zeilen `^| M03-`). Neu Ä in Teil 6: 723, 743, 770, 771. Zeilen-Dateien r20–r23.txt vergeben (alle eingefügt), weiter ab **r24.txt**.
- **Offen: Index 250–336 = ab M03-772 (nächste id im Block), 87 Fragen** (`b250.json` … `b330.json`, 9 Blöcke). Nächster Block **`b250.json`**.
- **Gemessen Teil 6:** Start-Messung 79k; Skill + start.sh + Pflichtlektüre + Entwurf + erster Block = +96k (Hook nach b210); 4 Blöcke inkl. Kurs-`grep` + Stand-Abschnitt = +46k (Hook: Start+142k nach Teil-6-Abschnitt). ⇒ weiter **4 Blöcke** je Sitzung.
- **Kandidaten erledigt:** **743 „FK03“ bestätigt** (internes Kürzel in erklaerungLang, einzige Fundstelle poolweit) – dazu zwei weitere Funde an derselben Frage (pflicht zu streng, „nach Porter“ mit Beschaffung als primär). **Alle bekannten Kandidaten (743, 314, 612, 311) sind damit erledigt.**
- **Achtung Datei:** M03-770/771 liegen in `pool/pool_m_transfer.json`, nicht in `pool_m03.json` (modul M03) – bei der Umsetzung beide Dateien anfassen.
- **Kurs-Befund K4 (neu, Vorschlag):** „Laserdrucker nicht an die USV“ (Anlaufstrom der Fixiereinheit) steht in keiner Kursdatei (`grep -n -i laserdrucker 0*_*.md 99_*.md` = 0), M03-704 prüft es und verweist auf 3.1 → ein Satz im USV-Konzept Kurs Z. 212–219.
- **K2 erweitern:** der geplante Absatz Wertschöpfungskette (3.4 nach Z. 902) soll auch **Wertschöpfungstiefe / Make or Buy** nennen (M03-742, 743; `grep -n -i "wertschöpfungstiefe\|outsourc" 0*_*.md 99_*.md` = 0).
- **Neue Fehlerklassen / Funde (Teil 6):**
  - **Internes Kürzel im Lerner-Text** (743 „(FK03)“). Nachscan: `\((FK|LF|AK|TK)\d{2}\)` poolweit über das ganze Objekt (Lernfeld-Angaben „LF3“ im Kurs sind Absicht – nur Pool prüfen).
  - **Verweis auf 3.1 für TCO** (770, 771 in `pool_m_transfer.json`). Nachscan: `"verweis": "[^"]*3\.1[^"]*(TCO|Wirtschaftlichkeit)` poolweit (gemessen: 2 Treffer, beide hier).
  - **Begriff im verweis/Erklärung, aber nicht im Kurs:** „Break-even“ (712, 715; `grep -n -i break-even 0*_*.md 99_*.md` = 0) – Hinweis, kein Ä; beim Nachscan zählen (`Break-even` poolweit) und ggf. als Kurs-Satz in 3.4 Kostenarten Z. 772–774 vorschlagen.
  - **Einheiten-Falle ohne Erklärung bestätigt** (723: 488 = nur einmal ÷ 1.024, wie 103).
  - **Fachlich: Porter-Modell vermischt** (743: Beschaffung als primäre Aktivität „nach Porter“). Nachscan: `Porter` poolweit.
- **Hinweise ohne Ä:** 701/702 Bild beschriftet die Lösung selbst · 702/706 Topologien als AP1 (Klasse N wie 079/483/562) · 745 Cat 6a nicht im Kurs · 746 Längenpolster „im Büro und im Lager“, Docking-Station nicht im Kurs · 760/761 „x“ statt „×“.
- **Bildfragen in Teil 6:** 701–707 (SVG-Text geprüft; 701/702/704 Zonen = rect-Koordinaten nachgeprüft; **705, 706, 707 tragen nur Ziffern** – Zuordnung erst im Rendern prüfbar). Kurs-Anker zusätzlich: Mainboard Z. 38, RAM DDR Z. 41/603, M.2/PCIe Z. 617–618, Engpass Z. 620, Rack 44,45 mm Z. 71, Klimatisierung Z. 92, USV-Konzept Z. 212–219, Präfixe Z. 641–658, fixe/variable Kosten Z. 772–774, Pay-per-Use Z. 787, TCO Z. 840–866, Wertschöpfung Z. 894–902, Spickzettel Wertschöpfungskette Z. 83.

## Stand Teil 7 (01.12.2026, gmail, Opus – Index 250–289 = M03-772 … M03-855, 40 Fragen)

- **Gesamt jetzt 290 gelesen: 247 B, 43 Ä, 0 L** (Zählbefehl wie Teil 1; 290 Zeilen `^| M03-`). Neu Ä in Teil 7: 772, 774, 776, 780, 843, 854. Zeilen-Dateien r24–r27.txt vergeben (alle eingefügt), weiter ab **r28.txt**.
- **Offen: Index 290–336 = ab M03-856 (nächste id im Block), 47 Fragen** (`b290.json` … `b330.json`, 5 Blöcke). Nächster Block **`b290.json`**. Ab Index 316 die Bildfragen M03-960 … 994 (SVG-Text gegen Lösung, hotspot-Zonen gegen rect).
- **Gemessen Teil 7:** Start-Messung 79k; Skill + start.sh + Pflichtlektüre + Entwurf + erster Block = +106k (Hook nach b250 + `freitext.ts`); 4 Blöcke inkl. Kurs-`grep` + Stand-Abschnitt ≈ +45k. ⇒ weiter **4 Blöcke** je Sitzung (die letzte Sitzung hat 5 Blöcke mit vielen SVGs – den SVG-Text nur bei Bildfragen ausgeben, sonst Einzeiler ohne `svg`).
- **Einfüge-Skript** (assert genau eine Marke, id noch nicht drin, kein CR, `newline=""`): `_to_delete/helfer/m03/einf.py` – Aufruf `cd <Arbeitsbaum>/_to_delete/helfer/m03 && python3 einf.py r28.txt r29.txt`.
- **Szenario-Cluster Hollmann Gerätebau GmbH** (776–795 USV/Redundanz, 840–855 VLAN/Inter-VLAN): Kurs-Anker Redundanz-Tabelle Z. 200–210, USV Z. 212–231 (VA/Leistungsfaktor Z. 223–224, Bauarten VFD/VI/VFI Z. 229–231), STP Z. 303–306, VLAN-Fehlersuche Z. 290–300. Kurs Z. 191: SPOF/Redundanz/USV = AP1, Spanning Tree/Link-Bündelung/Gateway-Redundanz = AP2 – die AP1/AP2-Markierung der Cluster-Fragen stimmt damit überein (außer 854).
- **Neue Fehlerklassen / Funde (Teil 7):**
  - **Veraltete Erklärung zu ersetzter Option** (772: erklaerungKurz „Fremdmodell-Preise“, Distraktor heißt „Marketingkosten des Herstellers“). Kein Regex – beim Lesen erklaerungKurz gegen den Wortlaut der Distraktoren lesen; Nachscan `Fremdmodell` poolweit.
  - **Fachbegriff verdreht: APIPA „privat“** (774). Regex: `privat[^"]{0,40}(APIPA|169\.254)|(APIPA|169\.254)[^"]{0,60}privat` poolweit.
  - **M04-735 strenge Richtung – pflicht-Gruppe ohne Auftrag** (776: Aufgabe nennt drei Begriffe, pflicht hat vier, die vierte [gleichzeitig] steht zusätzlich in kür). Nachscan-Skript: freitext/erklaeren, jeder pflicht-Begriff, der auch in `kuer` steht → Kandidat; Score rechnen wie `freitext.ts:244–251` (pflicht ×2, kür ×1, richtig ab 0,65).
  - **M04-735 strenge Richtung – Bewertungs-Wortgruppe zu eng** (780: [unzureichend …] ohne „nicht ausfallsicher“). Nachscan: pflicht-Gruppen mit `unzureichend|ungeeignet|geeignet` – Synonyme der naheliegenden Bewertung prüfen.
  - **„Ebenfalls richtig“ in der Musterlösung bestätigt** (843, Klasse aus Teil 5).
  - **Klasse N in einer Tabellenzeile** (854: kreuztabelle AP1 mit Zeile „Spanning Tree Protocol“). Nachscan: AP1-Fragen mit `Spanning Tree|STP|VRRP|HSRP|LACP` in `zeilen`/`paare`/`optionen` der richtigen Antwort.
- **Hinweise ohne Ä:** 772/786 thema passt nicht zum Inhalt (TCO als „Hardware-Komponenten“, USV-Bauarten als „Netzwerktopologien“) · 784 keine distraktorErklaerungen · 792 „Management-VLAN 99“ als Kulisse in AP1 · 846 „NAS1“ ↔ „dem NAS“ · 854 Du-Form „Kreuze an“ · szenario2 hat poolweit nie `feedback2` (gemessen `grep -o '"feedback2"' pool/*.json` = 0).
- **Bildfragen in Teil 7:** 851 (SVG-Text geprüft, Trunk-Kästen an den Linien nachgerechnet; rendern steht aus).

## Stand Teil 8 (01.12.2026, gmail, Opus – Index 290–336 = M03-856 … M03-994, 47 Fragen)

- **BEFUND KOMPLETT: 337/337 gelesen – 287 B, 50 Ä, 0 L** (Zählbefehl wie Teil 1; 337 Zeilen `^| M03-`). Neu Ä in Teil 8: 906, 907, 908, 909, 940, 964, 977. Zeilen-Dateien r28–r32.txt (alle eingefügt).
- **Gemessen Teil 8:** Start-Messung 79k; Skill + start.sh + Pflichtlektüre + Entwurf + erster Block = +103k (Hook nach b290); alle 5 Blöcke inkl. Kurs-`grep` = Start+152k (Hook nach b330). Fünf Blöcke passen nur knapp – die Schwelle Start+150k wurde mit b330 erreicht.
- **Dateien:** viele Fragen ab 900 liegen NICHT in `pool_m03.json`: 900–906 `pool_m_g2.json`, 907/908 `pool_m_g2_st4.json`, 909/910 `pool_m_szenario2.json`, 930/931 `pool_m_mtf.json`, 932/933 `pool_m_kreuztabelle.json`, 934 `pool_m_lueckenkette.json` (gemessen `grep -l '"M03-9xx"' pool/*.json`; Datei steht in der Befund-Spalte). Bei der Umsetzung je Ä die Datei per `grep -l` bestimmen.
- **Kurs-Befund K5 (neu, Vorschlag):** Die **100-m-Grenze für Twisted Pair** (90 m Festverlegung + Patchkabel) und die Kategorien **Cat 5e/6/6a** stehen in keiner Kursdatei (`grep -n -i "100 m\|100 Meter" 0*_*.md 99_*.md` = 0), geprüft von M03-056, 909, 992 (Cat auch 310, 745) → zwei Sätze in Kurs 3.1 „Strukturierte Verkabelung“ nach Z. 111 (Strecke Dose → Patchpanel → Switch).
- **Kurs-Befund K6 (neu, Vorschlag):** Das **TCP/IP-Modell** (Anwendung, Transport, Internet, Netzzugang) steht in keiner Kursdatei (`grep -n -i "tcp/ip\|Netzzugang\|Internetschicht" 0*_*.md 99_*.md` = nur Kurs 04 Z. 124 „TCP/IP-Stack“), M03-960 fragt es ab, 934 nennt es → kleine Zuordnungstabelle OSI ↔ TCP/IP in 3.2 nach der OSI-Tabelle Z. 441 ff.
- **Hinweis USB4/Thunderbolt:** in keiner Kursdatei (903, 904; E1 2 wie 005) – kein eigener Kurs-Befund, beim Vorlegen mitnennen.
- **Neue Fehlerklassen / Funde (Teil 8):**
  - **Umlaut-Ersatz im Lerner-Text** (906 „hoechstens“). Nachscan: `grep -o -E "(ae|oe|ue)(chst|ss|ber|nd)[a-z]*" pool/*.json` und gezielt `hoechst|groess|koenn|muess|fuer |ueber` über das ganze Objekt (Firmennamen-Ausnahmen wie bei `pool_query.js firmen` beachten).
  - **Zufallsaufgabe liefert unplausible Werte** (908: Amortisation bis 83 Jahre, 18,6 % > 5 Jahre; gemessen über alle 470.400 Variablenkombinationen). Nachscan: alle `rechenassistent` mit Amortisation/Jahre im letzten Schritt – Variablenraum aufzählen, Min/Max des Ergebnisses ausgeben.
  - **Mehrdeutige Zuordnung über ein Zusatz-Label** (964: „Repeater“ gehört wie Hub auf Schicht 1). Nachscan: `beschriftung`/`zuordnung` mit Zusatz-Label `Repeater|Bridge|Hub|Access Point` neben OSI-Zielen.
  - **Verweis auf nicht vorhandenen Abschnitt** (977 „3.1 – Netzwerksicherheit“, Kurs 03 hat keinen; Ziel Kurs 06 Z. 575). Nachscan: jeden `verweis`-Untertitel gegen die `###`-Überschriften der Kursdatei (Kandidaten nur, wenn der Begriff im Abschnitt fehlt – Teil-2-Regel).
  - **Verweisziel ohne Begriff bestätigt** (907 NVMe auf 3.1 statt 3.3; 909 100-m-Grenze → K5).
  - **Klasse B bestätigt in kalkulation** (940 erklaerungKurz ohne Entsorgung).
  - **`pruefungsteil` uneinheitlich bei strukturierter Verkabelung** (035/085 AP2, 990/991 AP1; Kurs Z. 96 ohne AP2-Marke). Nachscan: `Primärbereich|Tertiärbereich|Etagenverteiler` → `pruefungsteil` zählen.
- **Hinweise ohne Ä:** 903 Schlusszeichen `\"` · 908 „x“/„/“ statt „×“/„÷“ · 909 `'zu hoch'` ASCII · 961 Topologien als AP1 (Klasse N wie 079/483/562/706) · 980/981 verweis mit Komma · 992 Cat/100 m nicht im Kurs.
- **Bildfragen in Teil 8:** 960–964, 970–977, 980–982, 990–994 (SVG-Text geprüft, hotspot-Zonen = rect-Koordinaten bei allen 13 hotspot-Fragen; **960, 991, 993 tragen nur Ziffern** – Zuordnung im Rendern prüfen).

## Nächster Schritt (nach 337/337)

1. **Bildfragen rendern** (Weg wie `docs/befunde/QUALITAET_M04.md` Teil 6: `bilder.html` + Vorschau-Server im eingebauten Browser), Liste im Kopf dieser Datei; nur-Ziffern-Bilder zuerst: 562, 705, 706, 707, 960, 991, 993.
2. **Alle Fehlerklassen poolweit nachscannen** (Regexe in Teil 1–8; Klasse N: Topologien-AP1-Fragen 079/483/562/702/706/961 gesammelt entscheiden).
3. Entwurf nach `docs/befunde/QUALITAET_M03.md` überführen (Format wie QUALITAET_M04), dem Nutzer per AskUserQuestion vorlegen (Ä-Liste, Kurs K1–K6, Release-Version), Entscheid E091 (`entscheide/README.md`), Commit nur über `tools/gitc.sh` nach grünem `bash check.sh doku`, vorher `git fetch` und auf origin/main aufsetzen.

## Stand Teil 9 (01.12.2026, gmail, Opus – Bildfragen gerendert; Nachscan offen)

- **Bildfragen gerendert (erledigt):** alle 43 M03-SVGs (`bilder.js` → `bilder.html`, Vorschau-Server `.claude/launch.json` „m03-bilder“, Port 8772, eingebauter Browser). Geometrie-Probe im Browser (`getBBox` gegen `viewBox` je SVG): **alle 43 innerhalb der Zeichenfläche**. Nur-Ziffern-Bilder einzeln angesehen: **562, 705, 706, 707, 960, 991, 993 – Zuordnung passt bei allen**, kein neuer Befund. Die übrigen 36 waren vorher am SVG-Text/rect-Koordinaten geprüft; im Rendern nicht einzeln angesehen, nur die Geometrie-Probe. In allen 337 Zeilen kein „Noch rendern“ mehr (`grep -c` = 0); Sicherung vorher: `QUALITAET_M03_entwurf.vor_render.md`.
- **Zählung unverändert: 287 B, 50 Ä, 0 L.**
- **Abgebrochen wegen 5h-Kontingent gmail 85 %+ (Hook-Schwelle, Reset 01.12. 17:50).** Ein Start einer parallelen Nachscan-Sitzung wurde vom Auto-Modus abgelehnt.
- **Offen (Rest der Etappe):** (2) alle Fehlerklassen aus Teil 1–8 poolweit nachscannen → Zusatzfunde in `nachscan.md` (id, Datei, Vorschlag); Klasse N (079/483/562/702/706/961) und `pruefungsteil` Verkabelung (035/085 AP2 vs. 990/991 AP1) gesammelt zur Entscheidung · (3) nach `docs/befunde/QUALITAET_M03.md` überführen, per AskUserQuestion vorlegen (Ä-Liste, K1–K6, Release-Version), E091 · (4) `git fetch`, auf origin/main (a2719e2 beim Start) aufsetzen, BUILD_LOG, `bash check.sh doku`, `gitc.sh commit -F`, `gitc.sh push origin main`.
## Stand Teil 10 (01.12.2026, web.de, Opus – poolweiter Nachscan)

- **Werkzeug:** `_to_delete/helfer/m03/nachscan.js` (alle Regex-Klassen aus Teil 1–8, ganzes Frage-Objekt ohne `svg`, poolweit 1451 Fragen; Ausgabe `nachscan_out.txt`, 366 Zeilen) + `probe_735.js` (Bewertung mit `tools/kern.js` `gradeTeilpunkte`, Antworten vor dem Messen geschrieben).
- **Probe vor dem Lauf (Regel `regeln/messen.md` 11.10.):** alle per Regex fassbaren bekannten Fälle werden gemeldet – 008, 020 (A), 012, 541, 940 (B), 052 (N), 067, 206, 774, 609/610, 613, 743, 770/771, 103/723, 306, 616, 964, 314, 117/612 (735 mild), 776/780/618/619/843 (735 streng), 906, 908. Erst nach zwei Korrekturen am Skript (BITV über Feldgrenzen; TCO-Summe ohne Restwert; Adjektive vor „Maßnahmen“; führende Zahl ≠ a×b) – vorher fehlten 008, 940, 306, 612. Ohne Regex bleiben 301 (Distraktorerkl. „das Doppelte“) und 603 (Inhalt statt Anzahl) – beide aus dem Lesen bekannt.
- **Ergebnis je Klasse (jeder Treffer bewertet):**
  - A BITV: 008, 020 schon Ä; 020 erklaerungLang richtig (öffentliche Stellen). B TCO: 012, 541, 940 schon Ä; 770/771 (TCO-Vergleich Energie/Anschaffung, Lebenszyklus-Summe ohne Formel) kein Befund.
  - APIPA: M04-105/121/401 sagen richtig „kein privater Bereich“; 774 schon Ä. BildschArbV: 609 erklaerungLang historisch richtig, verweis 609/610 schon Ä. 802.11ax: 013, 202, 613 richtig (6 GHz erst 6E; 613 Ä betrifft die Distraktorerklärung). Arbeitsschutzbestimmung 206, Porter/FK03 743, Fremdmodell 772, Semikolon 067, „wird die Formel“ 304, „(kontrollrechnung:“ 314, Fallbeispiel 207, 3.1-TCO 770/771, Partitionieren 608, 3.1-und-3.2 109/310 – **alle schon Ä, keine weitere Fundstelle poolweit**. 309 „3.1 und 3.2“ richtig (Komponenten 3.1, OSI 3.2).
  - Einheiten 1,024: 103, 723 schon Ä; 722 (1024/1000 ist der Lerninhalt), 224 (Zinsen), M01-486/M04-226/M08-608 (Nachbarzahlen) kein Befund. Distraktorerkl. rechnet: 306 schon Ä; M04-907 „2 × 80 = 800“ und M07-313 „60.000 × 100 = 105“ – Treffer im Text gelesen: Teile längerer Rechnungen (Regex schneidet), kein Befund.
  - Umlaut-Ersatz: 906 schon Ä; übrige sind Variablennamen (`ueberlappung`, `groesster`) oder Ortsnamen (Oeynhausen, Oelde, Uetersen) – richtig.
  - Diagonale: 616 schon Ä, 117 „80 cm Diagonale“ richtig. Zusatz-Label: 964 schon Ä. Break-even: 712/714/715 (M03) + M02-213 Option – Begriff in keiner Kursdatei (Hinweis wie Teil 6, kein Ä).
  - Du-Form im Stamm: **153 Fragen poolweit** (Bringe/Ordne/Klicke/Kreuze …) – Bestand, keine Klasse (die App spricht in Bild- und Zuordnungsfragen durchgehend „du“); nicht als Ä geführt.
- **Klasse M04-735 (Aufgabe ↔ Bewertungsschlüssel) poolweit:** „(2 Punkte)“-Treffer sind Punktangaben, keine Anzahl – ausgeschieden. M03-Treffer (010, 117, 612, 618, 619, 743, 776, 780, 843) schon Ä; 617, 620, 778, 781, 840, 841 aus dem Lesen B. **Zusatzfunde außerhalb M03** (gemessen mit `probe_735.js`, fachlich richtige Antworten):
  - **M01-008** (pool_m01): „zwei mögliche Ursachen“, pflicht-Gruppe 3 nur [Datenqualität, Kompatibilität, Altlasten] – „Aufwand zu niedrig geschätzt, zusätzliche Anforderungen“ → **teilweise** (2/3). Ä: Gruppe um [Schätzung, unterschätzt, Anforderungen, Probleme] erweitern (Score-Probe vor dem Schreiben).
  - **M05-109** (pool_m05): „2 konkrete Maßnahmen“, pflicht verlangt [Checkliste] UND [Schulung] – „Schulung + Vier-Augen-Prinzip“ → **teilweise**. Ä: beide Maßnahmen-Gruppen zu einer zusammenlegen oder die zweite in die Kür.
  - **M06-017** (pool_m06): pflicht-Gruppe [USB-Stick, Datenträger, portable Medien] ist keine geforderte Aussage – „Vertraulichkeit; Verschlüsselung; organisatorisch Mitarbeiter schulen“ → **teilweise** (3/4). Ä: Gruppe in die Kür.
  - **M06-308** (pool_m06): „mind. 4 Maßnahmen“, pflicht 3 – milde Richtung wie 612/117 (drei Maßnahmen reichen für „richtig“). Ä: 4. Gruppe [Backup, Passwort, Protokollierung, Logging, Virenschutz].
  - pflicht∩kür: M01-733, M08-012 (schon als Hinweis in QUALITAET_M08), M08-339, M06-546, M03-778, M03-840 – Doppelung ohne Wirkung auf „richtig“ (pflicht entscheidet), kein Ä.
- **Klasse N (AP2-Stoff in AP1) poolweit – zur Entscheidung gesammelt:**
  - **Topologien:** Katalog nennt Topologien nur in Teil 2 (Z. 1381, 1401, 1960); Kurs 03 Z. 117–129 führt die Grundtopologien (Stern/Bus/Ring/Mesh) aber im AP1-Teil, erst Z. 130 „vertieft (AP2)“. AP1-Fragen: **483, 562, 702, 706, 961** (+ 079 aus Teil 2). 019/309 nennen nur das Wort.
  - **Strukturierte Verkabelung:** Katalog nur Teil 2 (Z. 1389); Kurs Z. 96 ohne AP2-Marke. Pool uneinheitlich: **030, 035, 085 AP2 – 990, 991, 992 AP1**.
  - **RAID außerhalb M03:** **M06-942** (pool_m_kreuztabelle, AP1) Zeile „Redundante Server (Cluster/RAID)“ + erklaerungLang „RAID ist kein Backup“ – Katalog Z. 35 RAID ausschließlich Teil 2 → Ä „(Cluster/RAID)“ → „(Cluster)“, RAID-Satz aus der Erklärung (wie 533).
  - **ARP:** Kurs Z. 307 markiert ARP „AP2“, der Katalog führt `arp` aber in Teil 1 (Z. 708, Konsolenbefehle für Netzwerktroubleshooting) und erst die Vertiefung in Teil 2 (Z. 1371). AP1-Fragen 066, 073, 093, 502, 854 (ARP-Zeile) sind damit **gedeckt – kein Pool-Befund**; **Kurs-Befund K7:** Marke an Z. 307 auf „AP1: Grundprinzip und `arp -a` (Katalog Z. 708); vertieft AP2“ ändern.
  - VLAN/NAT als Kulisse (M02-005, M07-114, M03-745, M03-792, M04-905, M03-856, M04/M06-K3-Hollmann-Cluster) – in Q-Runden der Module bewertet, kein Befund.
- **Zählung M03 bleibt 337: 287 B, 50 Ä, 0 L.** Dazu **5 Zusatz-Ä außerhalb M03** (M01-008, M05-109, M06-017, M06-308, M06-942) und **Kurs-Befund K7** (ARP-Marke).

## Entscheide (01.12.2026, web.de, Nutzer per AskUserQuestion – E091)

- **Alle 50 Ä** wie in den Zeilen beschrieben umsetzen, dazu die **5 Zusatz-Ä** aus Teil 10 (M01-008, M05-109, M06-017, M06-308, M06-942).
- **Klasse N gemischt nach Fragentiefe** (nach Nachmessung: Verkabelung/Topologie = LF3-Stoff, Katalog Teil 2 Z. 1389/1401; Teil 1 nur
  LWL/Ethernet/WLAN Z. 586): Grundfragen AP1, Verteilerhierarchie und Topologie-Vergleich AP2 – je Frage begründet (079, 483, 562, 702,
  706, 961; 030, 035, 085, 990, 991, 992); Gebietsanteil vorher nachrechnen.
- **Kurs 03:** K1–K7 alle umsetzen (K3 und K5/K6 ausdrücklich mit gewählt); Spickzettel prüfen.
- **Umsetzung** in eigener Sitzung, **Release v2.14.7**.

## Stand Umsetzung (01.12.2026, gmail, Opus – E091, BUILD_LOG 345, v2.14.7)

- **Alle 50 Ä und die 5 Zusatz-Ä umgesetzt** per Rohtext-Ersatz je Frageblock (`_to_delete/helfer/m03u/edits.py`: 107 Eingriffe, 58 Fragen,
  13 Pool-Dateien; neue Ops `sb()` Schlüssel ganz ersetzen, `fld()` Feld genau ersetzen, `fj()` Feld als JSON ersetzen, je mit Formatprobe und
  `json.loads`-Probe). Bewertungsprobe `probe.js` (Antworten VOR dem Schlüsselwechsel geschrieben): Ur-Zustand 18 von 22 Zeilen falsch (= der Befund),
  danach **22/22 OK**. `pool_laden.js --pruefe` POOL 1451 9 45 · `suite.sh freitext` 38/38 · `suite.sh didaktik` 54/54.
- **Lesarten, bewusst:** 616 Diagonale √(50²+30²) ≈ 58 m, AP mittig je Hallenhälfte, Punkt One-Channel gestrichen, Kanäle 149–165 gestrichen
  (gemessen: BNetzA, 5725–5875 MHz nur SRD mit 25 mW, Vfg. 91/2025) · 854 Zeile „Spanning Tree Protocol“ → „Repeater“ (L1), Lösungsmatrix Zeile 6
  und beide Erklärungen · 908 Variablen 8–12 / 200–300 / 4.000–8.000 (nachgerechnet 87.318 Ziehungen, max. 5,19 Jahre, eine über 5), ×/÷/− nur
  außerhalb `{…}` · 964 Zusatz-Label Repeater → Proxy-Server samt Erklärung (gerendert: 1 Hub/L1, 2 Switch/L2, 3 Router/L3, Proxy nur Distraktor) ·
  207 Längen-Tell aus „E-Mail“ gelöst: DaaS-Distraktor „… und unnötig teuer“ (159 → 164 Zeichen, 1,03×); `laengen M03` Tell 3 = 001/002/020
  (Bestand), überlang 0 · M06-942 „(Cluster/RAID)“ → „(Cluster)“ und RAID-Satz aus der Erklärung · M03-992 Verweis → „3.1 und 3.3“ (die
  100-m-Grenze steht nach K5 in 3.1 Strukturierte Verkabelung).
- **M06-017 – weicht von E091 ab (Nutzer-Entscheid 01.12., AskUserQuestion):** die Gruppe [USB-Stick …] bleibt **Pflicht**, breiter gefasst
  (USB-Stick(s), Datenträger, Wechseldatenträger, portable/mobile Medien); Gruppe 3 um „schulen/Schulung“ erweitert. `probe.js` Zeile M06-017
  Antwort 2 dafür auf „Soll nicht richtig“.
- **Klasse N je Frage (E091 Punkt 2), Gebiete vorher A2 267, AP1 1200, A4 5,67 %:** AP1 bleiben 079, 483, 702 (Ausfall/SPOF im Stern), 562
  (Komponenten im Stern), 991 (Strecke Dose–Patchpanel–Switch), 992 (Medium nach Länge 250 m) · **AP2/B2** mit thema „Netzwerktopologien“:
  706 (drei Topologien benennen = Vergleich), 961 (Kurzbeschreibung → Topologie = Vergleich), 990 (Primär-/Sekundär-/Tertiärbereich =
  Verteilerhierarchie) · 030, 035, 085 bleiben AP2 · 052 (VLAN → B2) trägt ebenfalls das thema.
- **Trennschärfe:** nach `edits.py` 12 themenfremde Durchrutscher bei 7 Fragen → neue Schlüssel (`kand.json`, `edits2.py`: M01-008, M03-743,
  M05-109, M06-017, M03-010, M03-776, M03-780), danach 0 themenfremd. HINWEIS themengleich **7 (HEAD 9426fe9, Wegwerf-Klon) → 11**: 619 ↔
  116/618/620 (E091-Erweiterung RAM/VRAM/SSD/NVMe/Grafikkarte), 776 ↔ 780 (Szenario 1B). Schärfungs-Kandidat für 619 gemessen (`k619.json`):
  sperrt nur 618 und lässt M04-750 themenfremd durch → verworfen. **Nutzer-Entscheid 01.12. (AskUserQuestion): 11 hinnehmen.**
- **Verweise** `pool_query.js verweise M03`: Ausreißer 47 → 51 – alle gewollt (024, 608 → 4.1, 907 → 3.3, 770/771 → 3.4 TCO, 977 → 6.4; 909 und
  992 jetzt im Ziel). Anker ist die Kursdatei, nicht die Mehrheit.
- **Anker** `begriffe_belegt.json`: BITV + Nachbarn „Arbeitsplatz-IT“, „IT-Arbeitsplätze“; neu „Restwert“, „TCO setzt sich aus“, „169.254“,
  „ArbStättV“, „BildschArbV“, „6 GHz“. **Gegenprobe am Ur-Zustand (Klon 9426fe9): SUMME 10** – M03-008, 020 · 012, 541 · 940 · 774 · 206 ·
  609, 610 · 613; **nach der Korrektur und mit Kurs 03 SUMME 0** (39 maschinell, 5 dokumentiert).
- **Wichtigkeit:** Zeilen 706, 961, 990 auf E1 0 / E2 2 (Klasse N → AP2), `wichtigkeit.py --setze` 337 gesetzt, `--pruefe` **OK 1451 von 1451**.
- **Kurs 03** (Sitzung a44-kurs03, Zweig `claude/a44-kurs03-af3710`, übernommen per `cherry-pick -n 3685d0e`): K1 Wi-Fi-7-Zeile in die
  Standardliste · K2 Wertschöpfungskette + Wertschöpfungstiefe/Make or Buy in 3.4 · K3 Bereitstellungsmodelle Public (OPEX) / Private (CAPEX) /
  Hybrid in 3.1 · K4 „Laserdrucker nicht an die USV“ · K5 100 m = 90 m fest + Patchkabel, Cat 5e/6/6a in 3.1 · K6 Tabelle OSI ↔ TCP/IP in 3.2 ·
  K7 ARP-Marke „AP1: Grundprinzip und `arp -a` (Katalog Z. 708); vertieft AP2“ · Teil-Marken „Klausur 3 (LF3)“ an Strukturierte Verkabelung
  (Verteilerhierarchie AP2, Strecke AP1) und Netzwerktopologien. **Spickzettel** +3 Zeilen (TCP/IP, Twisted Pair 100 m/Cat, Wertschöpfungstiefe),
  `spickzettel.ts` per `build_spick.py`. `e3_gegenprobe.py --streng` im Kurs-Zweig 148 → 147 (M03-604 „public“ jetzt belegt).
