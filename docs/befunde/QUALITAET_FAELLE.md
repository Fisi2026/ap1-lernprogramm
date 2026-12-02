# QUALITAET_FAELLE – Qualitätsrunde Q9 (E083/E084/E087), 01.12.2026, gmail (Cloud-Orchestrator), Opus

**Nenner:** 9 Fälle mit 45 Teilaufgaben in `pool/pool_faelle.json` (`tools/pool_laden.js` `laden().faelle`; `--pruefe`: `POOL 1451 9 45`).
Alle 9 Fälle tragen `pruefungsteil: AP1` auf Fall-Ebene; Teilaufgaben haben kein eigenes `pruefungsteil` und kein Feld `wichtigkeit`.
**Ausgabe:** `_to_delete/helfer/fall.js` / `fallk.js` – je Fall das ganze Objekt (Szenario + alle Teilaufgaben mit allen Feldern) als JSON gelesen.
**Bildanteile:** keine – `grep -c '"svg"' pool/pool_faelle.json` = 0; nichts zu rendern.
**Maßstab:** `../Buch/katalog/pruefungskatalog_ocr.txt` (ZPA Nord-West 2024), Katalogkürzel wie in `QUALITAET_M01`–`M08`.
**Wichtigkeit:** Ebel 0–3 je Teil (E084), AP1 nur, wo der AP1-Katalog den Stoff nennt (E087). Weil Teilaufgaben kein Feld `wichtigkeit`
haben, stehen die Werte nur hier (kein Block BEWERTUNG-START, `tools/wichtigkeit.py --setze` gilt nur für Fragen).

## Befunde je Teilaufgabe

Spalten: E1/E2 = Ebel AP1/AP2 · V = B behalten, Ä ändern, L löschen. Teil a–e = `teilaufgaben[0..4]`.

