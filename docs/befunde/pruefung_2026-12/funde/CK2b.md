# CK2b – Schirme, zweiter Teil, dazu Hülle und Daten (23.12.2026)

Die übrigen Dateien in `schirme/`, dazu `huelle/` und `daten/` gelesen, fünf Umbauten, je ein Commit. Kein Verhalten und kein Aussehen geändert.
Die Bausteine in `components/ui/` stammen aus shadcn und bleiben, wie sie sind; dort nur nach eigenen Zusätzen gesucht (einer, in `table.tsx`).

| Umbau | Vorher | Nachher |
|---|---|---|
| Suchfeld mit Lupe; Karte „kein Treffer“; Hinweis „gibt es nicht“ | je dreimal (Glossar, Suche, Spickzettel; Kurs, Kurzseiten, Spickzettel) | `Suchfeld.tsx`, `Nichtgefunden.tsx` |
| Fließtext und Tabelle aus Markdown | im Kurs und im Spickzettel je einmal ausgeschrieben | `Fliesstext.tsx` |
| Platz am unteren Rand für die zwei Hinweise | zweimal, samt Abstand zur unteren Leiste | `huelle/UntererRand.tsx` |
| Weg ins Netz (`fetch`) | fünfmal | `netz` in `kern/meldeversand.ts` |
| Rückfrage vor Ersetzen und Löschen; doppelter Name für den Reiter im Glossar | Kasten zweimal, `reiter` und `offen` für dasselbe | `Rueckfrage` in `LernstandDatei.tsx`, nur noch `offen` |

## Nachweis
- Eigene Aufzeichnung: 182 Bilder, meist das vollständige HTML von Glossar, Suche, Spickzettel, Kurs, Kurzseiten, Einstellungen mit Sicherungen, Melden, Meldungsliste, Statistik, den Hinweisen (Handy und PC) und beiden Absturzkästen, dazu Fokus und Netzaufrufe. Nach jedem Umbau Zeichen für Zeichen gleich. Sie liegt nicht im Repo.
- Voller `check.sh`: ALLES GRÜN. Ausgelieferter Programmcode zusammen 745 Byte kleiner; das Startbündel wuchs um 121 Byte (553,21 kB), weil es die Namen von vier neuen Teildateien kennt. Funktionen über 50 Zeilen 16 statt 17, Grenze nachgezogen.
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt): alle fünf Umbauten klarer, kein Unterschied im Verhalten gefunden. Seine Rückfrage, ob der Spickzettel Umbrüche oder Links kennt, ist geklärt: Sein Typ `Teil` hat beide nicht.

## Bewusst gelassen
- **Aufklappzeile mit Pfeil** (zehn Stellen): Jede hat einen eigenen Gruppennamen in den Klassen, weil sie ineinander stecken. Eine gemeinsame Fassung müsste die Klassen ändern.
- `Bereichsgrenze` und `Wurzelgrenze`: ähnliche Kästen, aber andere Knöpfe, Texte und Überschriften. Die letzte Grenze soll außerdem von möglichst wenig abhängen.
- Liste und Zitat in Kurs und Spickzettel: Der Kurs hat Ebenen, Startnummer und mehrere Zeilen, der Spickzettel nicht.
- Gebietsliste und Gebietstabelle in der Statistik: gleicher Inhalt, aber anderer Aufbau für Handy und PC.
- Typ `GeheZu` in Kurs, Kurzseiten und Suche: Jeder Schirm nennt nur die Ziele, die er braucht.
- `aktualisierung.ts`, `useSerienLauf.ts`, `laden.ts`: gelesen, nichts zu kürzen.
