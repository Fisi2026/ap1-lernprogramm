# E082 – DORA: vier Kennzahlen, ohne Rollback-Erfassung und ohne Nacharbeit
**Status:** angenommen (30.11.2026, Nutzer) · **Quelle:** BUILD_LOG 322

## Kontext
N42 B4 sah fünf Kennzahlen vor. Gemessen am 30.11. (`gh api`): GitHub kennt keine Rollbacks (sie laufen über
`wrangler` bei Cloudflare), und die Commit-Titel kennzeichnen Fixes nicht einheitlich (`git log --since=2026-11-26`).
Der Nutzer fragte, ob die Rollback-Erfassung nötig ist, weil nach der Runde mit der Rollback-Übung (BUILD_LOG 320)
das GitHub-Konto eingeschränkt war. Die Ursache der Sperre ist nicht gemessen; BUILD_LOG 321 nennt keinen Grund.

## Entscheid
`tools/dora.py` misst Deploy-Häufigkeit, Liefertempo, Ausfallquote und Wiederherstellung – ohne Rollbacks und ohne
Nacharbeit. Der Bericht kommt monatlich als Issue (Label `dora`) und als Job-Summary.

## Folgen
Die Ausfallquote zählt nur rote Deploy-Jobs und kann darum zu niedrig sein; der Bericht sagt das. Keine neue
Pflicht beim Committen oder nach einem Rollback. Wächter `4e18_dora` fährt `python3 tools/dora.py --probe`.
