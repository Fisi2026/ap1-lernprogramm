# TA1 – Tests aufräumen (23.12.2026)

**Ergebnis:** Kaum etwas ist überflüssig. Fünf doppelte Prüfungen sind weg. Wichtiger war der umgekehrte Fund: 14 von 28 eingebauten Fehlern in der Oberfläche fielen keinem Test auf. Dafür gibt es jetzt 14 neue Tests.

## Was gemessen wurde
| Frage | Weg | Ergebnis |
|---|---|---|
| Gibt es Tests ohne jede Zusicherung? | voller Lauf mit `--expect.requireAssertions` | keiner von 4.485; die zwei übersprungenen sind Messungen und laufen nur auf Zuruf |
| Gibt es Kopien? | Quelltext von 294 Testdateien zerlegt: gleicher Rumpf, gleiche Tabellenzeilen, Test vollständig in einem anderen enthalten | rund 35 Verdachtsstellen, fast alle prüfen mit gleichem Wortlaut eine andere Frage oder einen anderen Fragetyp; fünf echte Kopien |
| Hängen Tests von der Reihenfolge ab? | Dateien ohne Browser-Umgebung gemeinsam im selben Speicher, gemischte Reihenfolge | siehe unten |
| Beweisen die Tests der Oberfläche etwas? | Fehler in einer Wegwerf-Kopie eingebaut, zugehörige Tests gefahren | 14 von 28 blieben unbemerkt |

## Entfernt, mit beiden Läufen
| Test | Eingebauter Fehler | Der Test selbst | Fängt es auch |
|---|---|---|---|
| `urteil.test.ts`: „kennt genau freitext und erklaeren“ | ein Typ fehlt; ein Typ zu viel in `EIGENES_URTEIL` | rot, rot | `verbuchen.test.ts`: „laesst bei freitext und erklaeren den Menschen urteilen“ (rot, rot) |
| `Meldungsliste.faelle`: „ohne Schlüssel wird nichts abgefragt“ | Sperre ohne Schlüssel entfernt | rot | `meldungen.jsdom`: „ein alter Eintrag wird gelöscht und nicht benutzt“ und „fragt den Schlüssel ab …“ |
| `bewertung.a139`, Zeile „ipconfig -all“ | `-all` und `/all` sind nicht mehr derselbe Schalter | rot | `bewertung.a137`, dieselbe Zeile |
| `bewertung.a139`, Zeile „cd /var/log/“ | Schrägstrich am Pfadende bleibt stehen | rot | `bewertung.a137`, dieselbe Zeile |
| `bewertung.a139`, Zeile „192.168.1.5 / 24“ | Leerzeichen in der Netzmaske zählen | rot | `bewertung.a138`, dieselbe Zeile |

## Neu: `schirme/ta1.jsdom.test.tsx`
Jeder Test wurde mit seinem Fehler rot gesehen, sonst mit keinem: Balkenhöhe und AP2-Gebiete in der Statistik, „Morgen“ und Einzahl im Lernplan, zwei Dateien kurz nacheinander geladen, Doppelklick auf
„Ältere laden“ und „Melden“, Fehler beim Vorlesen, Umbruch, Unterliste und Startnummer im Kurstext, Sprung ohne Bewegung, Ring um das Ziel, ein Bericht je Absturz.

## Reihenfolge der Tests (Auftrag aus X17)
- `freitext.gleichheit.test.ts` stellt den Schalter für die Verneinung jetzt am Ende zurück. Vorher machte er je nach Reihenfolge Tests der Punkteliste und des Schalters rot.
- Übrig bleibt ein Grund: Vier Dateien ersetzen Module (`vi.mock`): `simablauf`, `uebenablauf`, `neutypen/gantt.mutanten`, `neutypen/netzplan_rechnen.mutanten`. Sie brauchen getrennten Speicher und stören sonst auch andere.
- **Ohne diese vier: 179 Dateien, 3.119 Tests, in zehn verschiedenen Reihenfolgen zehnmal grün.** Die Bedingung aus X17 ist damit erfüllt. Umgestellt ist nichts, das entscheidet der Nutzer (`offen.md`).

## Bewusst gelassen
- `EIGENES_URTEIL` steht im Code zweimal (`kern/verbuchen.ts`, `fragetypen/register.ts`); darum bleiben auch zwei Tests. Vorschlag in `fuer_c.md`.
- Doppelte Zeilen zwischen `bewertung.a138` und `bewertung.mutanten2`: Mutantentests werden nicht gelöscht, und A138 hält einen Nutzer-Entscheid fest.
- Tests, die nur „steht da“ prüfen (rund 80): Die Suche nach dem Text schlägt selbst fehl, wenn er fehlt. Sie beweisen also etwas.

Grenze: 28 Fehler sind eine Stichprobe an Stellen, die beim Lesen riskant aussahen, keine Quote für die ganze Oberfläche.

Voller `check.sh`: ALLES GRÜN mit 4.494 Tests (vorher 4.485); Programmcode und `v2/` unverändert.
