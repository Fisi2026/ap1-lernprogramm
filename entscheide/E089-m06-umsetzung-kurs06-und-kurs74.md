# E089 – M06: alle 39 Ä umsetzen; Kurs 06 korrigieren und ergänzen; Kurs 7.4 um Sparten und Prokura ergänzen; Release v2.14.5
**Status:** angenommen (01.12.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 337

## Kontext
Die Qualitätsrunde Q6 hat alle 232 M06-Fragen gelesen (`docs/befunde/QUALITAET_M06.md`: 193 B, 39 Ä, 0 L), die acht Bildfragen
gerendert und die Fehlerklassen 1–13 poolweit nachgescannt (außerhalb der M06-Ä kein neuer Fall). Mehrere Ä haben ihre Wurzel im
Kurs 06: die IDS-Einleitung in 6.4 nennt „Port 443“ als Beispiel für erkannte Inhalte und widerspricht dem eigenen Absatz zur
Verschlüsselung; 6.1/6.4 empfehlen „SHA-256 + Salt“ für Passwörter. Andere Fragen fragen Begriffe ab, die im Verweisziel fehlen
(Art. 12-Frist, Marktortprinzip, Strukturanalyse, ECDHE, präventiv/reaktiv, Incident-Response-Phasen, Passwort-Manager).
Aus Q5 offen: M07-312, 710/712, 714 sind richtig (B), gehen aber über Kurs 7.4 hinaus.

## Entscheid
1. **Pool:** Alle 39 Ä werden genau wie in den Ä-Zeilen von `QUALITAET_M06.md` beschrieben umgesetzt.
2. **Kurs 06:** Widersprüche korrigieren (IDS/Port 443, Passwort-Hash → bcrypt/scrypt/Argon2), Datenschutz ergänzen (Art. 12 Abs. 3,
   Art. 3 Marktortprinzip), Sicherheit ergänzen (Strukturanalyse, ECDHE/Forward Secrecy, präventiv/reaktiv, fünf
   Incident-Response-Phasen, Passwort-Manager). Spickzettel auf dieselben Sätze prüfen.
3. **Kurs 7.4:** Spartenorganisation, Prokura (Erteilung, Übertragbarkeit, deklaratorische Eintragung), § 54 Abs. 2 HGB ergänzen.
4. **Ablauf:** Befund jetzt committen (BUILD_LOG 337), Umsetzung in eigener Sitzung (BUILD_LOG 338), Release **v2.14.5**.

## Folgen
Fachfehler-Korrekturen (Art. 32/MFA, Art. 33 „spätestens“, eIDAS, Passwort-Hash) bekommen Anker in `begriffe_belegt.json` mit
Gegenprobe am Ur-Zustand. Danach Q7 M04, dann M03.
