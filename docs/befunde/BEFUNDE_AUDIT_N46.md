# BEFUNDE_AUDIT_N46 – Neuprüfung 03.12.2026 (A73 Teil 2, N46 „Abschluss“)

Nutzer-Entscheid 03.12.2026: „Audit-Befund, ohne Fixes“. Nur gelesen und gemessen, kein Code geändert.

**Stand:** Version 2.14.15, lokal `4b1cc84`; `git diff --stat HEAD origin/main` (`6994055`) ist leer.
**Rahmen:** wie 09.10. (`BEFUNDE_AUDIT.md`): OWASP Top 10:2025, OWASP ASVS 5.0.0 Level 1 (einzelne L2-Punkte sind als L2 markiert; Anforderungstexte aus
`OWASP/ASVS` Tag `v5.0.0`, flat.json), OpenSSF Scorecard, WCAG 2.2 AA, DSGVO Art. 13.
**Live:** `https://ap1-lernprogramm.fisi2026lernapp.workers.dev` (nur GET/OPTIONS, nichts geschrieben).

## Zusammenfassung

| Schwere | Anzahl | Nummern |
|---|---|---|
| hoch | 0 | – |
| mittel | 2 | N46-1, N46-2 |
| niedrig | 7 | N46-3 … N46-9 |
| Hinweis | 11 | N46-10 … N46-20 |

## Befunde

