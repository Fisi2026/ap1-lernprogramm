# NACHSCAN_KLASSEN – poolweiter Nachscan aller Fehlerklassen (Arbeitspaket 2, A54) – Vorarbeit, Scan NICHT gefahren

**Stand 01.12.2026, gmail (Cloud-Orchestrator):** nur die Klassenliste. Der Scan selbst ist offen (5h-Budget des Laufs, BUILD_LOG 349).
Die Skripte der Vorläufer (`_to_delete/helfer/m03/nachscan.js`, `scan.js`) lagen in der ungetrackten Ablage und sind im frischen Klon nicht da.
**Herkunft der Liste:** `Explore`-Agent (Haiku) über `QUALITAET_M01`–`M08` – **Entwurf, nicht nachgemessen**. Vor dem Scan je Klasse die
genannte Fundstelle lesen und die Regex an den bekannten Treffer-IDs proben (`regeln/messen.md` 11.10.: `--probe` mit bekannten Fällen,
auch einer, der rot sein muss). Scan über das ganze Frage-Objekt (`JSON.stringify` je Frage über `tools/pool_laden.js`, auch `faelle`);
jeden Treffer bewerten, die Rohausgabe ist kein Ergebnis.

| Quelle | Klasse | Regex / Suchmuster (aus der Quelle) | bekannte Treffer |
|---|---|---|---|
| M01:190,224 | Toleranz „unter 10 %“ statt Kurs „bis ~5 %“ | `unter 10 %`; `±10 %` | M01-008, M07-313 |
| M01:192,143 | Risikomaßnahme „Vermindern oder Vermeiden“ | `Vermindern oder Vermeiden`; `Vertretung` | M01-007, M01-702 |
| M01:193,68 | unbelegte Zahlen | `85 €/h`; `Marge` | M01-107, M01-111, M02-314 |
| M01:200, M03:501, M08:107 | ASCII-Umlaute / Überkorrektur | `(ae\|oe\|ue)(chst\|ss\|ber\|nd)[a-z]*`; `hoechst\|groess\|koenn\|muess\|fuer \|ueber`; `zürst` | M01-487/501–503/513/514, M03-314/315/906, M05-001, M07-313, M08-347 |
| M02:114,178 | veraltete Partnerstufe | `Gold Partner` | M02-314 |
| M02:129,151,157 | „Werktage“ für Mo–Fr | `Werktage`; `werktags`; `business days` | M02-733/953/959 (neu: FALL-07, umgesetzt) |
| M02:120,142 | Rabatt/Skonto-Begriffe | `kaskadierende Rabatte`; `Reihenfolge der Abzüge` | M02-534 (gelöscht), M02-926 |
| M02:25,77,132 | Eisbergmodell (nicht im Katalog) | `Eisberg` | M02-750 |
| M02:127, M03:467 | internes Katalogkürzel im Lernertext | `\((FK\|LF\|AK\|TK)\d{2}\)` | M02-731, M03-743 |
| M02:110, M03:447, M06:150,259 | alternde Namen/Jahre | `BildschArbV`; `März 2024`; `seit Jahren`; `zuletzt 2011` | M03-609/610, M02-310, M06-202/951 |
| M03:387,528 | A: BITV als Arbeitsplatz-Vorschrift | `BITV[^"]{0,160}(Arbeitsplatz\|Arbeitsplätze\|Unternehmen)` | M03-008, M03-020 |
| M03:388,528 | B: TCO ohne Entsorgung | `TCO[^"]{0,200}(− ?Restwert\|- ?Restwert)` (Gegenprobe ohne `Entsorgung`) | M03-012/541/940 |
| M03:413,446,534; M04:247,341,394 | M04-735: Aufgabe ↔ Bewertungsschlüssel | `(mindestens \|)(vier\|4\|fünf\|5) (Kriterien\|Maßnahmen\|Vorteile\|Gründe\|Punkte)`; `Ebenfalls richtig\|Ebenfalls vertretbar` | M03-010/117/612/618/619/743/776/780/843, M01-008, M05-109, M06-017/308 |
| M03:401,452,541 | N: AP2-Stoff in AP1 | `VLAN\|Trunk\|802\.1Q\|Spanning Tree\|STP\b\|NAT\b\|ARP\b`; `RAID`; Subnetz nach Hostzahl | M03-079/483/562/702/706/961, M06-942, FALL-02-e |
| M03/M06/M07 | Verweisziel ohne Begriff | `Strukturanalyse`; `Marktort`; `präventiv`; `Passwort-Manager`; `ECDHE`; `Break-even`; `RTO` | M06-030/702/940/960/301/304, M07-461 |
| M06:287,349; M04:354,367 | falsche Abschnittsnummer / erfundener Verweistext | Abschnitt gegen `grep -n` der Kursdatei; `"verweis":"[^"]*(Fallstudie\|GmbH\|Praxisszenario)` | M06-208, M04-114/118/120/301, **26 Fälle-Teilaufgaben (umgesetzt)** |
| M03:415,471,484 | Fachbegriff verdreht | `Arbeitsschutzbestimmung`; `privat[^"]{0,40}(APIPA\|169\.254)`; `Porter` | M03-206/774/743 |
| M03:414,429,450 | Distraktorerklärung rechnet falsch | `(\d[\d.,]*) ?(GB\|W\|€)? ?[x×] ?(\d[\d.,]*)` | M03-105/113/301/306/606, FALL-08-e (umgesetzt) |
| M03:417,470 | Einheiten-Falle | `÷ 1,024` | M03-103/723 |
| M03:449,451 | Bestand rechnet/widerspricht | `802\.11ax[^"]{0,40}6 ?GHz`; `Diagonale` | M03-613/616 |
| M04:336,337 | A: GPL ohne Weitergabe-Bedingung | `GPL[^"]{0,300}(veröffentlich\|offenleg)` ohne `weitergeb\|Weitergabe\|vertreib` | M04-008/019/310/312/703 |
| M04:338 | B: Apache als GPL-Beispiel | `Apache[^"]{0,60}GPL\|GPL[^"]{0,120}Apache` | M04-009 |
| M04:351 | E: IPv6 verdreht | `fe80[^"]{0,200}(wenn kein\|falls kein\|ohne DHCPv6-Server)` | M04-104 |
| M04:352 | F: include/extend verdreht | `include[^"]{0,40}(Dreieck\|gefüllt)`; `extend[^"]{0,80}(vom Basis\|Basis-Use-Case aus)` | M04-111 |
| M04:363 | I: abstrakte Klasse ⇒ abstrakte Methode | `abstrakt[^"]{0,120}mindestens eine abstrakte Methode` | M04-209 |
| M04:364 | J: mündlich „nicht rechtsverbindlich“ | `mündlich[^"]{0,80}(nicht rechtsverbindlich\|unwirksam\|ungültig)` | M04-305 |
| M04:392 | L: Dokumentationsadresse als öffentlich | `(192\.0\.2\|198\.51\.100\|203\.0\.113)\.[0-9]+` | M04-905 |
| M04:382,383 | Adressfehler / CNAME | `169\.x\|169\.\*\|Klasse C[^"]{0,40}/16`; `CNAME[^"]{0,120}nicht auf` | M04-438/462/516 |
| M04:124, M08:79 | Firmenname ohne Umlaut | `pool_query.js firmen` (nicht grep) | M04-117/924, M08-308/352 |
| M06:286,296 | HTTPS-Inhalt ohne TLS-Inspection | `(443\|HTTPS)[^"]{0,400}(Inhalt\|Deep Packet\|erkennen)` ohne `TLS-Inspection` | M06-040/073/080/081 |
| M06:275,276 | Art. 32 nennt MFA / Art. 15 | `Art\. ?32[^.]{0,120}(MFA\|Multi-Faktor\|2FA)`; `Art\. ?15[^"]{0,400}(Kontaktdaten\|Verarbeiter)` | M06-016/302/020 |
| M06:299,300 | Art. 33 als harte Frist; Statistik | `spätestens[^"]{0,40}72\|72[^"]{0,40}spätestens`; `Statistisch` | M06-110/313/945/205 |
| M06:301 | eIDAS/QES überzogen | `qualifizierte elektronische Signatur\|eIDAS` | M06-112/305 |
| M06:312 | Passwort-Hash | `SHA-?256[^"]{0,80}(Salt\|Passw)` | M06-501/941/973 |
| M06:328, M07:281 | veraltete Erklärung zu ersetzter Option | `Falsch ist\|ist keine (geeignete )?Schutzmaßnahme` | M06-403/771/774, M07-700/703 |
| M07:226,238 | 1: SLA → Kompensation ohne Pönale | `(Ausfallzeit\|SLA\|Verfügbarkeit).{0,120}(Schadensersatz\|Service-Credits\|Kompensation)` | M07-007/101/302/308/310 |
| M07:227,228 | 2+3: Nachkalkulationsquote; > 100 % = Verlust | `Nachkalkulationsquote`; `(über\|>) ?100 ?%[^.]{0,40}Verlust` | M07-010/012/313/314/921/922 |
| M07:242,243 | 6: Gewährleistung zwingend | `Gewährleistung.{0,80}zwingend\|zwingend.{0,60}Gewährleistung` | M07-002/105/106 |
| M07:245,265,275 | 7 + 11: § 640 Abs. 3 pauschal; § 640 statt § 644 | `seine Mängelrechte`; `Die Rechte daraus gehen verloren`; `§ 640` | M07-039/202/217/223/306/307 |
| M07:257–259 | 8/9/10: Vision im Leitbild; Rogers; Verzug ↔ Rücktritt | `Leitbild.{0,80}Vision`; `Rogers\|vier Typen`; `Rücktritt` | M07-116/606/608/204/222/118/303 |
| M08:44,60,136 | Schriftform Ausbildungsvertrag (Textform seit 1.8.2024) | `schriftlich`; `Textform` | M08-008/109/700 |
| M08:58,155 | Tarifvertrag „gilt für alle“ | `gilt für alle` | M08-615 |
| M08:78,89 | Typ `konsole` für Fachbegriff | Typ `konsole` außerhalb Befehlsfragen | M08-307/326/337 |
| M08:52,72 | JArbSchG „Krankenhäuser“ | `Krankenhäuser` | M08-101 |

Neu aus Q9 (Fälle) und Paket 3, beim Scan mitnehmen: **Art. 4 Nr. 12** (`Artikel 4 Nummer 12\|Art\. ?4 Nr\. ?12`), **Faktor 8 „falsche Richtung“**
(`falsche Richtung`), **Bestand widerspricht sich** (Aussage ↔ eigene Erklärung, nur lesend), **Cross-Selling = Upsell** (`Upsell\|Up-Selling`).
