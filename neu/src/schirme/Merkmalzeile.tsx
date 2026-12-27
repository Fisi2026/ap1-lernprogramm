/* A76 P3: die Merkmalzeile der Fragenseite (Typ, Modul, Herkunft, Vorlesen), aus Karteikarte.tsx gezogen. */
import { Badge } from "@/components/ui/badge";
import type { Frage } from "@/daten/typen";
import type { Herkunft } from "@/kern/ziehen";
import { punktTitel } from "@/daten/laden";
import { vorWann, type HerkunftHinweis } from "@/kern/herkunfthinweis";
import { TYP_NAME } from "@/kern/typname";
import { Vorlesen } from "./Vorlesen";

export function Merkmalzeile({ frage, herkunft, hinweis }: {
  frage: Frage;
  herkunft?: Herkunft | "verlauf" | undefined;
  /** A130 R6 (ZI V9, WP V4): die Daten zur Herkunftszeile, beim Ziehen festgehalten. */
  hinweis?: HerkunftHinweis | undefined;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-1.5">
      <Badge variant="secondary" className="font-normal">{TYP_NAME[frage.typ]}</Badge>
      <Badge variant="secondary" className="font-normal">{frage.modul}</Badge>
      {frage.typ === "mehrfach" && (
        <Badge variant="secondary" className="font-normal">mehrere richtig</Badge>
      )}
      {/* ⚠️ Woher die Frage kommt, gehoert auf den Schirm: "wiederholt" erklaert,
          warum eine Frage wieder da ist, "aus dem Verlauf" erklaert, warum
          sie nicht noch einmal zaehlt. Die alte App zeigt dasselbe
          (hinweisFD, hinweisSerie). */}
      {herkunft === "fehlerdeck" && (
        /* Mit langem Punkt-Titel umbrechen statt die Spalte zu sprengen (Live-Fund 10.12.2026: Scrollbalken). */
        <Badge className="h-auto max-w-full shrink whitespace-normal font-normal">
          {hinweis?.art === "fehler" ? fehlerText(hinweis) : "Wiederholung (Fehler-Deck)"}
        </Badge>
      )}
      {herkunft === "pruefung" && (
        <Badge className="font-normal">
          {hinweis?.art === "pruefung" ? pruefText(hinweis) : "Nachprüfung"}
        </Badge>
      )}
      {herkunft === "serie" && (
        <Badge className="font-normal">mehr zu diesem Thema</Badge>
      )}
      {herkunft === "verlauf" && (
        <Badge variant="outline" className="font-normal">
          aus dem Verlauf — zählt nicht noch einmal
        </Badge>
      )}
      {/* Meldung 13: rechts in der Merkmalzeile, verborgen ohne deutsche Stimme. */}
      <Vorlesen fragetext={typeof frage.frage === "string" ? frage.frage : ""} />
    </div>
  );
}

/** R6: „Wiederholung zu Punkt (Gutschrift 1 von 2)“ – ohne Fehlerdatum (Kopf von `kern/herkunfthinweis.ts`). */
function fehlerText(h: Extract<HerkunftHinweis, { art: "fehler" }>): string {
  const titel = h.punkt ? (punktTitel(h.punkt) ?? h.punkt) : undefined;
  const zaehler = `${h.zaehlt === "gutschrift" ? "Gutschrift" : "Treffer"} ${zahlText(h.stand)} von ${zahlText(h.ziel)}`;
  return `Wiederholung${titel ? ` zu ${titel}` : " (Fehler-Deck)"} (${zaehler})`;
}

/** R6: „Nachprüfung: vor 3 Wochen richtig“ bzw. nach fruehem Austritt „Punkt inzwischen sicher“. */
function pruefText(h: Extract<HerkunftHinweis, { art: "pruefung" }>): string {
  if (h.anlass === "frueh") return "Nachprüfung: Punkt inzwischen sicher";
  if (h.seit === undefined) return "Nachprüfung";
  return `Nachprüfung: ${vorWann(h.seit, h.jetzt)} ${h.anlass === "geraten" ? "geraten" : "richtig"}`;
}

/** Gutschrift kann halb sein (Naehe „rand“ 0,5): deutsch mit Komma. */
function zahlText(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toLocaleString("de-DE", { maximumFractionDigits: 1 });
}
