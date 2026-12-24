/* ============================================================================
   N24b: DIE TYP-HILFE ("So geht's") UND IHR SCHALTER

   Die alte App (app_ui.js #67, `TYP_HILFE` / `renderTypHilfe`) zeigt bei zehn
   interaktiven Typen eine kurze Bedienhilfe über der Eingabe, mit einem Häkchen
   „Diese Bedienhilfe nicht mehr zeigen" je Typ (`S.typHilfeAus[typ] = true`).
   Ein Knopf in den Einstellungen holt alle zurück (`typHilfeAus = {}`).

   ⛔ Die Texte stammen aus der alten App: typhilfe.gleichheit.test.ts liest `TYP_HILFE`
      aus app_ui.js und verlangt Zeichengleichheit.
      A4 (23.12.2026): vier Texte weichen ab (zuordnung, matrix, beschriftung, baukasten). Sie
      beschrieben Ziehen und Anklicken, der Neubau hat dort seit N25 Auswahlfelder.
      EP1-18 (24.12.2026): rechenassistent und kalkulation nennen nur noch das Komma – „2.220“ ist ein Tausenderpunkt.
   ⚠️ Nicht in der Simulation (dort gibt es keine Karteikarte). In der Abruf-
      Übung bleibt sie sichtbar – sie verrät keine Lösung (app_loeser.js R6);
      die zehn Typen sind ohnehin keine Auswahl-Typen.
   ============================================================================ */
import type { Frage } from "@/daten/typen";
import type { Lernstand } from "./stand";
import { wirkTyp } from "./wirktyp";

export const TYP_HILFE: Readonly<Record<string, string>> = {
  zuordnung: "Wähle zu jeder Aussage das passende Gegenstück aus der Liste. Manchmal passt eine Antwort mehrmals.",
  reihenfolge: "Bringe die Schritte in die richtige Reihenfolge – mit den Pfeilen verschieben oder ziehen.",
  matrix: "Wähle zu jedem Element das passende Feld aus der Liste. Es erscheint dann oben in der Matrix.",
  beschriftung: "Wähle zu jeder Nummer in der Zeichnung den passenden Begriff aus der Liste.",
  hotspot: "Klicke die richtige Stelle direkt in der Grafik an.",
  baukasten: "Wähle für jede Lücke den passenden Baustein aus der Liste.",
  trace: "Trage die Werte Schritt für Schritt in die Tabelle ein (Schreibtischtest).",
  konsole: "Gib den passenden Befehl bzw. die fehlenden Teile ein.",
  rechenassistent: "Trage Zwischen- und Endergebnisse in die Felder ein. Nachkommastellen mit Komma schreiben, zum Beispiel 2,22.",
  kalkulation: "Fülle die Kalkulations-Felder aus. Nachkommastellen mit Komma schreiben, zum Beispiel 2,22.",
  /* G0 (16.12.2026, PLAN_IHK_TYPEN 5): die neuen Typen – nicht aus der alten App. */
  felder: "Fülle die leeren Felder der Tabelle aus. Textantworten bestätigst du nach dem Prüfen selbst.",
  rechenweg: "Schreibe deinen Rechenweg Zeile für Zeile auf, wie auf dem Papier. Die Reihenfolge der Zwischenschritte ist frei.",
  netzplan: "Trage die fehlenden Werte in die Vorgangskästen ein. Fragt die Aufgabe nach dem kritischen Weg, gibst du ihn darunter an.",
  code: "Schreibe oder korrigiere den Code im Feld. Tab rückt ein; mit Esc und dann Tab verlässt du das Feld.",
  struktogramm: "Baue das Struktogramm aus Anweisung, Verzweigung und Schleife auf.",
  gantt: "Trage zu jedem Vorgang die fehlenden Angaben ein, zum Beispiel Beginn und Ende. Die Balken zeichnen sich mit.",
  diagramm: "Lege die Elemente des Diagramms und ihre Verbindungen als Zeilen an. Die Zeichnung entsteht daraus.",
};

function aus(stand: Pick<Lernstand, "typHilfeAus">): Record<string, unknown> {
  const a = stand.typHilfeAus;
  return a && typeof a === "object" ? a : {};
}

/** Welcher Typ zählt für die Hilfe — der wirkende (bild → sein unterTyp). */
export function hilfeTyp(f: Frage): string {
  return wirkTyp(f);
}

/** Der Hilfetext zu dieser Frage, oder null (kein Hilfetyp oder abgehakt). */
export function typHilfeFuer(f: Frage, stand: Pick<Lernstand, "typHilfeAus">): string | null {
  const t = hilfeTyp(f);
  const text = TYP_HILFE[t];
  if (!text || aus(stand)[t]) return null;
  return text;
}

/** „Nicht mehr zeigen": nur dieser Typ, die anderen bleiben, wie sie sind. */
export function blendeHilfeAus<S extends Pick<Lernstand, "typHilfeAus">>(stand: S, typ: string): S {
  return { ...stand, typHilfeAus: { ...aus(stand), [typ]: true } };
}

/** Wie viele Hilfen gerade abgehakt sind (für den Knopf in den Einstellungen). */
export function anzahlAusgeblendet(stand: Pick<Lernstand, "typHilfeAus">): number {
  return Object.keys(TYP_HILFE).filter((t) => aus(stand)[t]).length;
}

/** Der Knopf „Bedienhilfen wieder einblenden" (alte App: `setS('typHilfeAus', {})`). */
export function alleHilfenZurueck<S extends Pick<Lernstand, "typHilfeAus">>(stand: S): S {
  return { ...stand, typHilfeAus: {} };
}