| Nr / Prüfpunkt | Norm-Stelle | Befund | Schwere | Beleg | Vorschlag |
|---|---|---|---|---|---|
| **N46-1** Deploy-Geheimnis | A03/A08:2025; ASVS 13.3.2 (L2, geringstes Recht) | `CLOUDFLARE_API_TOKEN` steht als `env` am ganzen Job `deploy`. Damit sehen ihn alle Schritte, auch `npm ci` mit Installations-Skripten fremder Pakete; derselbe Job hat `id-token: write` und `attestations: write`. Ausnutzbar nur über ein kompromittiertes, im Lockfile festgehaltenes Paket – die Folge wäre eine fremde App live. | mittel | `.github/workflows/ci.yml`, Job `deploy`, Block `env:` und Schritt „wrangler nach Lockfile“ (`npm ci` ohne `--ignore-scripts`); Wurzel-Lockfile `hasInstallScript`: `esbuild@0.28.2`, `workerd@1.20261123.1`, `fsevents@2.3.3` | `env` nur an die vier wrangler-Schritte; `npm ci --ignore-scripts` prüfen (ob wrangler dann läuft: ungemessen) |
| **N46-2** Fokus an Hotspot-Zonen | WCAG 2.2 SC 2.4.7 Fokus sichtbar (AA) | Die anklickbaren SVG-Zonen sind per Tab erreichbar (`tabIndex={0}`), tragen aber `outline-none` und haben keinen `focus-visible`-Stil; Strich und Füllung ändern sich nur bei Auswahl/Prüfung. Wer die Tastatur nutzt, sieht nicht, welche Zone den Fokus hat. 39 Hotspot-Fragen. **Nur am Code gemessen, im Browser nicht nachgestellt.** axe prüft dieses Kriterium nicht. | mittel | `neu/src/fragetypen/Hotspot.tsx:69-90` (`className={cn("cursor-pointer outline-none", …)}`); `grep -c focus neu/src/index.css neu/src/shadcn-tailwind.css` → 0/0; Zählung `"typ": "hotspot"` in `pool/*.json` → 39 | `focus-visible:`-Strich (z. B. dicker, Ringfarbe) an der Zone, dann im Browser per Tab nachsehen |
| **N46-3** Alte TLS-Fassungen | ASVS 12.1.1 (L1): nur TLS 1.2 und 1.3 | Der Server nimmt TLS 1.0 und 1.1 an. Am 09.10. „nicht gemessen“. | niedrig | Node `tls.connect` mit `minVersion=maxVersion`, `SECLEVEL=0`: `TLSv1`, `TLSv1.1`, `TLSv1.2`, `TLSv1.3` verbunden; `curl --tlsv1.0 --tls-max 1.0` → 200 | Mindest-TLS lässt sich auf `*.workers.dev` vermutlich nicht einstellen (**angenommen**); mit eigener Domain „Minimum TLS 1.2“, sonst als Restrisiko festhalten |
| **N46-4** Klartext-HTTP | ASVS 12.2.1 (L1): kein Rückfall auf unverschlüsselt | `http://` wird beantwortet statt umgeleitet/abgewiesen (Seite 200, API 401). Browser gehen wegen `.dev`-Preload nie per HTTP (Wertung 09.10. „kein Befund“, **angenommen**, nicht neu gemessen); Werkzeuge/Skripte könnten den Admin-Schlüssel im Klartext senden. | niedrig | `curl -D - http://…/` → `200 OK`; `curl http://…/api/meldungen` → 401 ohne Umleitung | Im Worker `http:` mit 301/403 beantworten (Assets laufen nicht durch den Worker) oder „Always Use HTTPS“ an eigener Domain |
| **N46-5** HSTS fehlt an der API | ASVS 3.4.1 (L1): HSTS an **allen** Antworten; 3.4.5 (L2) Referrer-Policy | API-Antworten haben CSP, nosniff, XFO, no-store – aber weder `Strict-Transport-Security` noch `Referrer-Policy`. `includeSubDomains` fehlt überall (erst ab L2 verlangt). | niedrig | `neu/src/server/api.ts:63-69` (`API_KOEPFE`); `curl -i …/api/meldungen` → keine HSTS-Zeile; `…/` → `max-age=31536000` | Beide Köpfe in `API_KOEPFE` ergänzen, Test dazu |
| **N46-6** Keine Fristen für Abhängigkeits-Lücken | ASVS 15.1.1 (L1) dokumentierte, risikobasierte Fristen; 15.2.1 (L1) | Weder `SECURITY.md` noch `regeln/git.md` nennen, bis wann eine verwundbare Komponente ersetzt wird. Ohne Frist ist 15.2.1 nicht prüfbar. `neu/` bekommt zudem bewusst keine Versions-PRs. | niedrig | `grep -rniE 'Frist\|bis spätestens' SECURITY.md regeln/git.md` → 0; `.github/dependabot.yml` `open-pull-requests-limit: 0` (neu, pip) | Drei Zeilen: hoch/mittel/niedrig → Tage, getrennt Laufzeit/Entwicklung |
| **N46-7** `ws` in den Betriebswerkzeugen | A03:2025; ASVS 15.2.1 | 3 × „high“ (`wrangler` → `miniflare` → `ws@8.21.0`, GHSA-37g9-w4hg-h9qr, Speicher-DoS). Nur Entwicklung/Deploy, nichts beim Lerner. Dependabot-Alarm ist `auto_dismissed`, taucht also nicht als offen auf. Auch `wrangler@4.170.0` bringt noch `ws 8.21.0`. | niedrig | Wurzel: `npm audit` → 3 high, `npm audit --omit=dev` → 0; `neu/` und `.tooling/`: 0; `gh api …/dependabot/alerts` → `auto_dismissed ws`; `npm view` (wrangler 4.170.0 → miniflare → ws 8.21.0; ws aktuell 8.23.1) | Abwarten und Frist setzen, oder `overrides` auf `ws ≥ 8.23.0` (Verträglichkeit ungemessen) |
| **N46-8** Sicherheitsereignisse unsichtbar | A09:2025; ASVS 16.3.1 / 16.3.3 (L2) | Falscher Schlüssel (401), Bremse (429), fremde Herkunft (403) werden nicht protokolliert; Invocation-Logs sind (richtigerweise) aus. Rateversuche am Admin-Zugang fallen niemandem auf. | niedrig | `neu/src/server/api.ts:133-139, 214-217` ohne Protokoll; einziges `console.error` in `worker.ts:19` (Absturz, Cron); `wrangler.jsonc` `invocation_logs:false` | Ereigniszeile ohne IP/Körper (`auth_fehlgeschlagen`, `gebremst`) |
| **N46-9** Tagesgrenze als Sperre für alle | A06:2025; ASVS 2.4.1 (L2) | Die Grenzen 500 Meldungen / 200 Fehlerberichte je Tag gelten für alle zusammen. Mit wechselnden Gerätekennungen füllt ein einzelner Absender sie (10/min je IP) und sperrt echte Lerner bis zu 24 h; offene Meldungen werden nie gelöscht, D1 wächst. Bremse fällt bei Fehler offen aus (bewusst). Rest zu NA6. | niedrig | `regeln.ts` `GRENZEN.gesamtProTag: 500`; `fehlerregeln.ts` 200; `wrangler.jsonc` `ratelimits` 10/60; `api.ts:118-122, 143-148`. Nicht live ausprobiert (Lasttest) | Zusätzliche Tagesgrenze je IP-unabhängigem Merkmal oder Turnstile erst bei Missbrauch; als Risiko festhalten |
| N46-10 `charset` fehlt bei Assets | ASVS 4.1.1 (L1) | HTML und Skripte kommen als `text/html` / `text/javascript` ohne `charset`. Wirkung gering: `<meta charset="UTF-8">` und nosniff vorhanden. | Hinweis | `curl -D - …/` → `Content-Type: text/html`; `…/app-sw.js` → `text/javascript` | `Content-Type` in `_headers` setzen (ob Cloudflare das überschreiben lässt: ungemessen) |
| N46-11 Admin-Schlüssel dauerhaft im Browser | ASVS 14.3.1 (L1) | Wie ND2: `localStorage`. „Schlüssel vergessen“ ist vorhanden; kein automatisches Ende. Bewusster Nutzer-Entscheid 09.10. | Hinweis | `neu/src/schirme/Meldungsliste.tsx:35-40, 151-152` | bleibt (Entscheid) |
| N46-12 Offene Meldungen ohne Frist | DSGVO Art. 5 Abs. 1 lit. e; A06 | Wie ND6, unverändert. | Hinweis | `api.ts:55, 143-148` | Nutzer-Entscheid |
| N46-13 Datenschutztext | DSGVO Art. 13; ASVS 14.2.4 (L2) | Nicht erwähnt: gelöschte Zeilen bleiben bis 30 Tage über D1 Time Travel wiederherstellbar; Worker-Fehler gehen nach Workers Logs (ohne Personenbezug). Die Gerätekennung ist für Lerner nicht ablesbar – eine Auskunft/Löschung lässt sich schwer zuordnen. | Hinweis (keine Rechtsberatung) | `neu/src/schirme/Datenschutz.tsx`; `DEPLOY.md:91` (30 Tage); `meldeversand.ts` `S_GERAET` | Ein Satz zu Wiederherstellungsfrist; ggf. Kennung in den Einstellungen anzeigen |
| N46-14 CodeQL blockiert nicht | A08:2025; Scorecard Branch-Protection | Pflicht-Checks sind nur `check.sh (voll)` und Semgrep; CodeQL läuft auf PRs, ist aber keine Merge-Bedingung. 0 Pflicht-Reviews, „Zweig aktuell“ nicht verlangt (E70). | Hinweis | `gh api …/rulesets/<id>`: `required_status_checks` 2 Kontexte, `strict…:false`, `required_approving_review_count:0` | CodeQL als Pflicht-Check / `code_scanning`-Regel |
| N46-15 Scorecard unter dem Ziel | Scorecard; N41 S6 (Ziel ≥ 8) | **7,2** (30.11.2026, Commit `263421c`). Unter 10: Code-Review 0, Maintained 0 (Repo < 90 Tage), CII-Best-Practices 0, Contributors 0, Branch-Protection 3, License 9; Packaging/Signed-Releases n. a. (-1). Alle übrigen 10. | Hinweis | `curl api.securityscorecards.dev/projects/github.com/Fisi2026/ap1-lernprogramm`; Lauf `46451749771` success | Maintained löst sich mit der Zeit; Rest ist Einzelentwickler-bedingt – Ziel anpassen oder CII-Plakette |
| N46-16 `style-src 'unsafe-inline'`, Trusted-Types-Politik reicht SVG durch | A05/A02; ASVS 1.3 | Wie AUD-C8: vertretbar (Radix-Stile). `createHTML` prüft selbst nichts; Schutz ist der Pool-Test `daten/svg.test.ts` (Pool ist eigener Inhalt). | Hinweis | Live-CSP-Kopf; `neu/src/lib/vertrauen.ts` | keine Handlung |
| N46-17 `security.txt` fehlt | RFC 9116 (nicht Teil von ASVS L1) | Meldeweg steht in `SECURITY.md` (private Meldung aktiv), nicht an der Web-Adresse. | Hinweis | `curl …/.well-known/security.txt` → 404; `gh api …/private-vulnerability-reporting` → `enabled:true` | optional Datei mit Verweis auf GitHub |
| N46-18 Seitentitel je Bereich gleich | WCAG 2.4.2 (A) | Einseiten-App: `document.title` wird nie gesetzt; Tab/Vorlesen sagt in jedem Bereich dasselbe. Der Titel beschreibt die App, daher kein klarer Verstoß. | Hinweis | `grep -rn 'document.title' neu/src` → 0; `neu/index.html` `<title>` | Titel je Bereich setzen |
| N46-19 Fokus beim Bereichswechsel | WCAG 2.4.3 (A) | Kein gezieltes Setzen des Fokus nach Navigation, keine Sprungmarke (Landmarken `nav`/`main`/`h1` vorhanden, damit 2.4.1 erfüllbar). Wirkung mit Screenreader **angenommen**, nicht erprobt. | Hinweis | `grep` auf `.focus(` → nur `components/ui/input-group.tsx:61`; `App.tsx:183`, `Schiene.tsx:92`, `Kopf.tsx:23-25` | Beim Bereichswechsel Fokus auf `h1` |
| N46-20 axe-Ratsche | WCAG 2.5.3 (A), 2.1.1 (A) | Eingefroren mit A73 Teil 1 (`tools/sichtpruefung/axe_grenzen.json`, 72 Ansichten, gemessen auf `v2/` von 4b1cc84, Windows-Edge): `label-content-name-mismatch: 14` (unterricht@1280 7 + unterricht@390 7) und `scrollable-region-focusable: 2` (stat@390 1, frage:trace@390 1). Linux-Chrome in der CI nicht vorab gemessen. | Hinweis | `node tools/sichtpruefung/axe.js` | Die 16 Elemente ansehen und je Regel einstufen (Aufgabe A75) |

