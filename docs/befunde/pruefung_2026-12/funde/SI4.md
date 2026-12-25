# SI4 – Git-Verlauf nach Schlüsseln und privaten Daten durchsucht

Nur gelesen, nichts geändert, Verlauf nicht umgeschrieben. Klon vorher vollständig geholt.

- **Umfang:** alle Zweige und Markierungen mit 437 Commits (5.901 Dateistände, dazu Commit-Texte und Autoren), dazu die Stände der Pull Requests
  (weitere 224 Commits, 123 Dateistände).
- **Gesucht:** 14 Muster für Schlüssel (GitHub, AWS, Anthropic, OpenAI, Slack, Google, Cloudflare, Stripe, npm, Telegram, Discord, private Schlüssel,
  Anmeldung in Adressen, JWT), Zuweisungen wie `token = …`, lange Zufallsfolgen; E-Mail, Telefon, IBAN, Rechnerpfade und Gerätenamen.
- **Schlüssel: 0 Funde.** Es muss nichts gesperrt werden.
- **Private Daten: 2 Funde**, beide gering. Einzelheiten in der Sitzung.
- **Grenze:** Bilder (6 PNG) wurden nur nach Schlüsselmustern durchsucht, nicht angesehen. Zufallsfolgen in `v2/assets` und Sperrdateien sind ausgelassen;
  die Schlüsselmuster liefen auch dort. Gelöschte Zweige ohne Pull Request sind nicht mehr erreichbar.
