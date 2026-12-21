# BEFUNDE_AUDIT_2026-12-18 – Neuprüfung Repo-Teil (Cloud-Sitzung, Konto gmail)

Nutzer-Entscheid 18.12.2026 (AskUserQuestion): „Neuprüfung wie N46, Repo-Teil“. Nur gelesen und gemessen, kein Code für Befunde geändert.

**Stand:** Arbeitsbaum = Zweig `pr/2026-12-18-77e797d` (v2.14.39, Basis main `51f56ec`); Vergleichsstand des letzten Audits: v2.14.15 (`d0683f9`, `BEFUNDE_AUDIT_N46.md`, 03.12.2026).
**Rahmen:** wie N46 – OWASP Top 10:2025, OWASP ASVS 5.0.0 Level 1, OpenSSF Scorecard, WCAG 2.2 AA, DSGVO Art. 13.
**Grenzen dieser Sitzung (gemessen):** Die Live-Adresse ist aus der Shell gesperrt (Proxy 403), `gh` hat kein gültiges Token (Code-Scanning-/Dependabot-Alarme: HTTP 403),
`api.securityscorecards.dev` und `tuf-repo-cdn.sigstore.dev` sind gesperrt (Scorecard über WebFetch gelesen; `npm audit signatures` nicht lauffähig).

## Zusammenfassung

| Schwere | Anzahl | Nummern |
|---|---|---|
| hoch | 0 | – |
| mittel | 0 | – |
| niedrig | 2 | AU18-1, AU18-2 |
| Hinweis | 5 | AU18-3 … AU18-7 |

Alle 20 N46-Befunde: 16 erledigt und am heutigen Code bestätigt, 2 Restrisiko per Entscheid (N46-3, N46-9), 1 bleibt per Entscheid (N46-16), 1 Ziel angepasst (N46-15) – Tabelle unten.

## Neue Befunde

| Nr / Prüfpunkt | Norm-Stelle | Befund | Schwere | Beleg | Vorschlag |
|---|---|---|---|---|---|
| **AU18-1** `semver` ReDoS in Entwicklungs-Abhängigkeiten | A03:2025; ASVS 15.2.1 | `semver@7.8.5` (betroffen 7.0.0–7.8.5, GHSA-rfgr-cjwv-66j6, „moderate“) kommt über `@stryker-mutator/core`, `instrumenter` und `vitest-runner` 10.0.0. Nur Entwicklung (Mutationstest in der CI), nichts beim Lerner. Frist laut `SECURITY.md`: mittel, nur Entwicklung = 90 Tage. | niedrig | `cd neu && npm audit` → 1 moderate; `npm ls semver` → 3× 7.8.5; `npm view semver version` → 7.8.6; Wurzel und `.tooling` 0, `neu/` ohne dev 0 | `npm audit fix` (nur Lockfile) in der nächsten Runde, danach `check.sh` und Nachtlauf |
| **AU18-2** Prüfnetz teilweise rot | A09:2025 (Protokollierung und Alarmierung) | Drei tägliche Wächter melden seit Tagen rot oder nichts: Live-Wächter rot am 16. und 17.12. (Fehlerbericht → Issue 127, behoben mit A160 in v2.14.39), Mutationstest seit 10.12. unter der Schwelle (87,33 % < 91, Issue 126), am 16. und 18.12. ganz ohne Ergebnis (Stryker rc 1 nach ~6 min, kein Artefakt). Solange ein Wächter ohnehin rot ist, fällt ein zweiter Grund nicht auf. | niedrig | Actions-API: `live.yml` Läufe 49844091388, 50046655474 `failure` (Schritt „Issues je Ursache“); `mutation.yml` 50259113164 `failure`, Artefakte `total_count: 0`; Issue 126 Kommentare 17./18.12. | Nachtlauf-Ursache am PC lesen (`gh run view 50259113164 --log-failed`, A152), Issue 127 nach dem Release schließen, Mutationswert zurück über 91 |
| AU18-3 Scorecard unverändert | Scorecard; N41 S6 (Ziel ≥ 7 seit A75) | **7,2** (14.12.2026, `3eb9360`) – wie am 30.11. Unter 10: Code-Review 0, Maintained 0, CII-Best-Practices 0, Contributors 0, Branch-Protection 3, Signed-Releases 8, SAST 9, License 9. Ziel ≥ 7 erfüllt. | Hinweis | WebFetch `api.securityscorecards.dev/projects/github.com/Fisi2026/ap1-lernprogramm`; Lauf `scorecard.yml` 14.12. success | keine Handlung (Einzelentwickler-bedingt) |
| AU18-4 Neuer Browser-Speicher-Schlüssel | DSGVO Art. 13; § 25 Abs. 2 Nr. 2 TDDDG (keine Rechtsberatung) | Seit A160 legt die App bei einem Ladefehler `ap1_ladefehler_neu_geladen` = App-Version in `sessionStorage` ab (verhindert ein zweites Selbst-Neuladen). Technisch notwendig, kein Personenbezug, endet mit dem Tab. Der Datenschutztext nennt „Speicher dieses Browsers“ allgemein. | Hinweis | `neu/src/kern/ladefehler.ts` `NEU_GELADEN_SCHLUESSEL`; `neu/src/schirme/Datenschutz.tsx:45` | keine Handlung; optional ein Halbsatz im Datenschutztext |
| AU18-5 Ladefehler ohne Meldung | A09:2025 | Seit A160 schickt die Bereichsgrenze bei einem Chunk-Ladefehler keinen Fehlerbericht mehr (Nutzer-Entscheid). Häufen sich solche Fehler (z. B. ein kaputtes Deploy), sieht das niemand mehr. | Hinweis | `neu/src/huelle/Bereichsgrenze.tsx` `componentDidCatch` (Zweig `istLadefehler`) | Beobachten; bei Bedarf eine Ereigniszeile ohne Inhalt oder ein Zähler |
| AU18-6 Geheimnis-Suche nur mit Anbieter-Mustern | A02/A04:2025; ASVS 13.3.1 | Secret Scanning und Push-Schutz sind an, die Suche nach anbieterfreien Mustern (Passwörter, Schlüssel ohne Präfix) und die Gültigkeitsprüfung sind aus. Eigene Suche heute: `detect-secrets` über den Baum → nur SHA-256-Prüfsummen (`altquelle.test.ts`) und MAC-Testdaten (`felder_t2.test.ts`); Token-Muster über 142 Commits → nur Doku-Sätze und Regex des Wächters 4e13. | Hinweis | `GET /repos/…` `security_and_analysis`: `secret_scanning_non_provider_patterns` und `secret_scanning_validity_checks` = disabled | In den Repo-Einstellungen einschalten (öffentliches Repo, kostenlos) |
| AU18-7 Inline-`<style>` in `index.html` | ASVS 3.4.3; A05 | Neu seit v2.14.15: Startbild als Inline-Stil in `neu/index.html`. Gedeckt durch `style-src 'unsafe-inline'` (N46-16, Entscheid). Wird `'unsafe-inline'` jemals entfernt, braucht dieser Block einen Hash. | Hinweis | `git diff d0683f9 HEAD -- neu/index.html`; `v2/_headers` CSP | keine Handlung |