## Prüfpunkte ohne Befund

| Prüfpunkt | Norm-Stelle | Beleg |
|---|---|---|
| Zugriff: Liste/Status nur mit Schlüssel, ≥ 16 Zeichen sonst gesperrt, Bremse vor dem Vergleich, Vergleich in fester Zeit, `geraet` geht nie hinaus | A01, A07; ASVS 8.2.1, 8.2.2, 8.3.1, 6.3.1, 15.3.1 | `api.ts:124-130, 212-236`; `regeln.ts` `gleicherSchluessel`; live `/api/meldungen` → 401 |
| CSRF/CORS: nur `application/json` und eigene Herkunft, keine CORS-Freigabe | ASVS 3.5.1–3.5.3, 3.4.2 | `api.ts:106-114`; live `OPTIONS /api/meldung` mit fremder Herkunft → 405 ohne `access-control-*` |
| Eingabe: Positivlisten (Frage-ID, Grund, Bereich, Status), Längen, Körper 4096 Byte gestreamt, `vor` geprüft | ASVS 2.2.1, 2.2.2; A05 | `regeln.ts`, `fehlerregeln.ts`, `api.ts:76-102, 221-225` |
| SQL nur parametrisiert; zusammengesetzt werden feste Textstücke | ASVS 1.2.4 | `api.ts:164-251` |
| Ausgabe: JSON mit nosniff; Texte rendert React; HTML nur Pool-SVG über Trusted Types; kein `eval`/`new Function` | ASVS 1.2.1, 1.3.2, 3.2.1, 3.2.2 | `grep dangerouslySetInnerHTML\|innerHTML\|eval(` → nur `Bildflaeche.tsx`, `Hotspot.tsx` |
| Fehlerbehandlung: nach außen nur „interner Fehler“, Protokoll ohne Körper/IP/Kennung; Cron-Fehler gefangen; Fehlerbericht zweifach geschwärzt | A10; ASVS 16.2.5 | `worker.ts`, `fehlerregeln.ts` `schwaerze` |
| Service Worker: nur GET, eigene Herkunft, `/api/*` nie gecacht, räumt nur eigene Caches | ASVS 3.5, 14.3 | `neu/sw/vorlage.js`, `v2/app-sw.js` |
| Kopfzeilen der App: CSP + Trusted Types, HSTS 1 Jahr, nosniff, DENY, no-referrer, Permissions-Policy, COOP – auch auf 404 und 307 | A02; ASVS 3.4.x | `curl -D -` auf `/`, `/app-sw.js`, `/index.html`, `/nichtda` |
| Keine Quelltextkarte, kein `.git`, `_headers` nicht abrufbar | ASVS 13.4.1 | 404 für `…/index-DvlOYaHP.js.map`, `/.git/config`, `/_headers` |
| Konfiguration: ausgeliefert nur `v2/`, Worker nur `/api/*`, keine Geheimnisse in `wrangler.jsonc` | A02 | `wrangler.jsonc` |
| Admin-Schlüssel im Kopf, nicht in der URL | ASVS 14.2.1 | `Meldungsliste.tsx` `hole`, `setzeStatus` |
| Workflows: `permissions: {}` als Vorgabe, je Job benannt; alle Actions am SHA; `persist-credentials:false`; SHA-Pflicht und Erlaubt-Liste; Standardrecht `read` | A08; Scorecard Token-Permissions/Pinned-Dependencies | sieben Dateien gelesen (`ci`, `codeql`, `scorecard`, `live`, `mutation`, `dora`, `werkzeuge`); `gh api …/actions/permissions*` |
| Alarme: Code Scanning 0, Secret Scanning 0 (Push-Schutz an), Dependabot offen 0 | A03 | `gh api …/code-scanning/alerts?state=open`, `…/secret-scanning/alerts`, `…/dependabot/alerts` |
| `npm audit --omit=dev` in `neu/`: **0** (auch Wurzel und `.tooling`) | A03 | Befehl je Ordner → `found 0 vulnerabilities` |
| Kryptografie: kein eigenes Verfahren; SHA-256 nur für den Vergleich, `crypto.randomUUID` für die Kennung | A04 | `regeln.ts`, `meldeversand.ts` |
| Authz- und Prüfregeln dokumentiert | ASVS 2.1.1, 6.1.1, 8.1.1 | Kopfkommentare `api.ts`, `regeln.ts`, `fehlerregeln.ts`; `DEPLOY.md:168-176` |
| WCAG am Code: `lang="de"`, Zoom nicht gesperrt, `nav`/`main`/`h1`, Statusmeldungen (`aria-live`, `role="alert"`), Reihenfolge mit Pfeilknöpfen als Ersatz fürs Ziehen, Hotspot mit Enter/Leertaste und `aria-pressed`, Passwortfeld ohne Einfügesperre, Rechner-Tasten wirken nur bei Fokus im Rechner | 3.1.1, 1.4.4, 2.4.1, 4.1.3, 2.5.7, 2.1.1, 3.3.8, 2.1.4 | `neu/index.html`, `Reihenfolge.tsx`, `Hotspot.tsx`, `Meldungsliste.tsx:125`, `Rechner.tsx:80-93` |
| Live-Wächter läuft täglich und meldet 0 Befunde | A09 | Lauf `47043456525` 03.12. 05:33 UTC: `[live] 0 Befund(e)`; Mutation 03.12. success |

