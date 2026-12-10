# Befund P5 – Verständlichkeit, Dubletten, Lösungsverrat (10.12.2026)

## Zusammenfassung
- (A) **149 von 250** gelesen (M01-013 … M04-983 in ID-Reihenfolge); **101 nicht gelesen** (ab M04-993, M05–M08): `probe_P5_rest.json`. Abbruch an der 50-%-Kontextgrenze.
- Lesetiefe: `erklaerungLang` bei keiner Frage gelesen; ab M04-059 Erklärung/Distraktortexte gekürzt. Katalogabgleich NICHT gemacht (Katalogdatei nicht geöffnet), keine Websuche.
- (B) ganzer Pool per Skript (Wortgewichtung, gleicher Wissenspunkt ausgenommen): 30 Paare über der Schwelle, 28 als Kurzzeile angesehen, 3 Funde. Wörtlicher Verrat (richtige mc-Option im Fragetext einer anderen Frage): 0. Eigenverrat: 1 Treffer (M06-018), Fehlalarm.
- Funde: Schwere 1: 0 · Schwere 2: 3 · Schwere 3: 13.
- **Keiner der Funde ist vom Agenten `pruefer` bestätigt** (Kontextgrenze) – die drei Schwere-2-Funde vor einer Änderung gegenprüfen.
- Ohne Rückfrage behebbar: M01-512, M04-033 (tippfehler).
- Muster: Optionen/Fragetext verraten die Lösung durch Aufbau; Stufe 3 bei reinen Ablese-Aufgaben.
- Regel-Vorschläge: (1) Erklärung enthält "x=<Zahl>"/"y=<Zahl>" → Fehler. (2) Frage mit "vollständig" und nur einer Mehrfach-Option → Hinweis. (3) hotspot, dessen richtiges Zonen-Label dem Fragebegriff entspricht, mit Stufe ≥3 → Hinweis.

## Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M04-013 | Erklärung | 2 | EK zählt das ER-Modell zu den UML-Diagrammen (ER ist kein UML) | EK | "UML-Diagramme sind …" → "Modelle zeigen unterschiedliche Sichten …" | frage-nutzer |
| M02-018 | Lösung verraten | 2 | "Welche Antwort nennt die Störquellen vollständig?" – nur eine Option nennt mehr als eine; ohne Wissen lösbar | frage/optionen | Mehrfachauswahl oder Zweierkombinationen als Distraktoren | frage-nutzer |
| M04-119 | Lösung verraten | 2 | Frage zählt "Start, Aktion, Entscheidung, Ende" auf; nur Option 1 nennt genau diese Elemente | frage/optionen | Klammer aus der Frage streichen: "Welches UML-Diagramm ist dargestellt?" und Elementlisten aus den Optionen | frage-nutzer |
| M01-512 | Erklärung | 3 | Erklärung nennt Pixelkoordinaten, die der Lernende nie sieht | EK | "(x=190)" und "(x=550)" streichen | tippfehler |
| M04-033 | Verständlichkeit | 3 | Option 3 verdreht: "unwirksam, weil … abweichen dürfen" | optionen[2] | "abweichen dürfen" → "nicht voneinander abweichen dürfen" | tippfehler |
| M01-207 | Lösung verraten | 3 | Optionen bewerten sich selbst ("Änderungen … nicht vorgesehen/teuer" vs. "sind normal") | optionen | Wertungen aus den Optionstexten nehmen | frage-nutzer |
| M03-118 | Schwierigkeit | 3 | S3, aber nur die zwei kleinsten Wattzahlen ablesen; Stunden/Tage/Preis überflüssig; Bild enthält Rechenhinweis | frage, svg | S1 oder nach Kostendifferenz in EUR fragen | frage-nutzer |
| M01-970 | Schwierigkeit | 3 | S3 für "Klicke das Feld FEZ an" | frage | S3 → S1 | frage-nutzer |
| M01-119 | Schwierigkeit | 3 | S3, GP=0 steht im Fragetext, längerer Pfad = kritisch | frage | S3 → S1/S2 | frage-nutzer |
| M03-613 | Verständlichkeit | 3 | "IEEE-802.11-Nomenklatur (Wi-Fi 1 bis 6)": die Wi-Fi-Nummern vergibt die Wi-Fi Alliance, nicht IEEE | frage | "der Bezeichnungen der Wi-Fi Alliance" | frage-nutzer |
| M03-606 | Verständlichkeit | 3 | Option NTFS sprachlich unverständlich: "Schreib-Kompatibilität muss unterstützt werden" | optionen[1] | "… auf dem Mac nur lesbar; Schreiben braucht Zusatzsoftware" | frage-nutzer |
| M04-318 | Verständlichkeit | 3 | Prämisse ungenau: bei abgelaufener Lease sucht der Client zuerst neu; APIPA erst, wenn kein DHCP-Server antwortet (Fachwissen, ohne Websuche) | frage | "Wenn die Lease abläuft und kein DHCP-Server antwortet, …" | frage-nutzer |
| M04-538 | Lösung verraten | 3 | Schritttext 4 nennt "je Subnet +32 Adressen" und nimmt damit das Ergebnis der Schritte 1–3 vorweg | schritte[3].text, auch Varianten | Klammer streichen | frage-nutzer |
| M03-933 / M03-854 | Dublette | 3 | 933 (Hub, Switch, Router, Repeater → Schicht) ist vollständig in 854 enthalten, anderer Wissenspunkt | pool_laden, beide gelesen | 933 durch andere Komponenten ersetzen oder wissenspunkt angleichen | frage-nutzer |
| M07-105 / M01-786 | Dublette (themenübergreifend) | 3 | gleiche Kernaussage Gewährleistung gesetzlich / Garantie freiwillig, verschiedene Wissenspunkte | beide gelesen | als Gegenstücke verknüpfen | frage-nutzer |
| M06-940 / M06-024 | Verrat | 3 | wahre Aussage 1 in 940 nennt die 72-h-Frist, die 024 abfragt | beide gelesen | Aussage in 940 ersetzen | frage-nutzer |
