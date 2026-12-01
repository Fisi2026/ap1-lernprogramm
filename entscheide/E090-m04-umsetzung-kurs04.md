# E090 – M04: alle 43 Ä plus 3 Zusatz-Ä umsetzen; Kurs 04 K1–K4 korrigieren; Release v2.14.6
**Status:** angenommen (01.12.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 340

## Kontext
Die Qualitätsrunde Q7 hat alle 285 M04-Fragen gelesen (`docs/befunde/QUALITAET_M04.md`: 242 B, 43 Ä, 0 L), die zwölf Bildfragen
gerendert und die Fehlerklassen A–M poolweit nachgescannt. Der Nachscan fand drei Zusatz-Ä außerhalb M04 (Klasse M, `akzeptiert`
zu eng): M06-943 (Salt/Hashwert), M07-932 (SLA), M05-952 (KVP/Plan/Check). Kurs 04 trägt vier Befunde: K1 Z. 518 Apache als
GPL-Beispiel (Wurzel von M04-009), K2 Z. 756–766 Praxisbeispiel APIPA + erfolgreicher ping auf 192.168.1.1, K3 Z. 1210/1433
`<<extend>>`-Pfeil vom Basis- zum Erweiterungsfall (vgl. M04-111), K4 Z. 1246–1247 abstrakte Klasse „mindestens eine abstrakte
Methode“ (Wurzel von M04-209).

## Entscheid
1. **Pool:** Alle 43 Ä genau wie in den Ä-Zeilen von `QUALITAET_M04.md` beschrieben umsetzen (darin M04-981 `ss -tulpn` in
   `akzeptiert`), dazu die 3 Zusatz-Ä M06-943, M07-932, M05-952 (Ergänzungen in `akzeptiert`).
2. **Kurs 04:** K1–K4 korrigieren (K1 „Apache“ aus der GPL-Zeile streichen; K2 Praxisbeispiel in sich stimmig machen; K3
   extend-Pfeil vom erweiternden zum Basisfall; K4 „kann abstrakte Methoden enthalten“). ISO-9241-110-Namen bleiben (kein Ä).
   Spickzettel auf dieselben Sätze prüfen.
3. **Ablauf:** Befund und Entscheid jetzt committen (BUILD_LOG 340), Umsetzung in eigener Sitzung, Release **v2.14.6**.

## Folgen
Fachfehler-Korrekturen (Klasse A GPL ohne Weitergabe, B Apache/GPL, I abstrakte Klasse, K Fremdschlüssel) bekommen Anker in
`begriffe_belegt.json` mit Gegenprobe am Ur-Zustand. Danach Q8 M03 (dort auch M03-743 „FK03“, M03-314 „kontrollrechnung“,
M03-612 vier Maßnahmen/pflicht 3, M03-311 Lücke 4 „IT“).