## N46-Befunde heute (am Code v2.14.39 nachgemessen)

| Nr | Heute | Beleg |
|---|---|---|
| N46-1 | erledigt, bestätigt | `.github/workflows/ci.yml`: `CLOUDFLARE_API_TOKEN` nur als `env` der wrangler-Schritte (Z. 411, 423, 447), am Job nur `DEPLOY_AN`; `npm ci --ignore-scripts` (Z. 404) |
| N46-2 | erledigt, bestätigt | `neu/src/fragetypen/Hotspot.tsx:103` `FOKUS_STIL` mit `focus-visible` |
| N46-3 | Restrisiko (Entscheid) | live nicht messbar aus dieser Sitzung |
| N46-4 | erledigt, bestätigt | `neu/src/server/api.ts:303` `http:` → 403 außer `LOKALE_HOSTS` |
| N46-5 | erledigt, bestätigt | `api.ts:67-75` `API_KOEPFE` mit HSTS und `referrer-policy` |
| N46-6 | erledigt, bestätigt | `SECURITY.md` „Fristen für verwundbare Abhängigkeiten“ (danach AU18-1 eingestuft) |
| N46-7 | erledigt, bestätigt | `package.json` `overrides.ws 8.23.1`; Wurzel `npm audit` → 0 |
| N46-8 | erledigt, bestätigt | `api.ts:88-89` `weiseAb` → `console.warn` mit Ereignis, Pfad, Zeit |
| N46-9 | Restrisiko (Entscheid) | unverändert |
| N46-10 | erledigt, bestätigt | `v2/_headers` `charset=utf-8` für HTML, JS, CSS (erzeugt von `neu/sw/plugin.ts`) |
| N46-11 | erledigt, bestätigt | `neu/src/kern/meldeschluessel.ts` entfernt den alten Schlüssel; `Meldungsliste.tsx` hält ihn nur im Zustand |
| N46-12 | erledigt, bestätigt | `api.ts:59` `offenTage: 365`, `:175` Löschung im Cron |
| N46-13 | erledigt | `Datenschutz.tsx` (Text nicht neu bewertet) |
| N46-14 | erledigt, bestätigt | Ruleset 28155914 (öffentlich lesbar): Pflicht-Checks `check.sh (voll)`, `Semgrep …`, `Analyse (javascript-typescript)`; nur Squash; 0 Reviews; `strict` aus |
| N46-15 | Ziel ≥ 7 erfüllt | AU18-3 |
| N46-16 | bleibt (Entscheid) | CSP in `v2/_headers` unverändert; `lib/vertrauen.ts` `createHTML` reicht durch; HTML nur Pool-SVG (`Bildflaeche.tsx`, `Hotspot.tsx`) |
| N46-17 | erledigt, bestätigt | `v2/.well-known/security.txt`, `Expires: 2027-12-03` (unter einem Jahr ab heute); SW lässt `/.well-known/` ans Netz (`neu/sw/vorlage.js`) |
| N46-18 | erledigt, bestätigt | `neu/src/App.tsx:132` `document.title` je Bereich |
| N46-19 | erledigt, bestätigt | Fokus auf `h1` beim Wechsel; heute im Browser nachgemessen: nach Bereichswechsel über das Blatt „Mehr“ `activeElement` = `H1 Glossar` |
| N46-20 | erledigt, bestätigt | `axe.js` heute GRÜN, 74 Ansichten, 0 Verstöße (nach Behebung des eigenen Fundes `label-content-name-mismatch` 0 → 74 → 0 in BUILD_LOG 435) |

