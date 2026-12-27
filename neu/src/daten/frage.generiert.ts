/* ERZEUGT von tools/build_schema.js aus tools/schema/frage.schema.json (N37 U3, E60).
   NICHT von Hand aendern – dort aendern und `node tools/build_schema.js` laufen lassen; check.sh prueft es. */
/* oxlint-disable */
export type FrageRoh = ({
id: string
pruefungsteil: ("AP1" | "AP2")
modul: string
thema: string
gebiet: ("A1" | "A2" | "A3" | "A4" | "A5" | "B1" | "B2" | "B3" | "M9")
typ: ("mc" | "freitext" | "lueckentext" | "zuordnung" | "bild" | "erklaeren" | "mehrfach" | "mtf" | "kreuztabelle" | "szenario2" | "reihenfolge" | "dropdown" | "hotspot" | "fehlersuche" | "rechenassistent" | "matrix" | "beschriftung" | "trace" | "konsole" | "kalkulation" | "baukasten" | "felder" | "rechenweg" | "netzplan" | "code" | "struktogramm" | "gantt" | "diagramm")
schwierigkeit: (1 | 2 | 3 | 4)
frage: string
erklaerungKurz: string
erklaerungLang?: string
verweis?: string
tipp?: string
wissenspunkt?: {
id: string
naehe: ("kern" | "rand")
}
rechner?: boolean
wichtigkeit?: {
ap1: (0 | 1 | 2 | 3)
ap2: (0 | 1 | 2 | 3)
grund: string
}
varianten?: {

}[]
} & ({
typ: "mc"
/**
 * @minItems 4
 * @maxItems 4
 */
optionen: string[]
loesungIndex: number
/**
 * @minItems 4
 * @maxItems 4
 */
distraktorErklaerungen: string[]
} | {
typ: "mehrfach"
/**
 * @minItems 3
 */
optionen: string[]
/**
 * @minItems 1
 */
loesungIndizes: number[]
distraktorErklaerungen?: string[]
} | {
typ: "mtf"
/**
 * @minItems 3
 */
aussagen: {
text: string
wahr: boolean
}[]
} | {
typ: "kreuztabelle"
/**
 * @minItems 2
 */
zeilen: string[]
/**
 * @minItems 2
 */
spalten: string[]
/**
 * @minItems 2
 */
loesung: boolean[][]
} | {
typ: "szenario2"
schritt1: {
frage: string
/**
 * @minItems 2
 */
optionen: string[]
loesungIndex: number
}
schritt2: {
frage: string
/**
 * @minItems 2
 */
optionen: string[]
loesungIndex: number
}
/**
 * @minItems 2
 */
feedback1: string[]
} | {
typ: "reihenfolge"
/**
 * @minItems 3
 */
schritte: string[]
} | {
typ: "dropdown"
/**
 * @minItems 1
 */
luecken: {
/**
 * @minItems 2
 */
optionen: string[]
loesung: number
akzeptiert?: string[]
}[]
freitext?: boolean
} | {
typ: "lueckentext"
/**
 * @minItems 1
 */
luecken: string[][]
} | {
typ: "zuordnung"
/**
 * @minItems 3
 */
paare: string[][]
/**
 * @minItems 1
 */
extra?: string[]
} | {
typ: "hotspot"
svg: string
/**
 * @minItems 2
 */
zonen: {
x: number
y: number
w: number
h: number
richtig?: boolean
label?: string
}[]
} | {
typ: "fehlersuche"
/**
 * @minItems 2
 */
zeilen: string[]
fehlerZeile: number
} | ({
schritte?: {
[k: string]: unknown
}[]
} & {
typ: "rechenassistent"
/**
 * @minItems 2
 */
schritte: {
text: string
/**
 * @minItems 1
 */
loesung?: unknown[]
formel?: string
dezimalen?: number
}[]
variablen?: {
[k: string]: {
min: number
max: number
schritt?: number
}
}
}) | {
typ: "matrix"
/**
 * @minItems 4
 * @maxItems 4
 */
quadranten: string[]
/**
 * @minItems 2
 */
elemente: {
text: string
quadrant: number
}[]
xAchse?: string
yAchse?: string
} | {
typ: "beschriftung"
svg: string
/**
 * @minItems 2
 */
ziele: {
loesung: string
}[]
/**
 * @minItems 2
 */
labels: string[]
} | {
typ: "trace"
/**
 * @minItems 1
 */
code: string[]
/**
 * @minItems 1
 */
spalten: string[]
/**
 * @minItems 1
 */
zeilen: unknown[][]
folgeformeln?: {
[k: string]: string
}
} | {
typ: "konsole"
/**
 * @minItems 1
 */
aufgaben: {
prompt: string
/**
 * @minItems 1
 */
akzeptiert: string[]
}[]
} | {
typ: "kalkulation"
/**
 * @minItems 1
 */
kopf: unknown[]
/**
 * @minItems 1
 */
zeilen: unknown[][]
folgeformeln?: {
[k: string]: string
}
} | {
typ: "baukasten"
/**
 * @minItems 1
 */
geruest: string[]
/**
 * @minItems 2
 */
ziele: {
loesung: string
}[]
/**
 * @minItems 2
 */
bausteine: string[]
} | {
typ: "freitext"
musterloesung: string
schluesselbegriffe?: {
/**
 * @minItems 1
 */
pflicht: (string | string[])[]
kuer?: (string | string[])[]
}
punkteliste?: {
nennungen?: number
/**
 * @minItems 1
 */
punkte: {
id: string
text: string
punkte: number
paar?: string
/**
 * @minItems 1
 */
begriffe: (string | string[])[]
}[]
}
} | {
typ: "erklaeren"
musterloesung: string
schluesselbegriffe?: {
/**
 * @minItems 1
 */
pflicht: (string | string[])[]
kuer?: (string | string[])[]
}
punkteliste?: {
nennungen?: number
/**
 * @minItems 1
 */
punkte: {
id: string
text: string
punkte: number
paar?: string
/**
 * @minItems 1
 */
begriffe: (string | string[])[]
}[]
}
} | {
typ: "bild"
svg: string
unterTyp: "mc"
/**
 * @minItems 4
 * @maxItems 4
 */
optionen: string[]
loesungIndex: number
/**
 * @minItems 4
 * @maxItems 4
 */
distraktorErklaerungen?: string[]
} | {
typ: "bild"
svg: string
unterTyp: "dropdown"
/**
 * @minItems 1
 */
luecken: {
/**
 * @minItems 2
 */
optionen: string[]
loesung: number
akzeptiert?: string[]
}[]
} | {
typ: "bild"
svg: string
unterTyp: "lueckentext"
/**
 * @minItems 1
 */
luecken: string[][]
} | {
typ: "felder"
/**
 * @minItems 1
 */
spalten: string[]
/**
 * @minItems 1
 */
zeilen: ({
fest: string
} | {
id: string
art: "text"
punkte: number
/**
 * @minItems 1
 */
begriffe: (string | string[])[]
muster: string
} | {
id: string
art: "zahl"
punkte: number
/**
 * @minItems 1
 */
loesung: number[]
toleranz?: number
einheit?: string
} | {
id: string
art: "auswahl"
punkte: number
/**
 * @minItems 2
 */
optionen: string[]
loesungIndex: number
} | {
id: string
art: "mehrfach"
punkte: number
/**
 * @minItems 2
 */
optionen: string[]
/**
 * @minItems 1
 */
loesungIndizes: number[]
} | {
id: string
art: "adresse"
punkte: number
format: ("ipv4" | "ipv6" | "cidr" | "mac" | "port")
/**
 * @minItems 1
 */
loesung: string[]
genau?: boolean
})[][]
zeilenFrei?: boolean
nennungen?: number
} | {
typ: "rechenweg"
einheit?: string
zwischen: {
id: string
name?: string
wert: number
punkte: number
toleranz?: number
folge?: string
}[]
ergebnis: {
id: string
name?: string
wert: number
punkte: number
toleranz?: number
folge?: string
}
/**
 * @minItems 1
 */
wege?: {
[k: string]: number | string | {
wert: number
folge?: string
}
}[]
/**
 * @minItems 1
 */
musterweg?: string[]
} | {
typ: "netzplan"
/**
 * @minItems 1
 */
vorgaenge: {
id: string
name?: string
dauer: number
vorgaenger: string[]
}[]
gegeben?: {
[k: string]: {
faz?: number
fez?: number
saz?: number
sez?: number
gp?: number
fp?: number
}
}
abfrage: {
felder: ("faz" | "fez" | "saz" | "sez" | "gp" | "fp")[]
kritischerPfad?: boolean
projektdauer?: boolean
}
gewichte: ({
gesamt: number
} | {
vorgang?: {
[k: string]: number
}
vorgangSonst?: number
kritischerPfad?: number
projektdauer?: number
})
} | {
typ: "code"
sprache: ("sql" | "pseudocode")
vorgabe?: string
sql?: {
/**
 * @minItems 1
 */
elemente: {
id: string
punkte: number
klausel: string
/**
 * @minItems 1
 */
soll: string[][]
}[]
}
/**
 * @minItems 1
 */
zeilen?: {
id: string
punkte: number
/**
 * @minItems 1
 */
soll: string[]
}[]
musterloesung: string
} | {
typ: "struktogramm"
/**
 * @minItems 1
 */
bausteine: string[]
vorgabe?: StruktFolge
soll: StruktFolge
alternativ?: StruktFolge[]
} | {
typ: "gantt"
zeitachse: {
von: number
bis: number
einheit: string
}
/**
 * @minItems 1
 */
vorgaenge: {
id: string
name?: string
dauer: number
vorgaenger: string[]
}[]
gegeben?: string[]
abfrage: {
balken: boolean
abhaengigkeiten?: boolean
}
gewichte: {
balken?: number
abhaengigkeit?: number
}
} | {
typ: "diagramm"
palette: ("er" | "usecase" | "aktivitaet" | "klasse")
vorgabe?: {
/**
 * @minItems 0
 */
knoten: {
id: string
art: ("entitaet" | "anwendungsfall" | "akteur" | "aktion" | "start" | "ende" | "ablaufende" | "entscheidung" | "zusammenfuehrung" | "teilung" | "synchronisation" | "klasse")
name?: string
/**
 * @minItems 0
 */
attribute?: {
name: string
schluessel?: boolean
}[]
/**
 * @minItems 0
 */
methoden?: {
name: string
}[]
}[]
/**
 * @minItems 0
 */
kanten: {
von: string
nach: string
art: ("beziehung" | "assoziation" | "include" | "extend" | "generalisierung" | "fluss" | "aggregation" | "komposition" | "vererbung")
name?: string
/**
 * @minItems 2
 * @maxItems 2
 */
kard?: string[]
}[]
}
soll: {
/**
 * @minItems 0
 */
knoten: {
id: string
art: ("entitaet" | "anwendungsfall" | "akteur" | "aktion" | "start" | "ende" | "ablaufende" | "entscheidung" | "zusammenfuehrung" | "teilung" | "synchronisation" | "klasse")
/**
 * @minItems 1
 */
name?: string[]
punkte?: number
/**
 * @minItems 0
 */
attribute?: {
/**
 * @minItems 1
 */
name: string[]
schluessel?: boolean
punkte?: number
}[]
/**
 * @minItems 0
 */
methoden?: {
/**
 * @minItems 1
 */
name: string[]
punkte?: number
}[]
}[]
/**
 * @minItems 0
 */
kanten: {
id: string
art: ("beziehung" | "assoziation" | "include" | "extend" | "generalisierung" | "fluss" | "aggregation" | "komposition" | "vererbung")
von: string
nach: string
/**
 * @minItems 1
 */
name?: string[]
/**
 * @minItems 2
 * @maxItems 2
 */
kard?: string[]
punkte?: number
kardPunkte?: number
}[]
}
/**
 * @minItems 1
 */
sammel?: {
id: string
punkte: number
/**
 * @minItems 1
 */
elemente: string[]
}[]
}))
export type StruktBlock = ({
art: "anweisung"
text: string
id?: string
punkte?: number
} | {
art: "wenn"
bed: string
ja: StruktBlock[]
nein: StruktBlock[]
id?: string
punkte?: number
} | {
art: "solange"
bed: string
rumpf: StruktBlock[]
id?: string
punkte?: number
} | {
art: "wiederhole"
bed: string
rumpf: StruktBlock[]
id?: string
punkte?: number
} | {
art: "zaehle"
bed: string
rumpf: StruktBlock[]
id?: string
punkte?: number
} | {
art: "auswahl"
bed: string
/**
 * @minItems 1
 */
faelle: StruktFall[]
id?: string
punkte?: number
})

export interface StruktFolge {
art: "folge"
kinder: StruktBlock[]
}
export interface StruktFall {
fall: string
kinder: StruktBlock[]
id?: string
punkte?: number
}
