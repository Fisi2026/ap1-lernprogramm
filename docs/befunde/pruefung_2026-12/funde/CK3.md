# CK3 – Fragetypen: gemeinsamer Aufbau (23.12.2026)

Alle 28 Typen in `neu/src/fragetypen/` gelesen. Drei Muster standen mehrfach da und haben jetzt je eine Stelle. Kein Verhalten und kein Aussehen geändert.

| Umbau | Vorher | Nachher |
|---|---|---|
| Bestätigung der sieben Typen aus `kern/neutypen/` | derselbe Aufruf mit sieben Angaben siebenmal | `NeuBestaetigung` in `Bestaetigung.tsx` |
| Lösungskasten nach dem Prüfen | Rahmen und Überschrift sechsmal ausgeschrieben | `Loesungskasten.tsx` |
| Stelle setzen oder leeren (Zuordnung, Matrix, Beschriftung, Baukasten) | viermal | `mitStelle` in `stelle.ts` |

## Nachweis
- Eigene Aufzeichnung: das vollständige HTML aller Fragen je Typ, mit leerer, richtiger und falscher Antwort, offen, gesperrt, aufgegeben und nur zur Anzeige. 19.460 Bilder in 27 Typen, nach jedem Umbau Zeichen für Zeichen gleich; der 28., der Generator, blieb unverändert. Sie war nur für dieses Paket und liegt nicht im Repo.
- 582 Tests zu Fragetypen und Schnappschüssen nach jedem Umbau grün, kein Test geändert. Drei eingebaute Fehler (Stelle bleibt stehen, Haken im Verlauf, Haken nach dem Aufgeben) fielen alle auf.
- Voller `check.sh`: ALLES GRÜN. Bündel 553,24 kB (vorher 554,45). Doppelter Code 7 statt 9 Stellen, Grenze danach nachgezogen.
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt): alle drei Umbauten klarer, kein Unterschied im Verhalten gefunden.

## Bewusst gelassen
- **Ein gemeinsames Gerüst für alle Typen:** Sie teilen nur den äußeren Rahmen. Eingabe, Antwortform und Lösung sind je Typ anders, ein Gerüst bräuchte für jeden eigene Schalter.
- Wert an einer Listenstelle setzen (Dropdown, Lückentext, Konsole, Rechnen, Generator, Mtf): je eine Zeile mit anderem Leerwert. Eine Funktion mit fünf Angaben wäre nicht klarer.
- Drei Kästen mit größerem Abstand (Musterlösung bei Code und Freitext, Lösungsweg im Generator): Zusammenlegen hieße Aussehen ändern oder einen Schalter einbauen.
- `Matrix` zeigt ihre Lösung nicht über `RichtigWaere`, weil lange Lösungen dort als Liste erscheinen. Das wäre eine Änderung am Aussehen (Hinweis für A4).
- Struktogramm berechnet die Urteile nach dem Prüfen zweimal: Der Hinweis auf überzählige Blöcke braucht sie auch.
