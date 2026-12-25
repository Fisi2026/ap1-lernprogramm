/* A4 (23.12.2026): ein <select> schneidet lange Optionen ab. Gerechnet: in 118 von 148 zuordnung- und 22 von 25
   matrix-Fragen passte die laengste Antwort nicht ins Feld, der Lerner sah seine Wahl nicht mehr ganz. Passt sie nicht,
   steht sie deshalb ganz unter dem Feld. Stumm fuer den Screenreader: der liest das Feld selbst vollstaendig.
   Gemessen wird am Feld davor (Breite und Schrift), auch bei Drehung oder anderer Fensterbreite. Eine feste
   Zeichenzahl reichte nicht: Felder sind zwischen 84 und 700 px breit (Gegenpruefung A4). */
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "cn";
import { WAHL_PASST } from "./wahlraster";

function passtInsFeld(feld: HTMLSelectElement, text: string): boolean {
  const stil = getComputedStyle(feld);
  const stift = document.createElement("canvas").getContext("2d");
  if (!stift) return text.length <= WAHL_PASST;
  stift.font = stil.font;
  return stift.measureText(text).width <= feld.clientWidth - parseFloat(stil.paddingLeft) - parseFloat(stil.paddingRight);
}

/** Direkt hinter das NativeSelect setzen. */
export function VolleWahl({ text = "", className }: { text?: string | undefined; className?: string }) {
  const marke = useRef<HTMLSpanElement>(null);
  const [passt, setPasst] = useState<boolean | null>(null);
  useLayoutEffect(() => {
    const feld = marke.current?.previousElementSibling?.querySelector("select");
    if (!text || !feld?.clientWidth) return undefined;
    const beobachter = new ResizeObserver(() => setPasst(passtInsFeld(feld, text)));
    beobachter.observe(feld);
    return () => beobachter.disconnect();
  }, [text]);
  const zeigen = text !== "" && !(passt ?? text.length <= WAHL_PASST);
  return (
    <>
      <span ref={marke} hidden />
      {zeigen && (
        <p aria-hidden="true" data-teil="volle-wahl" className={cn("mt-1 px-2.5 text-[0.8125rem] leading-snug text-foreground", className)}>{text}</p>
      )}
    </>
  );
}
