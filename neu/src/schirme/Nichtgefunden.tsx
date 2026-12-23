import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "cn";

/** Eine Suche ohne Treffer sagt es, statt leer zu bleiben (Glossar, Spickzettel, Suche). */
export function KeinTreffer({ children }: { children: ReactNode }) {
  return <Card className="grid place-items-center px-8 py-10 text-center text-sm text-muted-foreground">{children}</Card>;
}

/** ⛔ Ein Ziel in der Adresse, das es nicht gibt, sagt es selbst (Lehre N8) und faellt nicht still auf die Uebersicht
    (Kurs, Kurzseiten, Spickzettel). */
export function ZielFehlt({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p role="alert" className={cn(className, "rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-foreground")}>
      {children}
    </p>
  );
}
