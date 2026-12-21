# Plugin-Abgleich (Nachschlagedatei zu fisi-lernapp)

Lesen, wenn Block PLUGIN der Startausgabe (`bash tools/plugin/soll.sh <konto>`) eine Abweichung meldet (⚠️) oder die
Skill-Liste nicht nur `fisi:`-Skills zeigt. Pflicht vor jeder Etappe, nie nur ins „Damit offen“.

```
- [ ] PLUGIN meldet „Konto '<k>' hat X, Repo Y“: .plugin aus dem Release holen (gh release download <tag> -p '*.plugin' -D _to_delete/helfer/plugin<Y>), per SendUserFile schicken (Chat/Cowork ohne eigenes Bash: vorher device_stage_files)
- [ ] Nutzer installiert; auf Bestätigung warten – keine Etappe vorher
- [ ] Schnelltest ab 1.3.39: die Zeile `[postfach] Plugin fisi <Version> geladen` im ersten Prompt nennt die geladene Version – gleich SOLL: nur installiert.txt nachziehen, kein Hash
- [ ] Sonst (Zeile fehlt oder ohne Version): Hash des installierten Skill-Ordners und von hooks/limits.ts == SOLL der Startausgabe (Befehle „PC:“/„Cloud-Seite:“ in der Ausgabe von bash tools/plugin/soll.sh <konto>)
- [ ] tools/plugin/installiert.txt nachziehen, mit dem nächsten Commit pushen
```

Die Skill-Liste enthält nur `fisi:`-Skills; gleichnamige ohne Präfix sind alte Konto-Skills, die der Nutzer löscht. Fehlen sie
ganz, fehlt das Plugin im Konto (`tools/skill_nachtraege.md`).
