/* EA4-17: ein falsches Feld nach dem Pruefen – mit Zeichen und Wort, nicht nur mit Farbe. `id` fuer `aria-describedby` am Feld. */
import { cn } from "cn";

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
