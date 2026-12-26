/* ============================================================================
   A19 (28.11.2026, BUILD_LOG 319): TESTS GEGEN UEBERLEBENDE STRYKER-MUTANTEN IN `generatoren.ts`
   Grundlage: Mutationslauf 46050560232 (72,8 %, 300 ueberlebt + 4 ohne Deckung). Zwei Luecken:
   1. Die Konstanten auf Modulebene (GENERATOREN, RAID_K3, USV_GERAETE, NETZTEIL_GROESSEN, K3_ARTEN,
      zahlAntwort) sind statische Mutanten – sie entstehen beim Laden des Moduls. Kein Test sah sie,
      selbst `RAID_K3 = {}` ueberlebte. ►► Jeder Test hier laedt das Modul darum mit
      `vi.resetModules()` FRISCH (`frisch()`), erst dann wirkt der Mutant.
   2. Die vier K3-Arten (raidk3, usv, dhcpbereich, netzteil) haben kein Gegenstueck in
      `referenz/logik.js`; `generatoren.k3.test.ts` rechnet nur die ERSTE Akzeptanz nach. Hier steht
      je Zweig eine gewuerfelte Aufgabe WORTGLEICH (Frage, alle akzeptierten Schreibweisen, Weg) –
      das ist, was der Lerner liest und was als richtig gilt.
   Bewusst nicht abgedeckt (aequivalent, Begruendung in BUILD_LOG 319): `da(..., "<Text>")`-Meldungen
   (die Listen sind fest und nie leer), die Schleifenwaechter `guard++ < 1000/300`, die Fallback-Variante
   im letzten `pick`-Eintrag, `sek === Math.floor(sek)` (alle Raten teilen 8000) und der `rest`-Zweig
   (kein sek ist durch 3 teilbar), der Nibble-Regex ohne `^`/`$` (Binaerzahlen 16..255 haben 5..8 Stellen),
   die Wiederholbedingung in genNetzplan (kein Puffer <=> sechs kritische Vorgaenge).
   ============================================================================ */
import { describe, it, expect, vi } from "vitest";