| id | E1 | E2 | V | Katalog | Befund |
|---|---|---|---|---|---|
| FALL-01-a | 3 | 1 | B | T1-04.01 Lasten-/Pflichtenheft | sauber; Verweis 4.1 trägt (Kurs 04 Z. 33) |
| FALL-01-b | 2 | 3 | Ä | T1-04.08 einfache ER-Modelle, T2 Z. 1160–1162 | Lösung Fremdschlüssel / 1:n richtig. **Verweis-Abschnitt falsch:** „Abschnitt 4.2“ (Hardware-Auswahl) → **4.8** (Fremdschlüssel Kurs 04 Z. 1530). Hinweis: M04-014 (Kardinalitäten) steht auf E1 0 – hier 2, weil nur das einfachste 1:n abgefragt wird |
| FALL-01-c | 3 | 2 | B | T1-04.04 Lizenzarten (EULA, OEM, GNU) | GPL-Paar nennt die Weitergabe-Bedingung (Klasse A M04 sauber); Verweis 4.4 trägt |
| FALL-01-d | 2 | 1 | B | T1-04.01 Bedarfsanalyse | funktional/nichtfunktional wie Kurs 04 Z. 53; sauber |
| FALL-01-e | 1 | 1 | Ä | – (Einführungsplanung; Katalog nennt nur Projektphasen Wasserfall/Scrum, Z. 369) | **Bestand widerspricht sich selbst:** Aussage 1 „Das Bereinigen und **Übernehmen** … gehört bereits in die Planung“ = wahr, die eigene erklaerungLang ordnet „Daten übernehmen“ der Durchführung zu → „Das **Exportieren und Bereinigen** …“ (wie erklaerungLang „exportieren und bereinigen“ unter Planung). Verweis 4.1 bleibt (Kurs-Lücke → KURS_ABGLEICH) |
| FALL-02-a | 3 | 1 | B | T1-03.01 Switch, T1-03.02 OSI | sauber; Längen 49 ↔ 50 |
| FALL-02-b | 3 | 1 | B | T1-03.03 Energiekosten | 65 W × 6 h × 12 × 200 = 936 kWh; × 0,32 = 299,52 € nachgerechnet; Distraktoren 468 (3 h), 78 (ohne 12 Geräte), 1.872 (12 h) erklärt; sauber |
| FALL-02-c | 3 | 1 | B | T1-03.04 Betriebskosten, Nutzungsdauer | Arbeitsschutz über ArbSchG + ArbStättV (nicht BildscharbV – Klasse M03-609 sauber); TCO mit Entsorgung (Klasse B M03 sauber) |
| FALL-02-d | 3 | 1 | B | T1-03.04 Kostenvergleich Leasing/Kauf | Operating-Leasing: Leasinggeber bilanziert; sauber |
| FALL-02-e | 0 | 3 | Ä | T2 Z. 1360–1440 Subnetting (wie M04-002/003: E1 0) | Rechnung /27 = 30 nutzbar für 16 Geräte richtig. **Verweis falsch:** „Modul 03, Abschnitt 3.2“ – Subnetting steht in **Modul 04, Abschnitt 4.1** (Kurs 04 Z. 138) → umgesetzt. **Klasse N (AP2-Stoff in AP1-Fall)** → „Für den Nutzer“ N1 |
| FALL-03-a | 3 | 2 | B | T1-06 Verschlüsselung (Z. 892), Datenschutz | Art. 32 nennt Verschlüsselung, Art. 34 Abs. 3 lit. a richtig; Längen 47 ↔ 51; Verweis 6.1 trägt (AES Kurs 06 Z. 35) |
| FALL-03-b | 3 | 2 | B | T1-06 Schutzziele (Z. 309) | Zurechenbarkeit als viertes Ziel sauber erklärt; Begriff fehlt im Kurs 06 → KURS_ABGLEICH |
| FALL-03-c | 3 | 2 | Ä | T1-06 Datenschutz | Art. 33 (72 h ab Bekanntwerden, Abs. 4 nachreichen, Abs. 5 dokumentieren) richtig (Klasse M06 „8 Obergrenze/72 h“ sauber). **Gesetzeszitat verdreht:** erklaerungLang „liegt nach Art. 4 Nr. 12 auch dann vor, wenn Daten nur unbefugt zugänglich WERDEN KÖNNTEN“ – Art. 4 Nr. 12 nennt den **Verlust** ausdrücklich, ein „könnte“ steht dort nicht → „Nach Artikel 4 Nummer 12 DSGVO ist schon der Verlust personenbezogener Daten eine Verletzung ihres Schutzes – ein nachgewiesener Missbrauch ist nicht nötig.“ **Verweis 6.2** (Schutzbedarf) → **6.1** (Kurs 06 Z. 184–196, 72 Stunden Z. 193) |
| FALL-03-d | 3 | 2 | Ä | T1-06 Z. 892–895 Verschlüsselung, Hashwerte | AES/SHA-256 richtig. **Verweis 6.3** (Sicherheitskonzept) → **6.4** (Kurs 06 Z. 529–555) |
| FALL-03-e | 3 | 1 | Ä | T1-06 Z. 880–899 Schutzmaßnahmen, Passwort-Policy | Paket sauber, Höchstlänge-Distraktor erklärt. **Verweis 6.3** → **6.1** (TOM Kurs 06 Z. 30) |
| FALL-04-a | 3 | 1 | B | T1-01.01 Projektmerkmale (DIN 69901) | sauber; Distraktor b länger als richtige Antwort |
| FALL-04-b | 3 | 1 | B | T1-01.01 Netzplan | FEZ = FAZ + Dauer, GP = 0 → kritischer Weg; sauber |
| FALL-04-c | 3 | 1 | B | T1-01.02 Risikoanalyse | sauber; Verweis 1.2 trägt (Kurs 01 Z. 372) |
| FALL-04-d | 3 | 1 | B | T1-01 Projektphasen Wasserfall/Scrum (Z. 369) | sauber; Du-Form „Bewerte“ = Bestand (Teil 10 M03) |
| FALL-04-e | 3 | 1 | B | T1-01 SMART-Prinzip (Z. 366) | sauber; Kurs 01 Z. 68 |
| FALL-05-a | 3 | 0 | Ä | T1-02.01 Bezugskalkulation | Schema richtig. **Verweis 2.2** (Bedarfsanalyse) → **2.1** (Kurs 02 Z. 93) |
| FALL-05-b | 3 | 0 | Ä | T1-02.01 | 1.200 × 0,85 × 0,98 + 20 = 1.019,60 € nachgerechnet; 999,60 / 1.040 / 996 erklärt. **Verweis 2.2 → 2.1** |
| FALL-05-c | 3 | 0 | Ä | T1-02.01 Skonto | 20,40 € statt 24,00 €, × 12 = 43,20 € nachgerechnet. **Verweis 2.2 → 2.1** (Kurs 02 Z. 130) |
| FALL-05-d | 3 | 1 | Ä | T1-02.05 Nutzwertanalyse | sauber. **Verweis 2.3 → 2.5** (Kurs 02 Z. 587) |
| FALL-05-e | 2 | 1 | Ä | T1-03.04 Angebotsvergleich | 25 × 12 = 300 €; § 437 BGB, SLA-Reaktionszeit richtig. **Verweis 2.3 → 2.1** (Angebotsbewertung Kurs 02 Z. 68) |
| FALL-06-a | 3 | 3 | Ä | T1-05.02 PDCA, T2-03.02 | sauber. **Verweis 5.1 → 5.2** (PDCA Kurs 05 Z. 208) |
| FALL-06-b | 3 | 3 | B | T1-05.02 Testprotokoll | sauber; Begriff „Testfall“ fehlt im Kurs 05 → KURS_ABGLEICH |
| FALL-06-c | 1 | 1 | Ä | – (Qualitätskosten nicht im Katalog, wie M05-013/102) | Zuordnung Verhütung/Prüfung/Fehler richtig. **Verweis „5.3“ existiert nicht** → **5.1** (Kurs 05 Z. 51) |
| FALL-06-d | 1 | 2 | B | T2-03.02 KVP; Audit nicht im Katalog | sauber; Verweis 5.1 trägt (KVP Z. 29, Audit Z. 98) |
| FALL-06-e | 2 | 3 | B | T1-05.02 PDCA / T2-03.02 KVP | sauber; Längen: Distraktor b länger als richtige Antwort |
| FALL-07-a | 3 | 1 | B | T1-07 Werkvertrag, Dienstvertrag (Z. 951) | §§ 611, 631, 634 richtig; sauber |
| FALL-07-b | 3 | 2 | Ä | T1-07 SLA (Z. 949) | 8.760 × 0,1 % = 8,76 h; 87,6 h; 52,56 min; 43,8 min/Monat nachgerechnet. **Fachbegriff verdreht:** „werktags 8–17 Uhr, also rund 2.350 Stunden“ rechnet mit Mo–Fr (261 × 9 h), „werktags“ umfasst aber den Samstag, und Teil c leitet daraus „Freitagabend → Montagmorgen“ ab → Szenario und b/c „montags bis freitags“. **Verweis 7.2** (Leitbild) → **7.1** (SLA Kurs 07 Z. 40–55, 136–172) |
| FALL-07-c | 3 | 2 | Ä | T1-07 SLA | Aussagen richtig (Reaktions- ≠ Wiederherstellungszeit, 2,35 h). „werktags 8 bis 17 Uhr“ → „montags bis freitags …“ (wie b). **Verweis 7.2 → 7.1** |
| FALL-07-d | 3 | 1 | Ä | T1-07 Abnahme | §§ 640 Abs. 3, 641, 644, 634a richtig (Klassen M07 „§ 640 Abs. 3 pauschal“ und „Gefahr § 640“ sauber). **Verweis 7.3** (Onsite/Remote) → **7.6** (Kurs 07 Z. 735) |
| FALL-07-e | 3 | 1 | Ä | T1-07 Vertragsstörungen | Vorrang der Nacherfüllung, §§ 635–638, 323 richtig (Klasse M07 „Verzug ↔ Nacherfüllung“ sauber). **Verweis 7.4** (Organisationsformen) → **7.1** (Kurs 07 Z. 75–124) |
| FALL-08-a | 3 | 2 | Ä | T1-03.03 WLAN-Standards | 1/6/11 richtig. **Verweis 3.4** (Wirtschaftlichkeit) → **3.3** (WLAN Kurs 03 Z. 593–617); 1/6/11 fehlt im Kurs → KURS_ABGLEICH |
| FALL-08-b | 2 | 1 | Ä | T1-03.03 Strom/Leistung | 802.3af 15,4/12,95 W, at 30/25,5 W, bt 60/51 und 90/71,3 W richtig. **Verweis 3.3 → 3.1** (PoE Kurs 03 Z. 61–63) |
| FALL-08-c | 3 | 2 | Ä | T1-03.03 WLAN | 6 GHz erst mit Wi-Fi 6E (Klasse 802.11ax M03 sauber). **Verweis 3.4 → 3.3** |
| FALL-08-d | 2 | 2 | Ä | T1-03.03 WLAN | sauber. **Verweis 3.4 → 3.3** |
| FALL-08-e | 3 | 1 | Ä | T1-03.03 Übertragungsraten | 20 GB × 8 ÷ 500 Mbit/s = 320 s nachgerechnet. **Distraktorerklärung erfindet eine Rechnung:** zu „rund 40 Minuten“ steht „Faktor 8 in die falsche Richtung“ – die falsche Richtung (÷ 8) ergibt 40 **Sekunden** (Option b); 40 Minuten entstehen nur bei doppeltem Faktor (2.560 s), so sagt es auch die erklaerungLang → „Hier wurde der Faktor 8 doppelt angewendet (2.560 Sekunden), das Ergebnis ist achtmal zu groß.“ **Verweis 3.2 → 3.3** (Kurs 03 Z. 746) |
| FALL-09-a | 3 | 1 | Ä | T1-04.07 Schreibtischtest | 2 + 4 = 6 nachgerechnet. **Verweis 4.3** (Software-Auswahl) → **4.7** (Kurs 04 Z. 1371) |
| FALL-09-b | 3 | 1 | Ä | T1-04.06 Kontrollstrukturen | sauber. **Verweis 4.3 → 4.6** (Kurs 04 Z. 897–932) |
| FALL-09-c | 3 | 1 | Ä | T1-04.06 Datentypen, Kontrollstrukturen | sauber. **Verweis 4.3 → 4.6** (Kurs 04 Z. 874) |
| FALL-09-d | 2 | 1 | Ä | T1-04.06 Debugging | sauber. **Verweis 4.4** (Lizenzen) → **4.6** (Debugging Kurs 04 Z. 981); „Grenzfälle“, „sprechende Namen“ fehlen im Kurs → KURS_ABGLEICH |
| FALL-09-e | 2 | 1 | Ä | T1-04.07 Schreibtischtest; Struktogramm laut Katalog Z. 36 gestrichen | B129 (Struktogramm) bleibt nach Nutzer-Entscheid 03.09.; E1 trägt der Schreibtischtest-Teil. **Verweis 4.3 → 4.7** (Kurs 04 Z. 1166) |

