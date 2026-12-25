/* ============================================================================
   T2 (16.12.2026, PLAN_IHK_TYPEN 4.2): ADRESSFELDER der Feldertabelle – `ipv4`, `ipv6`, `cidr`, `mac`, `port`.
   Jede Eingabe wird in EINE Normalform gebracht und dann als Text verglichen: „192.168.010.001“ = „192.168.10.1“,
   „2001:DB8::1“ = „2001:0db8:0:0:0:0:0:1“, „00-1A-2b-3C-4d-5E“ = „001a.2b3c.4d5e“. Was nicht in die Form passt, ist `null` (sicher falsch).
   ⛔ Bewusst ohne `zahlAusText`: eine Adresse ist keine Zahl (A140).
   ============================================================================ */

const ADRESSFORMATE = ["ipv4", "ipv6", "cidr", "mac", "port"] as const;
type Adressformat = (typeof ADRESSFORMATE)[number];

const glatt = (s: string): string => s.replace(/[\s ]+/g, "");

/** „192.168.010.001“ → „192.168.10.1“; jede Gruppe 0–255, hoechstens drei Ziffern. */
function ipv4(s: string): string | null {
  const g = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (!g) return null;
  const z = g.slice(1).map(Number);
  return z.every((x) => x <= 255) ? z.join(".") : null;
}

/** Acht Gruppen zu 16 Bit, „::“ hoechstens einmal, IPv4 am Ende erlaubt; Normalform ausgeschrieben, klein, ohne fuehrende Nullen. */
function ipv6(s: string): string | null {
  const t = s.toLowerCase();
  if (!/^[0-9a-f:.]+$/.test(t)) return null;
  const teile = t.split("::");
  if (teile.length > 2) return null;
  const gruppen = (x: string, ende: boolean): string[] | null => {
    if (x === "") return [];
    const out: string[] = [];
    const g = x.split(":");
    for (const [i, h] of g.entries()) {
      if (ende && i === g.length - 1 && h.includes(".")) {
        const v4 = ipv4(h);
        if (!v4) return null;
        const [a = 0, b = 0, c = 0, d = 0] = v4.split(".").map(Number);
        out.push(((a << 8) | b).toString(16), ((c << 8) | d).toString(16));
      } else if (/^[0-9a-f]{1,4}$/.test(h)) out.push(parseInt(h, 16).toString(16));
      else return null;
    }
    return out;
  };
  /* IPv4 nur ganz am Ende: „1.2.3.4::1“ ist keine Schreibweise (pruefer 16.12.). */
  const vorn = gruppen(teile[0]!, teile.length === 1), hinten = teile.length === 2 ? gruppen(teile[1]!, true) : [];
  if (!vorn || !hinten) return null;
  const fehlt = 8 - vorn.length - hinten.length;
  if (teile.length === 2 ? fehlt < 1 : fehlt !== 0) return null;
  return [...vorn, ...Array<string>(fehlt).fill("0"), ...hinten].join(":");
}

/** Adresse/Praefix, IPv4 (0–32) oder IPv6 (0–128); „/024“ ist kein Praefix. */
function cidr(s: string): string | null {
  const m = /^(.+)\/(\d{1,3})$/.exec(s);
  if (!m || (m[2]!.length > 1 && m[2]!.startsWith("0"))) return null;
  const n = Number(m[2]);
  const v4 = ipv4(m[1]!);
  if (v4) return n <= 32 ? v4 + "/" + n : null;
  const v6 = ipv6(m[1]!);
  return v6 && n <= 128 ? v6 + "/" + n : null;
}

/** 12 Hexziffern: „00:1a:…“, „00-1A-…“, „001a.2b3c.4d5e“ oder ohne Trenner; Normalform klein mit „:“. */
function mac(s: string): string | null {
  const t = s.toLowerCase();
  const ok = /^[0-9a-f]{2}([:-])[0-9a-f]{2}(\1[0-9a-f]{2}){4}$/.test(t) || /^[0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}$/.test(t) || /^[0-9a-f]{12}$/.test(t);
  return ok ? (t.replace(/[^0-9a-f]/g, "").match(/../g) ?? []).join(":") : null;
}

/** 0–65535 („443“, auch „0443“); „Port 53“ und das Protokoll dahinter („53/UDP“) aendern die Nummer nicht (KE2, EP1-16). */
function port(s: string): string | null {
  const nr = /^(?:port:?)?(\d{1,5})(?:\/?(?:tcp|udp))?$/i.exec(s)?.[1];
  return nr !== undefined && Number(nr) <= 65535 ? String(Number(nr)) : null;
}

const FORM: Readonly<Record<Adressformat, (s: string) => string | null>> = { ipv4, ipv6, cidr, mac, port };

const FORMATE: ReadonlySet<unknown> = new Set(ADRESSFORMATE);
export function istAdressformat(x: unknown): x is Adressformat {
  return FORMATE.has(x);
}

/** Die Normalform der Eingabe im Format – `null`, wenn sie nicht hineinpasst. Leerzeichen zaehlen nicht („10.0.0.0 / 8“). */
export function normAdresse(format: unknown, eingabe: unknown): string | null {
  if (!istAdressformat(format) || typeof eingabe !== "string") return null;
  const t = glatt(eingabe);
  return t === "" ? null : FORM[format](t);
}