Nicht anwendbar (ASVS L1): Cookies (3.3), XML (1.5.1), WebSocket (4.4), Nutzerpasswörter und Konten (6.2, 6.4, V7), Token/OAuth (V9, V10), WebRTC (V17), Datei-Upload an den Server (V5 – der Lernstand-Import bleibt im Browser, Größengrenze `DATEI_GRENZE`).

## OWASP Top 10:2025 im Überblick

| Klasse | Urteil |
|---|---|
| A01 Broken Access Control | ohne Befund |
| A02 Security Misconfiguration | N46-3, -4, -5 |
| A03 Software Supply Chain | N46-1, -6, -7 |
| A04 Cryptographic Failures | ohne eigenen Befund (TLS unter A02) |
| A05 Injection | ohne Befund |
| A06 Insecure Design | N46-9, -12 |
| A07 Authentication Failures | ohne Befund; Schlüssellänge ungemessen |
| A08 Software/Data Integrity | N46-1, -14 |
| A09 Logging & Alerting | N46-8 |
| A10 Exceptional Conditions | ohne Befund |

## Abgleich mit 09.10.

### NC1–NC7 (Neuprüfung 09.10. früh)
| Befund | Heute | Beleg |
|---|---|---|
| NC1 Dependabot-Alarme | **behoben** (0 offen); neuer Dev-Rest → N46-7 | `gh api …/dependabot/alerts?state=open` leer |
| NC2 Dependabot-PRs für `neu/` rot | **behoben** (Versions-PRs aus, Nutzer-Entscheid) | `.github/dependabot.yml`; `gh pr list --state open` leer |
| NC3 Barrierefreiheit `#ueben` | **behoben, soweit am Code messbar:** Kartenkopf `role="img"`, Reiter haben ein Tab-Panel; Kontrast **nicht neu gemessen** (axe-Lauf der anderen Sitzung) | `schirme/Kartenkopf.tsx:27-28`, `schirme/Ueben.tsx:124-126` |
| NC4 git nie aufgeräumt | **behoben** | `git count-objects -vH`: 89 lose (1,18 MiB), Pack 19,73 MiB |
| NC5 Doku-Last / 6 Wurzel-`.md` | **behoben** für die 6 Dateien; Umfang gewachsen (Hinweis): 5,6 MB / 211 `.md` getrackt, Wurzel 46 Dateien | alle 6 unter `referenz/archiv/`; `git ls-files` |
| NC6 „4 von 3“ | **behoben** | `Kartenkopf.tsx:28` „von 4“, vier Punkte |
| NC7 meta-description, Patches | **behoben**; heute wieder vite 8.4.1 verfügbar (Lock 8.3.4) | `neu/index.html`; `neu/package-lock.json`; `npm view vite version` |