## Fehlerklassen, die die Runde trifft

- **Verweis-Abschnitt falsch** (wie M06-208; Anker ist die Kursdatei, nicht der Titel): **26 von 45** Teilaufgaben zeigten auf einen
  Abschnitt, der das Thema nicht führt (u. a. „5.3“, den es in Kurs 05 nicht gibt). Der Titel hinter dem Gedankenstrich bleibt als
  Inhaltszitat (Nutzer-Entscheid 27./28.07.), nur die Nummer wird gesetzt. Belegt je Zeile mit Kurs-Zeile (`grep -n` in `0X_*.md`).
  Der Wächter 4e2 prüft nur, ob ein Abschnitt existiert – darum blieb das unbemerkt. `pool_query.js verweise` meldet die Fälle nur als
  „Thema zeigt sonst auf …“ (Kandidat, kein Urteil).
- **Bestand widerspricht sich selbst:** FALL-01-e (Aussage ↔ erklaerungLang).
- **Gesetzeszitat verdreht:** FALL-03-c (Art. 4 Nr. 12).
- **Distraktorerklärung erfindet eine Rechnung:** FALL-08-e.
- **Fachbegriff verdreht:** FALL-07-b/c („werktags“ = Mo–Sa).
- Geprüft und **sauber**: Klassen A/B (M04 GPL/Apache), M03 TCO/BildschArbV/802.11ax, M06 72 h, M07 § 640/§ 644/Nacherfüllung, Längen-Tell
  (`suite.sh didaktik` 54/54, Fall-Teilaufgaben im Nenner).