const frisch = async () => {
  vi.resetModules();
  return await import("./generatoren.ts");
};
function seed(s: number): () => number {
  let a = s >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* Erzeugt am 28.11.2026 mit genau diesen Samen und danach Zeile fuer Zeile gegengelesen
   (Rechnung, Einheiten, Lehrtext). Zwei Befunde dabei (BUILD_LOG 319),
   behoben mit A20 (BUILD_LOG 321): Faktor mit Komma im Weg von usv/netzteil, „Geraet: Watt" in der usv-Frage. */
const GOLD: Record<string, unknown> = {
  "raidk3#1": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 0-Verbund besteht aus 3 Festplatten mit je 4000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 0 mindestens?",
    "antwort2": [
      [
        "12000",
        "12000gb",
        "12000 gb",
        "12",
        "12tb",
        "12 tb"
      ],
      [
        "0"
      ],
      [
        "2"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 0: Nettokapazität = n × Kapazität = 12000 GB (= 12 TB)",
      "Ausfalltoleranz: 0 – keine Redundanz – fällt eine Platte aus, sind alle Daten weg",
      "Mindestanzahl Platten für RAID 0: 2",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "raidk3#2": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 1-Verbund besteht aus 2 Festplatten mit je 4000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 1 mindestens?",
    "antwort2": [
      [
        "4000",
        "4000gb",
        "4000 gb",
        "4",
        "4tb",
        "4 tb"
      ],
      [
        "1"
      ],
      [
        "2"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 1: Nettokapazität = Kapazität einer Platte (Spiegelung) = 4000 GB (= 4 TB)",
      "Ausfalltoleranz: 1 – eine Platte des Spiegels darf ausfallen",
      "Mindestanzahl Platten für RAID 1: 2",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "raidk3#13": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 5-Verbund besteht aus 3 Festplatten mit je 4000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 5 mindestens?",
    "antwort2": [
      [
        "8000",
        "8000gb",
        "8000 gb",
        "8",
        "8tb",
        "8 tb"
      ],
      [
        "1"
      ],
      [
        "3"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 5: Nettokapazität = (n − 1) × Kapazität (eine Platte Parität) = 8000 GB (= 8 TB)",
      "Ausfalltoleranz: 1 – eine beliebige Platte darf ausfallen (verteilte Parität)",
      "Mindestanzahl Platten für RAID 5: 3",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "raidk3#8": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 6-Verbund besteht aus 5 Festplatten mit je 1000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 6 mindestens?",
    "antwort2": [
      [
        "3000",
        "3000gb",
        "3000 gb",
        "3",
        "3tb",
        "3 tb"
      ],
      [
        "2"
      ],
      [
        "4"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 6: Nettokapazität = (n − 2) × Kapazität (zwei Platten Parität) = 3000 GB (= 3 TB)",
      "Ausfalltoleranz: 2 – zwei beliebige Platten dürfen ausfallen (doppelte Parität)",
      "Mindestanzahl Platten für RAID 6: 4",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "raidk3#5": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 10-Verbund besteht aus 4 Festplatten mit je 4000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 10 mindestens?",
    "antwort2": [
      [
        "8000",
        "8000gb",
        "8000 gb",
        "8",
        "8tb",
        "8 tb"
      ],
      [
        "1"
      ],
      [
        "4"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 10: Nettokapazität = (n ÷ 2) × Kapazität (Stripe über Spiegel) = 8000 GB (= 8 TB)",
      "Ausfalltoleranz: 1 – garantiert eine; fällt je Spiegelpaar höchstens eine aus, auch mehr – nur nicht beide Platten EINES Paares",
      "Mindestanzahl Platten für RAID 10: 4",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "raidk3#9": {
    "typ": "generator",
    "generator": "raidk3",
    "hinweis": "RAID 6 und 0+1 sind laut Katalog AP2-Stoff – hier für die Klausur K3.",
    "frage": "Ein RAID 0+1-Verbund besteht aus 4 Festplatten mit je 1000 GB. (1) Nutzbare Nettokapazität in GB? (2) Wie viele Platten dürfen im ungünstigsten Fall ausfallen, ohne dass Daten verloren gehen? (3) Wie viele Platten braucht RAID 0+1 mindestens?",
    "antwort2": [
      [
        "2000",
        "2000gb",
        "2000 gb",
        "2",
        "2tb",
        "2 tb"
      ],
      [
        "1"
      ],
      [
        "4"
      ]
    ],
    "einheit": "GB · Platten · Platten",
    "weg": [
      "RAID 0+1: Nettokapazität = (n ÷ 2) × Kapazität (Spiegel über Stripes) = 2000 GB (= 2 TB)",
      "Ausfalltoleranz: 1 – garantiert eine; nach dem ersten Ausfall ist der ganze Stripe-Satz weg, jede weitere Platte im ANDEREN Satz zerstört alles – darum ist RAID 10 robuster",
      "Mindestanzahl Platten für RAID 0+1: 4",
      "Merke: RAID ersetzt kein Backup – es schützt vor Plattenausfall, nicht vor Löschen, Ransomware oder Brand."
    ]
  },
  "usv#2": {
    "typ": "generator",
    "generator": "usv",
    "hinweis": "USV-Arten und Leistungsfaktor gehen über den AP1-Katalog hinaus – hier für die Klausur K3.",
    "frage": "Diese Geräte sollen an eine USV: Server: 450 W, Switch: 60 W, Firewall: 50 W, NAS: 100 W, Router: 30 W. Geplant wird mit 20 % Reserve auf die Summe, der Leistungsfaktor der USV ist 0,8. (1) Benötigte Wirkleistung mit Reserve in W? (2) Mindest-Scheinleistung der USV in VA?",
    "antwort2": [
      [
        "828",
        "828w",
        "828 w"
      ],
      [
        "1035",
        "1035va",
        "1035 va"
      ]
    ],
    "einheit": "W · VA",
    "weg": [
      "Summe der Wirkleistung: 450 + 60 + 50 + 100 + 30 = 690 W",
      "Reserve auf die Summe: 690 W × 1,2 = 828 W",
      "Scheinleistung: S = P ÷ cos φ = 828 W ÷ 0,8 = 1035 VA",
      "Merke: USVs werden in VA angegeben; die Watt-Angabe (Wirkleistung) ist kleiner. Die Überbrückungszeit hängt am Akku – sie muss fürs geordnete Herunterfahren reichen."
    ]
  },
  "usv#1": {
    "typ": "generator",
    "generator": "usv",
    "hinweis": "USV-Arten und Leistungsfaktor gehen über den AP1-Katalog hinaus – hier für die Klausur K3.",
    "frage": "Diese Geräte sollen an eine USV: Server 1: 500 W, Server 2: 350 W, Switch: 120 W, Firewall: 40 W, NAS: 60 W, Router: 30 W. Geplant wird mit 20 % Reserve auf die Summe, der Leistungsfaktor der USV ist 0,6. (1) Benötigte Wirkleistung mit Reserve in W? (2) Mindest-Scheinleistung der USV in VA?",
    "antwort2": [
      [
        "1320",
        "1320w",
        "1320 w"
      ],
      [
        "2200",
        "2200va",
        "2200 va"
      ]
    ],
    "einheit": "W · VA",
    "weg": [
      "Summe der Wirkleistung: 500 + 350 + 120 + 40 + 60 + 30 = 1100 W",
      "Reserve auf die Summe: 1100 W × 1,2 = 1320 W",
      "Scheinleistung: S = P ÷ cos φ = 1320 W ÷ 0,6 = 2200 VA",
      "Merke: USVs werden in VA angegeben; die Watt-Angabe (Wirkleistung) ist kleiner. Die Überbrückungszeit hängt am Akku – sie muss fürs geordnete Herunterfahren reichen."
    ]
  },
  "dhcpbereich#1": {
    "typ": "generator",
    "generator": "dhcpbereich",
    "frage": "Im Netz 10.0.10.0/24 soll der DHCP-Bereich 10.0.10.20 bis 10.0.10.139 ausfallsicher per Split-Scope 80/20 auf zwei DHCP-Server verteilt werden. (1) Wie viele Adressen verteilt Server 1 (80 %)? (2) Wie viele Server 2 (20 %)?",
    "antwort2": [
      [
        "96"
      ],
      [
        "24"
      ]
    ],
    "einheit": "Adressen · Adressen",
    "weg": [
      "Bereichsgröße: 139 − 20 + 1 = 120 Adressen (beide Grenzen zählen mit)",
      "Server 1: 120 × 0,8 = 96 · Server 2: 120 × 0,2 = 24",
      "Die Teilbereiche dürfen sich NICHT überschneiden – sonst vergeben beide Server dieselbe Adresse.",
      "Fällt Server 1 aus, verlängern seine Clients zuerst bei T1 (50 %), dann bei T2 (87,5 %) per Broadcast – Server 2 hat nur 20 % des Bereichs."
    ]
  },
  "dhcpbereich#3": {
    "typ": "generator",
    "generator": "dhcpbereich",
    "frage": "Ein DHCP-Server vergibt im Netz 10.0.10.0/24 den Bereich 10.0.10.20 bis 10.0.10.139. Ausgeschlossen sind 10.0.10.50 bis 10.0.10.59 (statische Drucker und Server). Zusätzlich gibt es 4 Reservierungen (feste IP per MAC-Adresse) innerhalb des Bereichs, aber außerhalb der Ausschlüsse. (1) Wie viele Adressen umfasst der Bereich? (2) Wie viele bleiben für die freie dynamische Vergabe an beliebige Clients?",
    "antwort2": [
      [
        "120"
      ],
      [
        "106"
      ]
    ],
    "einheit": "Adressen · Adressen",
    "weg": [
      "Bereichsgröße: 139 − 20 + 1 = 120 Adressen",
      "Ausschluss: 59 − 50 + 1 = 10 Adressen",
      "Frei dynamisch: 120 − 10 (Ausschluss) − 4 (Reservierungen) = 106",
      "Ausschluss = der Server vergibt die Adresse nie · Reservierung = er vergibt sie immer an dieselbe MAC-Adresse."
    ]
  },
  "netzteil#1": {
    "typ": "generator",
    "generator": "netzteil",
    "frage": "Ein CAD-Arbeitsplatz bekommt: CPU (TDP) 65 W, Grafikkarte 285 W, Mainboard 40 W, RAM (4 Module à 5 W) 20 W, NVMe-SSD 5 W, Lüfter und Pumpe 15 W. Geplant wird mit 20 % Reserve auf die Summe; lieferbar sind Netzteile mit 400, 450, 550, 650, 750, 850, 1000, 1200 W. (1) Benötigte Leistung mit Reserve in W? (2) Welches ist das kleinste ausreichende Netzteil (W)?",
    "antwort2": [
      [
        "516",
        "516w",
        "516 w"
      ],
      [
        "550",
        "550w",
        "550 w"
      ]
    ],
    "einheit": "W · W",
    "weg": [
      "Summe: 65 + 285 + 40 + 20 + 5 + 15 = 430 W",
      "Reserve auf die Summe: 430 W × 1,2 = 516 W",
      "Nächstgrößeres lieferbares Netzteil: 550 W",
      "Merke: Reserve für Lastspitzen (v. a. der Grafikkarte) und Alterung; ein Netzteil mit 80-PLUS-Zertifikat arbeitet bei etwa 50 % Last am effizientesten."
    ]
  },
};

describe("K3-Arten wortgleich (frisch geladen)", () => {
  it.each(Object.keys(GOLD))("%s", async (fall) => {
    const g = await frisch();
    const [art, s] = fall.split("#") as [string, string];
    const fn = { raidk3: g.genRaidK3, usv: g.genUsv, dhcpbereich: g.genDhcpBereich, netzteil: g.genNetzteil }[art]!;
    expect(fn(seed(Number(s)))).toEqual(GOLD[fall]);
  });
  it("ohne Zufallsquelle nehmen sie Math.random", async () => {
    const g = await frisch();
    const spion = vi.spyOn(Math, "random");
    try {
      for (const fn of [g.genRaidK3, g.genUsv, g.genDhcpBereich, g.genNetzteil]) {
        spion.mockClear();
        fn();
        expect(spion).toHaveBeenCalled();
      }
    } finally { spion.mockRestore(); }
  });
});

describe("Tabellen auf Modulebene (frisch geladen)", () => {
  it("GENERATOREN: Reihenfolge, Name, Modul, Thema, AP2-Kennung, Stufe", async () => {
    const g = await frisch();
    const ist = Object.entries(g.GENERATOREN).map(([k, e]) => [k, e.name, e.modul, e.thema, e.ap2 ?? false, e.stufe]);
    expect(ist).toEqual([
      ["uebertragung", "Übertragungszeit", "M03", "Berechnungen: Daten & Übertragung", false, 3],
      ["subnetting", "Subnetting", "M04", "Subnetting", false, 3],
      ["zahlensysteme", "Zahlensysteme", "M03", "Datenmengen & Präfixe", false, 2],
      ["datenmengen", "Datenmengen (GiB/GB, Bit/Byte)", "M03", "Datenmengen & Präfixe", false, 2],
      ["raid", "RAID-Kapazität (AP2-Zusatz)", "M03", "RAID", true, 3],
      ["netzplan", "Netzplan", "M01", "Netzplantechnik", false, 3],
      ["raidk3", "RAID 0/1/5/6/10/0+1 (AP2-Zusatz)", "M03", "RAID", true, 3],
      ["usv", "USV-Dimensionierung (AP2-Zusatz)", "M03", "USV", true, 3],
      ["dhcpbereich", "DHCP-Bereich /24", "M04", "DHCP & Netzwerkdienste", false, 3],
      ["netzteil", "Netzteil-Dimensionierung", "M03", "Berechnungen: Energie", false, 3],
    ]);
    const art: Record<string, string> = {
      uebertragung: "generator", subnetting: "generator", zahlensysteme: "generator", datenmengen: "generator",
      raid: "generator", netzplan: "generator", raidk3: "generator", usv: "generator", dhcpbereich: "generator", netzteil: "generator",
    };
    for (const [k, e] of Object.entries(g.GENERATOREN)) {
      const a = e.fn(seed(7));
      expect(a.generator, k).toBe(k);
      expect(a.typ, k).toBe(art[k]);
    }
    expect(g.K3_ARTEN).toEqual(["raidk3", "usv", "dhcpbereich", "netzteil"]);
    expect(g.NETZTEIL_GROESSEN).toEqual([400, 450, 550, 650, 750, 850, 1000, 1200]);
  });
  it("RAID_K3: Mindestanzahl, Plattenzahlen, Toleranz, Formel je Stufe", async () => {
    const g = await frisch();
    const ist = Object.entries(g.RAID_K3).map(([k, d]) => [k, d.min, d.n, d.tol, d.netto(4, 1000), d.netto(6, 2000)]);
    expect(ist).toEqual([
      ["RAID 0", 2, [2, 3, 4], 0, 4000, 12000],
      ["RAID 1", 2, [2], 1, 1000, 2000],
      ["RAID 5", 3, [3, 4, 5, 6], 1, 3000, 10000],
      ["RAID 6", 4, [4, 5, 6, 8], 2, 2000, 8000],
      ["RAID 10", 4, [4, 6, 8], 1, 2000, 6000],
      ["RAID 0+1", 4, [4, 6, 8], 1, 2000, 6000],
    ]);
  });
  it("USV: jede Geraeteart kommt vor, Server ein- oder zweimal, Werte aus der Liste", async () => {
    const g = await frisch();
    const SOLL: Record<string, number[]> = {
      Server: [300, 350, 400, 450, 500], Switch: [60, 80, 100, 120], Firewall: [40, 50, 60], NAS: [60, 80, 100], Router: [20, 30, 40],
    };
    const gesehen: Record<string, Set<number>> = {};
    for (let s = 1; s <= 400; s++) {
      const teile = /USV: (.*?)\. Geplant/.exec(g.genUsv(seed(s)).frage!)![1]!.split(", ");
      for (const t of teile) {
        const m = /^(\w+)(?: [12])?: (\d+) W$/.exec(t)!;
        (gesehen[m[1]!] ??= new Set()).add(Number(m[2]));
      }
    }
    expect(Object.fromEntries(Object.entries(gesehen).map(([k, v]) => [k, [...v].sort((a, b) => a - b)]))).toEqual(SOLL);
  });
});

describe("A20: deutsche Dezimalschreibweise bei usv/netzteil", () => {
  it("kein Dezimalpunkt in Frage und Weg, jeder Reserve-Faktor mit Komma", async () => {
    const g = await frisch();
    const faktoren = new Set<string>();
    for (const fn of [g.genUsv, g.genNetzteil]) {
      for (let s = 1; s <= 400; s++) {
        const a = fn(seed(s));
        for (const zeile of [a.frage!, ...a.weg!]) expect(zeile).not.toMatch(/\d\.\d/);
        faktoren.add(/ W × (\S+) = /.exec(a.weg![1]!)![1]!);
      }
    }
    expect([...faktoren].sort()).toEqual(["1,2", "1,25", "1,3", "1,4"]);
  });
});

describe("Gantt arbeitet auf Kopien", () => {
  it("die Vorgaengerlisten im Ergebnis sind nicht die der Eingabe", async () => {
    vi.resetModules();
    const g = await import("./terminplan.ts");
    const ein = [{ id: "A", name: "a", dauer: 2, vorgaenger: [] as string[] }, { id: "B", name: "b", dauer: 3, vorgaenger: ["A"] }];
    const aus = g.ganttBerechne(ein);
    aus.vorgaenge[1]!.vorgaenger.push("X");
    expect(ein[1]!.vorgaenger).toEqual(["A"]);
    expect(aus.vorgaenge.map((v) => [v.id, v.start, v.ende, v.puffer])).toEqual([["A", 1, 2, 0], ["B", 3, 5, 0]]);
  });
});