### ND1–ND7 (Komplettprüfung 09.10. abends)
| Befund | Heute | Beleg |
|---|---|---|
| ND1 `#stat` Scrollbereich | **behoben** (im Code; axe-Zwischenstand zeigt noch 1 × dieselbe Regel, Ort unbekannt → N46-20) | `schirme/Statistik.tsx:48` `tabIndex={0}`, `section` + `aria-label` |
| ND2 Admin-Schlüssel in `localStorage` | **offen, bewusst** | N46-11 |
| ND3 SHA-Pflicht / Actions | **behoben** (+ ein Muster `ossf/scorecard-action@*`) | `sha_pinning_required:true`, `allowed_actions:selected` |
| ND4 keine SAST | **behoben** (Semgrep Pflicht-Check, CodeQL, Secret Scanning; Repo öffentlich) | `ci.yml`, `codeql.yml`, Scorecard SAST 10 |
| ND5 PR/Zweige | **behoben** | `git ls-remote --heads origin` nur `main`; `delete_branch_on_merge:true` |
| ND6 offene Meldungen ohne Frist | **offen** (Hinweis) | N46-12 |
| ND7 niemand wird benachrichtigt | **teilweise behoben:** Seite, Köpfe, Version und neue Fehlerberichte → Issue; Worker-`console.error` und Sicherheitsereignisse weiter ohne Meldung | `live.yml`, `tools/live_waechter.py`; N46-8 |