## Zählung

**45 Teilaufgaben: 18 B, 27 Ä, 0 L** (Ä = 26 Verweise in 26 Teilaufgaben plus Textänderungen in FALL-01-e, 03-c, 07-b/c, 08-e; mehrere Ä je Teilaufgabe zählen einmal).
Wichtigkeit 45/45 vergeben (nur hier). E1 = 0 nur bei FALL-02-e.

## Für den Nutzer

- **N1 – FALL-02-e Subnetting in einem AP1-Fall (Klasse N).** Gemessen: M04-002/003 („kleinstes Subnetz für n Hosts“) stehen nach
  `QUALITAET_M04.md` auf E1 0 / `pruefungsteil` AP2; Katalog Teil 1 Z. 703 nennt nur „IP-Adressen“, Subnetting steht in Teil 2
  (Z. 1360–1440). Ein Fall hat nur ein `pruefungsteil` für alle fünf Teile.
  - **(Empfohlen) Teil e auf AP1-Tiefe umschreiben** – z. B. „Welcher Adressbereich ist für das Werkstattnetz geeignet?“ (privater
    Bereich nach RFC 1918, /24 mit 254 Hosts reicht; Kurs 04 Z. 108 „private Bereiche“). Beleg: E087 (AP1 nur, wo der Katalog den Stoff
    nennt) + Einstufung M04-002. Preis: eine neue Teilaufgabe schreiben, Längen/didaktik messen.
  - Stehen lassen (Preis: der Lerner übt im AP1-Fall AP2-Stoff; AP1-Ziehung zeigt ihn weiter).
  - Teil e entfernen (Preis: Fall hat dann 4 Teile – alle anderen haben 5; Wächter für Fall-Form vorher messen).
