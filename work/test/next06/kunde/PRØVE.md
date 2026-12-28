# Ræveøen 0.6 · Uafhængig kundeprøve, 27. december 2026

**Bestået.** Ingen konkrete fejl i de afprøvede handlinger.

## Grundlag

- Raeveoen-Windows.zip fra outputs/Raeveoen-06 var 16.861.628 byte. SHA-256 før og efter prøven var 4EB04A7155D30C35CB5DBED8121E1A21DC3864559F9B2D2788C8AA40906B7148.
- Udpakket med Expand-Archive til en ny mappe, »Prøve af Ræveøen 0.6 på Windows«. Raeveoen/Raeveoen.html havde SHA-256 8F7FC13C50DE98C10E82504AB17282CD863B3E62088FFC43275D2E473D3C69B8.
- Fulgt START HER.txt. Installeret Microsoft Edge 159.0.4402.78, headless, offline, uden lyd, 1600 × 900. Lokal Playwright Core 1.62.1 åbnede filen direkte med file:// i en ny, isoleret profil. Ingen webserver, injektion, ændret tid eller direkte adgang til øens interne tilstand. Profil og downloads blev holdt adskilt fra brugerens filer.
- Afspilleren kørte i almindelig tid uden pause eller spring. Musen blev bevæget lidt hvert andet sekund for at holde titlen synlig. Prøven aflæste titler og tog skærmbilleder.

## Afspilning

Første observation af hver titel er angivet i sekunder efter filens indlæsning. Tiderne er stikprøver med ca. to sekunders interval, ikke præcise sceneskift.

| Historie | Først set efter | Titel |
|---|---:|---|
| 40 | 1,0 s | Huset, der løb om kap |
| 41 | 28,2 s | Banke, banke på |
| 42 | 54,2 s | To på et frimærke |
| 43 | 82,2 s | Et svar fra dybet |
| 44 | 110,2 s | Små spor af morild |
| 45 | 138,1 s | Fra alle os på havet |
| 01 | 168,1 s | Frokost på afveje |

»På tur med Kani« optrådte efter hver af de seks historier. Tiden til næste historie var cirka 2 min. og 48 sek. inklusive gåture. Bogens tæller viste seks afsluttede historier.

## Postkort, flytning og genstart

1. H åbnede Øens minder direkte på postkort 01, »To på et frimærke«. Det var kort 1 af 1. Begge pile var korrekt inaktive.
2. »Gem postkort« gemte Strandpost 01 - Kani.png, 1600 × 1050 px, 2.446.436 byte. PNG-hovedet og den åbnede illustration blev kontrolleret. Kortet havde billede, læsbar besked, underskrift, frimærke og stempel.
3. »Tag øen med til en anden browser« og »Gem en kopi« gav Raeveoen - mine minder.json på 260 byte. JSON kunne læses og indeholdt bl.a. seks historier, tid og oplysninger om alle tre strandfund.
4. Edge blev lukket helt, derefter startet igen med samme profil og file://-adresse. Afspilningen begyndte med »Frokost på afveje«. Øens minder viste stadig dag 1, seks historier, eremitkrebsen, den foldede båd, søstjernen og samme første kort.
5. Ekstra kontrol efter genstartsprøven. En anden tom, isoleret Edge-profil viste nul historier og et tomt album. »Åbn en kopi« viste seks historier fra den downloadede fil, mens tælleren i bogen fortsat viste nul. Efter »Brug den valgte ø« viste bogen seks historier, de tre strandfund og kort 01. Status var »Din ø er flyttet ind«.

Der var ingen registrerede sidefejl eller konsoladvarsler. Sidernes eneste observerede fil- eller netværksanmodninger var de lokale HTML-åbninger. Alle testbrowsere er lukket.

## Afgrænsning og dokumentation

Prøven dækker browserudgaven på Windows i headless Edge. Den dækker ikke fysisk visning, lyd, andre browsere, pauseskærmen, alle 45 historier, gamle gemte øer eller nye kort over flere døgn.

Rå log i kunde.jsonl, struktur i resultat.json, optagede handlinger i trin.txt og ekstra importprøve i kopi.jsonl. Billeder ligger i billeder/ med 28 fra hovedprøven og fire fra importen. Testfiler og egne isolerede profiler ligger i prøvemappen. Ingen ændringer i produktet.
