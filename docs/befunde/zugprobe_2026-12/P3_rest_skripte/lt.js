const L=require(process.argv[2]+'/tools/kern.js');const F=require(process.argv[3]);const by={};for(const f of F)by[f.id]=f;
console.log(by["M04-058"].frage.slice(200));
const T=[["M04-058",0,["4 Bits","4 Bit"]],["M04-058",2,["255.255.255.240",".240"]],["M04-058",3,["14 Hosts","14 Geräte"]],
["M04-121",0,["Netz-ID","Netzteil","Netzadresse","Network-ID","Netzwerkteil"]],["M04-121",1,["Host-ID","Hostteil","Geräteteil"]],["M04-121",2,["Präfix","Prefix"]],["M04-121",3,["10.0.0.0/8 ","10.0.0.0 /8","10/8"]],
["M03-311",0,["Einkauf","Beschaffungsprozess"]],["M03-311",1,["Fertigung","Herstellung","Leistungserstellung"]],["M03-311",2,["Vertrieb","Verkauf","Absatzprozess"]],["M03-311",3,["unterstützende Prozesse","Supportprozess","Unterstützungsaktivitäten","Querschnittsfunktionen"]],
["M04-030",0,["Abgrenzung","Nicht-Ziele","Kannkriterien"]],["M04-030",1,["Muss-Anforderungen","Pflichtkriterien","Mussziele"]],
["M05-113",0,["DIN EN ISO 9000:2015","ISO9000","EN ISO 9000"]],["M05-113",1,["ISO 9001:2015","DIN ISO 9001"]],["M05-113",2,["KVP-Prozess","Kaizen","kontinuierliche Verbesserung"]],
["M05-114",0,["Verhütungskosten","Vorbeugungskosten"]],["M05-114",1,["Fehlerentdeckungskosten","Prüf- und Fehlerentdeckungskosten"]],["M05-114",2,["Interne Fehlerkosten","interner Fehlerkosten","Nacharbeitskosten"]],
["M06-028",0,["6TB","6 Terabyte"]],["M06-092",3,["240 €","240,00 EUR","240 Euro"]],["M06-312",1,["technische","technischen Maßnahmen"]],["M06-313",2,["Bekanntwerden der Verletzung","Kenntnis","Kenntniserlangung"]],
["M07-224",1,["schlüssige","stillschweigend","konkludenten"]],["M07-418",1,["Organisationsdiagramm","Organisationsplan","Organigram","Organisationsschaubild"]],
["M02-207",0,["Inhaltsübersicht","Gliederung","Tagesordnung"]],["M02-207",1,["Lösungsansatz","Lösungskonzept"]],["M02-207",2,["Varianten","Angebotsvarianten","Lösungsvarianten"]],["M02-207",3,["Next Steps","weiteren Schritte","weitere Vorgehen"]],
["M03-783",0,["1.200 W","1200W"]],["M03-783",2,["1.875 VA","1875VA","1875 W"]],["M06-045",1,["2 Platten","zwei Platten"]],["M06-551",0,["12TB","12 Terabyte"]],["M08-351",0,["Analyse der Aufgaben"]],["M06-060",0,["Intrusion-Detection-System","Intrusion Detection"]]];
for(const [id,i,vs] of T){const a=by[id].luecken[i];console.log(id,i,vs.map(v=>v+'='+(L.gradeLueckeTolerant(a,v)?1:0)).join(' | '));}
