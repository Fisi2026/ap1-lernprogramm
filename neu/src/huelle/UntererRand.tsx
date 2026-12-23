import type { ReactNode } from "react";
import { cn } from "cn";
import { useSchmal } from "@/huelle/useSchmal";

/** Fester Platz am unteren Rand fuer `Updatehinweis` und `Umstellungshinweis`. Der Rahmen faengt keine Klicks, nur die Karte darin.
    A68: am Handy ÜBER der unteren Leiste (h-14 + Rand) – sonst deckte der Hinweis alle 5 Knöpfe zu (gemessen 18.12.). */
export function UntererRand({ name, ebene, children }: { name: string; ebene: "z-30" | "z-40"; children: ReactNode }) {
  const schmal = useSchmal();
  return (
    <section className={cn("pointer-events-none fixed inset-x-0", ebene, "p-3",
                           schmal ? "bottom-[calc(3.5rem+1px+env(safe-area-inset-bottom))]" : "bottom-0")}
             aria-label={name}>
      {children}
    </section>
  );
}
