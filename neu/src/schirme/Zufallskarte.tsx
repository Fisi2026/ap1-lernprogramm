/* Die Karte fuer eine Rechenaufgabe mit gewuerfelten Werten.
   N38 Q2 (30.09.2026): aus Ueben.tsx in eine eigene Datei; die Kopfleiste teilt sie seitdem mit
   der Karteikarte (`Kartenkopf`). Inhalt sonst unveraendert.

   ⛔ Bewusst eine EIGENE Karte, keine Sonderfaelle in `Karteikarte`: eine
      Zufallsaufgabe hat keine Kennung im Bestand, keine Rueckseite, keinen
      Eintrag in `TYP` und kein Fehler-Deck. Sie in die Karteikarte zu pressen
      haette dort fuenf `if`s hinterlassen, die nur fuer sie gelten.
      Den Aufbau teilt sie nur mit dem Rechen-Generator (`Rechenkarte`, CK2). */
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { MerkHaken } from "./Melden";
import { alleRichtig } from "@/kern/generator";
import type { ZufallEingabe } from "@/kern/uebenablauf";
import type { Zufallsaufgabe } from "@/kern/generator";
import { RechnerKlappe } from "./Rechner";
import { KannIchSchon } from "./KannIchSchon";
import { Kartenkopf } from "./Kartenkopf";
import { Rechenkarte } from "./Rechenkarte";
import { istText, listeVon } from "@/kern/pruefe";

export function Zufallskarte({
  aufgabe, buche, merk, kannIchSchon, vorher, aufEingabe, fokus,
}: {
  aufgabe: Zufallsaufgabe;
  /** EA4-6: die Eingabe von vor dem Blaettern, und wohin jede Aenderung gemeldet wird. */
  vorher?: ZufallEingabe | undefined;
  aufEingabe?: ((e: ZufallEingabe) => void) | undefined;
  fokus?: boolean | undefined;
  buche?: ((richtig: boolean) => void) | undefined;
  /** N26 T4: fuer die Klappe des Rechners (`panelOffen.rechner`). */
  merk?: MerkHaken | undefined;
  /** „Kann ich schon“ (Nutzer-Entscheid 25.11.2026, BUILD_LOG 278): zählt als richtig und blendet die ART
      aus (kern/generator.ts `ueberspringeZufall`), dann geht es weiter. Nur Üben und Klausurvorbereitung
      reichen es durch; fehlt es, gibt es keinen Knopf. */
  kannIchSchon?: (() => void) | undefined;
}) {
  const [antwort, setAntwort] = useState<unknown>(vorher?.antwort);
  const [geprueft, setGeprueft] = useState(vorher?.geprueft ?? false);

  function pruefe() {
    setGeprueft(true);
    aufEingabe?.({ antwort, geprueft: true });
    buche?.(alleRichtig(aufgabe, listeVon(antwort, istText) ?? []));
  }

  return (
    <Rechenkarte
      aufgabe={aufgabe} antwort={antwort} aufAntwort={(a) => { setAntwort(a); aufEingabe?.({ antwort: a, geprueft }); }}
      geprueft={geprueft} pruefe={pruefe} fokus={fokus}
      kopf={<Kartenkopf kennung={aufgabe.id} thema={aufgabe.thema} schwierigkeit={aufgabe.schwierigkeit} />}
      marken={<>
        <Badge className="font-normal">Zufallsaufgabe</Badge>
        <Badge variant="secondary" className="font-normal">{aufgabe.modul}</Badge>
      </>}
      /* ⚠️ Keine Rueckseite wie bei einer Pool-Frage: bei gewuerfelten Zahlen
         ist der Loesungsweg die Erklaerung, und der steht rechts. */
      hinweis="Diese Aufgabe wird bei jedem Ziehen neu gewürfelt — sie kommt so kein zweites Mal, und sie landet nie im Fehler-Deck."
      nebenPruefen={kannIchSchon && (
        <KannIchSchon onClick={kannIchSchon}
                      title="Zählt als richtig; diese Art Rechenaufgabe kommt nicht mehr – zurückholen unter „Markierte Fragen“" />
      )}
      unten={<RechnerKlappe merk={merk} />}
    />
  );
}
