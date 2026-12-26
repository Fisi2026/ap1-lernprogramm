/* EA4-17: ein falsches Feld nach dem Pruefen – mit Zeichen und Wort, nicht nur mit Farbe. `id` fuer `aria-describedby` am Feld. */
import { cn } from "cn";

/** N1 (Nutzer-Entscheid 26.12.2026): der Wert ist falsch, folgt aber richtig aus einem frueheren Fehler und gibt darum Punkte. */
export function FolgeMarke({ id, className }: { id?: string | undefined; className?: string }) {
  return <span id={id} data-teil="folge" className={cn("text-xs font-medium text-foreground", className)}>richtig weitergerechnet</span>;
}

export function FalschMarke({ id, kurz = false, className }: {
  id?: string | undefined;
  /** Nur das Zeichen sichtbar (enge Zellen), das Wort bleibt fuer Vorleseprogramme. */
  kurz?: boolean;
  className?: string;
}) {
  return (
    <span id={id} data-teil="falsch" className={cn("text-xs font-medium text-destructive", className)}>
      ✗ <span className={cn(kurz && "sr-only")}>falsch</span>
    </span>
  );
}
