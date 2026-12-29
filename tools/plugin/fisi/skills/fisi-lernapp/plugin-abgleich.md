# Plugin-Abgleich (Nachschlagedatei zu fisi-lernapp)

Lesen, wenn Block PLUGIN der Startausgabe (`bash tools/plugin/soll.sh <konto>`) eine Abweichung meldet (⚠️), in der
Skill-Liste `fisi:fisi-lernapp` fehlt oder dort `fisi-lernapp`, `token-wache` oder `agenten-orchestrierung` ohne Präfix `fisi:` steht. Pflicht vor jeder Etappe, nie nur ins „Damit offen“.

```
- [ ] PLUGIN meldet „Konto '<k>' hat X, Repo Y“: .plugin aus dem Release holen (gh release download <tag> -p '*.plugin' -D _to_delete/helfer/plugin<Y>), per SendUserFile schicken (Chat/Cowork ohne eigenes Bash: vorher device_stage_files)
- [ ] Nutzer installiert; auf Bestätigung warten – keine Etappe vorher
- [ ] Schnelltest ab 1.3.39: die Zeile `[postfach] Plugin fisi <Version> geladen` im ersten Prompt nennt die geladene Version – gleich SOLL: nur installiert.txt nachziehen, kein Hash
- [ ] Sonst (Zeile fehlt, ohne oder mit anderer Version; auch nach Installation im laufenden Chat, die Zeile gilt dort erst im nächsten): Hash des installierten Skill-Ordners und von hooks/limits.ts == SOLL der Startausgabe (Befehle „PC:“/„Cloud-Seite:“ in der Ausgabe von bash tools/plugin/soll.sh <konto>)
- [ ] tools/plugin/installiert.txt nachziehen, mit dem nächsten Commit pushen
```

`fisi-lernapp`, `token-wache` oder `agenten-orchestrierung` ohne Präfix `fisi:` ist ein alter Konto-Skill, den der Nutzer löscht; Skills anderer Herkunft sind normal. Fehlt `fisi:fisi-lernapp`,
fehlt das Plugin im Konto (`tools/skill_nachtraege.md`).
