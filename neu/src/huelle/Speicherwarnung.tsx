/* Die zwei Notfaelle des Lernstands (E28: nur sie sind ein Banner): er laesst sich nicht speichern, oder er war
   beim Start nicht lesbar. RO1 (22.12.2026): bis dahin stand das nur in „Üben“ und der Klausurvorbereitung –
   eine Prüfungssimulation, Tagesserie oder Notiz ging bei vollem Speicher ohne ein Wort verloren. */
import type { StandHaken } from "@/huelle/useLernstand";

const KASTEN = "mx-6 mt-4 rounded-md border border-destructive/50 px-4 py-2.5 text-[0.8125rem] text-destructive max-sm:mx-4 max-sm:mt-2";

export function Speicherwarnung({ lernstand }: { lernstand: Pick<StandHaken, "speicherFehler" | "ohnePruefung" | "befund" | "gesichert"> }) {
  return (
    <>
      {lernstand.speicherFehler && (
        <div role="alert" className={KASTEN}>
          Dein Fortschritt kann gerade <b>nicht gespeichert</b> werden (Speicher voll oder
          blockiert). Was du jetzt übst, geht beim Schließen verloren. Sichere ihn als Datei:
          Einstellungen → Speicher → Lernstand speichern.
        </div>
      )}
      {lernstand.ohnePruefung && !lernstand.speicherFehler && (
        <div role="alert" className={KASTEN}>
          Der Speicher ist fast voll. Dein Fortschritt und das Prüfungsergebnis sind gespeichert, die ausführliche
          Auswertung der letzten Prüfung aber <b>nicht</b>: Sieh sie dir an und bewerte offene Aufgaben, bevor du die App schließt.
        </div>
      )}
      {lernstand.befund === "unlesbar" && (
        <div role="alert" className={KASTEN}>
          Der gespeicherte Lernstand war beim Start <b>nicht lesbar</b> — die App hat
          mit einem leeren Stand begonnen.{lernstand.gesichert && " Das Original liegt unter Einstellungen → Speicher."}
        </div>
      )}
    </>
  );
}