### „Nicht gemessen“ vom 09.10.
TLS 1.0/1.1: **jetzt gemessen** (N46-3). Rechte des Cloudflare-Tokens und Länge von `MELDE_SCHLUESSEL`: **weiter nicht messbar** von hier. Coverage: weiter nur CI (letzter Lauf auf `main` grün).

### Ältere Befunde (AUD-*, NP*, NA*, NB*)
Nicht einzeln neu geprüft. Beim Lesen mitgeprüft und weiter in Ordnung: AUD-A1 (Deploy `needs: [check, semgrep]`), AUD-A2 (Datenschutzhinweis), AUD-A3 (`invocation_logs:false`), AUD-C8, NP1 (Cache-Name mit Stempel), NP3 (CSP an API-Antworten).

## Nicht geprüft
- **Alles, was einen Browser braucht:** Kontrast (1.4.3/1.4.11), Reflow und Textabstand (1.4.10/1.4.12), Fokus nicht verdeckt (2.4.11), Zielgröße (2.5.8, zuletzt N48 P4), Fokusreihenfolge, Screenreader, helles Design. → axe-Ratsche der Sitzung A73 Teil 1 (`tools/sichtpruefung/axe.js`, noch nicht in `main`); axe deckt nur einen Teil von WCAG ab.
- N46-2 ist nicht im Browser nachgestellt.
- Ziel-Kennzahlen N43 (Komplexität, Duplikation, Mutation-Wert) und Opus-Gegenprüfung: nicht Teil dieses Auftrags.
- Cloudflare-Dashboard: Token-Rechte, Inhalt der Workers Logs, Zonen-/TLS-Einstellungen, 2FA der Konten (GitHub, Cloudflare).
- Keine Schreib-, Last- oder Rateversuche gegen die Live-API (Grenzen, Ratenbremse, 413/429 live ungeprüft; `api.test.ts` nicht neu gefahren, `check.sh` nicht ausgeführt).
- `npm audit signatures` (im Worktree ohne `node_modules` nicht lauffähig), Lizenzen, Git-Historie auf Geheimnisse (nur GitHub Secret Scanning abgefragt).
- Fragenpool inhaltlich; `tools/`-Skripte auf Sicherheit (nur über CodeQL/Semgrep-Alarmstand).