- **N2 – Kurs-Lücken aus den Fällen** stehen in `docs/befunde/KURS_ABGLEICH.md` (Kursänderungen setzt der Lauf nicht selbst um).

## Stand Umsetzung (01.12.2026, gmail, Cloud-Orchestrator, Opus)

- Umgesetzt per Rohtext-Ersatz je Fall-Block (`_to_delete/helfer/fall_ersatz.py`: Block `"id": "FALL-0x"` bis zum nächsten Fall, alter
  Wert genau n-mal, `json.loads` vor dem Schreiben) – 32 Zeilen in `pool/pool_faelle.json` (26 Verweise, FALL-01-e,
  FALL-03-c, FALL-08-e, FALL-07 Szenario/b/c).
- Gemessen: `node tools/pool_laden.js --pruefe` → `POOL 1451 9 45` · `bash tools/suite.sh didaktik` 54 OK / 0 FEHLER.

## Umsetzung N1 (02.12.2026, E092, BUILD_LOG 351)
FALL-02-e auf AP1-Tiefe umgeschrieben: „Welcher Adressbereich ist dafür geeignet?“ – richtig 192.168.40.0/24 (RFC 1918, 254 nutzbar);
Fallen 172.32.40.0/24 (knapp außerhalb 172.16.0.0/12), 169.254.40.0/24 (APIPA), 127.0.40.0/24 (Loopback) – alle drei Begriffe stehen in
Kurs 04 Z. 117–135. Längen 75/74/80/78 (Faktor 1,067 ≤ 1,15), `schwierigkeit` 3 → 2, Verweis auf die Überschrift „IP-Adressierung: Aufbau,
Klassen und private Bereiche“.
