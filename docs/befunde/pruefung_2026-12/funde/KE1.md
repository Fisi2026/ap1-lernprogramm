# KE1 – Kontrolle vor der Endprüfung (23.12.2026)

Voller `check.sh` mit `CI=true`: **ALLES GRÜN**, Baum b8f53b47a825 (vor den Berichtszeilen), 4752 Tests (Untergrenze von 4702 nachgezogen), Testabdeckung 98,59 % der Anweisungen und 94,84 % der Zweige, `v2/` neu gebaut. Das ist der erste volle Lauf nach allen Z-Paketen.

| Zusätzlich (sonst nur auf GitHub) | Ergebnis |
|---|---|
| Rauchtest in Chrome | grün |
| axe in Chrome | grün, 78 Ansichten, 0 Verstöße |
| Semgrep | 80 Regeln, 0 Funde |
| Offline und Update (`offline.js`) | 8 von 8 Punkten |

## Rot und behoben
- **Qualitätsgrenze:** `paareAus` in `rechenweg_zeile.ts` war seit Z315 und Z319 zu verschachtelt (Wert 19, erlaubt 15). In kleine Funktionen geteilt, das Verhalten ist gleich: 15.061 Texte mit 15.957 Gleichungen aus Pool, Messungen und Tests, vorher und nachher ohne Unterschied.
- **Schnappschuss Lexikon:** „Duales System (Berufsausbildung)“ ist gewollt (Z307), erneuert.

## Punkte aus `fuer_c.md` behoben (Tests zuerst rot)
- **Fehlerbericht:** Der Server nimmt als Version nur noch nichts oder die Form 1.2.3 an. Die App sendet immer diese Form (`appversion.config.ts` bricht den Bau sonst ab).
- **Schließknopf der Dialoge** hieß für Vorleseprogramme „Close“, jetzt „Schließen“ (HA1).
- **Fokus:** Nach „Alle Module“ und „Alle Kurzseiten“ war er verloren, jetzt steht er auf der Überschrift (KS5).

Gegenprüfung (Sonnet, eigene Kopie, 10 Fälle zum Fokus) bestätigt alle drei. Im Browser bei 390 px angesehen, der Fokus zusätzlich bei 1280 px gemessen. Die Teilung von `paareAus` ist nur durch den Vergleich oben geprüft.

## Grenzen
- Ein Klick auf „Kurs“ in der Navigation, während ein Abschnitt offen ist, setzt den Fokus jetzt auch auf die Überschrift. Eine unbekannte Adresse `#spickzettel=x` lässt ihn weiter auf der Seite.
- Bilder haben weiter keine inhaltliche Beschreibung (X08), das steht als Vorschlag in `offen.md`.
- Mutationstest nicht gemessen (nur Nachtlauf).