## Umsetzung A75 (04.12.2026)

Nutzer-Entscheide 04.12.2026 je Befund; umgesetzt in parallelen Worktree-Sitzungen (Server, UI-Text, A11y) und von der Leitung,
übernommen mit BUILD_LOG 368. „Live offen“ heißt: nach dem Deploy noch an der Live-Seite zu messen.

| Nr | Stand | Beleg |
|---|---|---|
| N46-1 | erledigt | `.github/workflows/ci.yml`: `CLOUDFLARE_API_TOKEN` nur an den vier wrangler-Schritten, `npm ci --ignore-scripts`; Probe `wrangler 4.168.0 deploy --dry-run` rc 0 |
| N46-2 | erledigt | `neu/src/fragetypen/Hotspot.tsx` `focus-visible`-Strich (4 px); Test `Hotspot.faelle.jsdom.test.tsx`; Bild im Notizordner der Leitung (`a75_a11y_hotspot_fokus.png`) |
| N46-3 | Restrisiko (Entscheid) | TLS 1.0/1.1 auf `*.workers.dev` nicht einstellbar ohne eigene Domain; Browser handeln 1.3 aus. Wieder ansehen bei eigener Domain |
| N46-4 | erledigt | `neu/src/server/api.ts`: `/api/*` über `http:` → 403 außer localhost; `api.test.ts`. Assets laufen nicht durch den Worker (bleibt `.dev`-Preload). Live offen |
| N46-5 | erledigt | `API_KOEPFE` + `Strict-Transport-Security`, `Referrer-Policy`; `api.test.ts`. Live offen |
| N46-6 | erledigt | `SECURITY.md` Abschnitt „Fristen für verwundbare Abhängigkeiten“ (7/30/90 Tage Laufzeit, 30/90/regulär Entwicklung) |
| N46-7 | erledigt | `package.json` `overrides` `ws 8.23.1`; Wurzel `npm audit` → 0; `tools/lock_passt.js` prüft die echte Paketfassung (Sabotage rot) |
| N46-8 | erledigt | `api.ts`: 401/403/429 → `console.warn` mit `ereignis`, `pfad`, `zeit` (ohne IP, Körper, Kennung); `DEPLOY.md` |
| N46-9 | Restrisiko (Entscheid) | Tagesgrenze für alle bleibt; Turnstile/Grenze je Merkmal erst bei beobachtetem Missbrauch. Teilweise gemildert durch N46-12 (D1 wächst nicht unbegrenzt) |
| N46-10 | probiert, live offen | `neu/sw/plugin.ts` setzt `Content-Type … charset=utf-8` in `_headers`; `sw.test.ts` grün, Gegenprobe rot. Übernimmt Cloudflare den Kopf nicht: zurücknehmen |
| N46-11 | erledigt (Entscheid neu) | Admin-Schlüssel wird gar nicht mehr gespeichert (ersetzt Entscheid 09.10.): `neu/src/kern/meldeschluessel.ts`, `Meldungsliste.tsx` nur im Speicher; Tests `Meldungsliste.faelle`/`meldungen.jsdom` |
| N46-12 | erledigt | `AUFBEWAHRUNG.offenTage = 365` (ab Eingang); Cron löscht; `api.test.ts`; Datenschutztext `FRIST_TEXT.offenTage` an den Server-Wert gebunden (`datenschutz.jsdom.test.tsx`) |
| N46-13 | erledigt | `Datenschutz.tsx`: Wiederherstellbarkeit bis 30 Tage (D1 Time Travel), Workers Logs ohne Personenbezug |
| N46-14 | nach dem Merge | Ruleset „main“ um Pflicht-Check CodeQL „Analyse (javascript-typescript)“ ergänzen (`gh api`) – Stand im nächsten BUILD_LOG |
| N46-15 | erledigt (Ziel) | Ziel Scorecard ≥ 7 (`docs/plaene/PLAN_NEUBAU.md` S6); gemessen 7,2 |
| N46-16 | bleibt | Entscheid wie AUD-C8 |
| N46-17 | erledigt, live offen | `neu/sw/security.txt` → `v2/.well-known/security.txt` (Verweis auf GitHub, `Expires` 2027-12-03; `sw.test.ts` wird danach rot) |
| N46-18 | erledigt | `document.title` je Bereich (`App.tsx`); `titelfokus.jsdom.test.tsx` |
| N46-19 | erledigt | Fokus beim Bereichswechsel auf die `h1`; `titelfokus.jsdom.test.tsx` |
| N46-20 | erledigt | 14 × `label-content-name-mismatch` (Themenknopf-Name beginnt jetzt mit dem sichtbaren Text) und 2 × `scrollable-region-focusable` (Statistik-Tabelle, Trace-Code mit `tabIndex`) behoben; `tools/sichtpruefung/axe_grenzen.json` leer (16 → 0) |

**Nachtrag 06.12.2026:** Die mit „Live offen“ geführten Punkte (N46-4, -5, -10, -17) sind an der Live-Seite gemessen (403 bei http auf /api, HSTS und Referrer-Policy, charset=utf-8, security.txt 200); N46-14 steht im Ruleset „main“.