## Prüfpunkte ohne Befund (neu oder erneut gemessen)

| Prüfpunkt | Norm-Stelle | Beleg |
|---|---|---|
| Workflows: alle `uses:` am vollen SHA, `permissions: {}` als Vorgabe je Datei, Rechte je Job; kein `pull_request_target`/`workflow_run`, kein `${{ github.event… }}` in `run` | A08; Scorecard Pinned-Dependencies, Token-Permissions, Dangerous-Workflow | `grep "uses:" … \| grep -v -E "@[0-9a-f]{40}"` → 0; `grep permissions` je Datei; `grep pull_request_target\|workflow_run\|github.event` → 0 |
| Repo: nur Squash, Zweig nach Merge gelöscht, Secret Scanning + Push-Schutz + Dependabot-Sicherheitsupdates an | A08; Scorecard | `GET /repos/Fisi2026/ap1-lernprogramm` |
| Laufzeit-Abhängigkeiten `neu/` (10, unverändert seit v2.14.15), `npm audit --omit=dev` → 0; Wurzel 0; `.tooling` 0 | A03; ASVS 15.2.1 | `neu/package.json` `dependencies`; Befehle je Ordner |
| Ausgabe: HTML nur Pool-SVG über Trusted Types; neue Zeichen-Typen (Diagramm, Struktogramm, Gantt, Code) rendern Nutzereingaben als React-Text, kein `href`/`style` aus Eingaben; kein `eval`/`new Function` (Rechenweg-Formeln über eigenen Tokenizer) | ASVS 1.2.1, 1.3.2; A05 | `grep dangerouslySetInnerHTML\|innerHTML\|new Function\|eval(` → nur `Bildflaeche.tsx`, `Hotspot.tsx`; `kern/rechenaufgabe.ts:26` |
| Links im Kurstext nur seitenintern (`#…`), `javascript:`/`http:` bleiben Text | ASVS 1.2.2 | `neu/src/kern/kursmd.ts:57-60` |
| Neue Abhängigkeits-Laufzeit-Code: keine (`sql.js`, Worker, WebAssembly nicht vorhanden) | A03 | `grep -rln "sql.js\|alasql\|new Worker\|WebAssembly"` → 0 |
| Kopfzeilen der App (aus `_headers`, durch `rauch.js` mit `dienst.py` erzwungen): CSP mit Trusted Types, 0 Verstöße beim Laden aller Bereiche | A02; ASVS 3.4.x | `tools/sichtpruefung/rauch.js` heute GRÜN |
| Offline/Service Worker: Vorab-Cache vollständig, offline alle Bereiche, kein Update-Hinweis in der Simulation, alte Caches weg | ASVS 3.5, 14.3 | `tools/sichtpruefung/offline.js` heute 8/8 |
| WCAG am neuen Stand: Handy-Leiste mit Namen = Beschriftung (2.5.3), Fokus zurück auf „Mehr“ nach Esc (2.4.3), Ampelfarben Kontrast 9,25 / 10,41 / 6,21 : 1 (1.4.3), Zielgrößen 155 Fragen bei 390 px 0 zu klein (2.5.8, `n48p4.js` mit A158) | WCAG 2.2 AA | BUILD_LOG 435 |
| Geheimnisse im Baum und in 142 Commits: keine | ASVS 13.3.1 | `detect-secrets scan --all-files` (Ausschlüsse `node_modules`, `v2/`, `pool/`, Lockfiles); `git log -p --all -G '<Token-Muster>'` |

## Nicht geprüft
- **Live:** TLS (N46-3), echte Antwort-Header, `http:`-Abweisung, `security.txt`, API-Antworten 401/403/415/429 – Adresse aus dieser Sitzung gesperrt. Am PC: `tools/live_waechter.py` bzw. die Live-Prüfung nach dem Release.
- **GitHub mit Anmeldung:** offene Code-Scanning-, Secret-Scanning- und Dependabot-Alarme (HTTP 403 ohne Token).
- `npm audit signatures` (Sigstore-Adresse gesperrt), Lizenzen.
- Cloudflare-Dashboard (Token-Rechte, Logs, Zonen-/TLS-Einstellungen), 2FA der Konten.
- Screenreader und helles Design; Fragenpool fachlich.
