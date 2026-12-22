# Vorschläge für Funktionen (nichts davon ist gebaut)

## 1. Sprachmodell als zweite Meinung bei offenen Antworten (BR5, BR6)
- **Nutzen, gemessen an 560 Testantworten:** falsche Aussagen anerkannt 31 % heute, 2 % mit Haiku, 0 % mit Sonnet; richtige zu streng 20 % heute, 0 % mit beiden.
  Das ist eine Obergrenze: Antworten und Prüferurteile stammen selbst von einem Sprachmodell (`funde/BR5.md`).
- **Kosten:** etwa 0,18 US-Dollar (Haiku) oder 3,60 US-Dollar (Sonnet) je 1.000 Antworten, Mengen angenommen (`bewertung_recherche.md`).
- **Datenschutz:** Die Antwort verlässt das Gerät und geht an einen Anbieter. Nötig wären Einwilligung, Datenschutzhinweis und Schutz vor Missbrauch des Zugangs.
- **Offline:** geht dort nicht, der heutige Vorschlag bliebe als Ersatz.
- **Vorher:** mit 50 bis 100 echten Antworten und dem Urteil eines echten Prüfers nachmessen.

## 2. Satzmodell im Browser – nicht empfohlen
118 MB Übertragung, hält 64 % der falschen Aussagen für richtig (heute 31 %).

## 3. Typische falsche Aussagen je Frage hinterlegen – nicht empfohlen
Senkt falsche Anerkennungen von 31 auf 27 %, kostet rund 1.500 zu prüfende Einträge im Pool (`funde/BR6.md`).
