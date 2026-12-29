# Vorgemerkt: gmail-Claude im Terminal, gesteuert von der Leitung (A177)

**Kommt ab 04.01.2027, zusammen mit dem Nutzer.** Entscheid 29.12.2026: jetzt nur vormerken, dass es kommt und wie getestet wird; der Plan im Einzelnen folgt
beim Einrichten. Bis dahin nichts installieren.

**Idee:** Die App bleibt auf web.de. Die Leitung startet gmail als `claude -p` mit eigenem Ordner (`CLAUDE_CONFIG_DIR`), gibt einzelne Aufträge und liest
das Ergebnis. Doku: code.claude.com/docs/en/authentication („Log in with multiple accounts“), …/headless. Hier noch nicht getestet.

**So wird getestet:**
1. Anmeldung: Der Nutzer meldet sich selbst an; `claude auth status` nennt gmail, nicht web.de.
2. Kleiner Auftrag, nur lesen, dessen Antwort die Leitung selbst nachmisst.
3. Verbrauch beider Konten davor und danach: nur gmail darf steigen.
4. Nachfrage im selben Gespräch (`--resume`), dann erst eine echte Prüfrunde.

**Beachten:** Die Shell einer App-Sitzung trägt deren Variablen `CLAUDE…`/`ANTHROPIC…` (38 gemessen), vor dem Start entfernen. Kein Automat für den Kontowechsel
am Limit, keine Schreibrechte zum Beginn; Commit, Push und Release bleiben bei der Leitung mit dem Ja des Nutzers. Ob das zu „ordinary, individual usage“ passt
(…/legal-and-compliance), ist ungeklärt.
