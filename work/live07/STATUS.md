# Ræveøen 0.7 · Den tredje skygge

Brugeren bad om hele udvidelsen, fem uafhængige dommere i realtid med større billeder og efterfølgende forbedringer. Den tidligere nattevagt er afsluttet og angår 0.6. Ingen nedlukning eller installation i denne opgave.

## Forpremiere

Pilotfilen og de tilhørende kilder ligger urørt i live07/pilot. En visning har 60 historier og ti mellemspil i 70 kapitler, 68 ture hen over stranden, 54.393 billeder ved 30 Hz og 30 minutter 13,1 sekunders spilletid. Visningen begynder med de fem første møder og viser venskabet med fremrykket kalender før kapitlerne 6 og 12. De to sidste mellemspil er en prøve af øen efter seks døgn ved fem timers afspilning.

project.cjs og show.cjs benytter pilotudgavens spilfunktioner. pieces.cjs fremstiller fem dele af filmen parallelt, med forrige billede ved hver samling og kontrol af samtlige billedtider. replay.cjs afkoder den samlede film med 1× afspilning og frigiver først et billedark, når både uret og afkodningen har passeret det sidste billede. Den samme film og de samme 656 ark bruges til begge hold. Hvert ark viser højst tre sekunder med 960 × 540 og to 480 × 270 oversigtsbilleder, et udsnit på 360 × 202 pr. sekund og alle 30 bevægelsesbilleder på 107 × 61. Dommerne ser tidsstyrede billedserier. Kapitlerne i deres noter er visningens rækkefølge og kan afvige fra galleriets numre.

Brug node live07/status.cjs for at se forløbet. Med --edits vises forslag. Efter begge hold kontrollerer verify.cjs de tidsstemplede afspilninger, billeder og 350 domme. Størrelser og tidsmærker er målt i filmens kilder. Tidsforskellen mellem frigivelse og åbning inkluderer ventetid i værktøjer og eventuel efterslæb.

## Levering

Den færdige ø under outputs/Raeveoen-07 er selvstændig. Kritik og rettelser kan sammenlignes via Dommerpanelet.html, med den oprindelige visning i Visningen.mp4. Forbedringer skal ikke ændre forpremierens kopi. Filmen er lydløs. Øen har bølger og små lyde, der kan slås til. Venskab og opdagelser gemmes lokalt i et nyt format med separat fil og nøgle for 0.7. Ældre kilder og leverancer er bevaret.

## Aktuel fremdrift

- Windows-forprøve fra windows07 og pack07.cjs, hovedbrowser, standardformat og panorama, galleri, V, PNG-eksport, overførsel, venskabsniveauer og foreløbig sammenligning er afprøvet. Der er syv billeder på 5120 × 1440 i test/next07 med en eksport i outputs. Den endelige pakke skal bygges igen efter dommernes forslag.
- Pilotens hele film med alle tidsstempler og alle 656 ark blev fremstillet på 628,4 s og hold 1 startede 04.33.56 UTC. Koden anvender en tidligere optagelse til billedernes bevægelse. Efter gennemgang indlæses forpremierens tegnekode fra live07/pilot og den endelige fra src inde i samme rapport med adskilte lærreder og lokal tilstand.
- Testkommandoer fra work omfatter node test/next07/calendar.cjs, node test/next07/play.cjs ../outputs/Raeveoen-07/Raeveoen.html, node test/next07/loop.cjs ../outputs/Raeveoen-07/Raeveoen.html normal og wide, node test/next07/transfer.cjs og node test/next07/panorama.cjs.


## Første visning og rettelser

De tre første dommere afsluttede hver 70 vurderinger efter en afspilning på 1.813,123 sekunder. Billede valgte kapitel 16 og 60, bevægelse valgte 31 og 45, og personlighed valgte 4 og 22. Forpremieren for det næste hold begyndte 05.05.25 UTC på den samme film. Deres noter er adskilt. Ved afkortet billedoutput blev enkelte ark åbnet igen.

Den første runde gav blandt andet Sumi en rolle på sandslottet og i skyggespillet, bedre kontakt mellem personerne i vindklokken og et spring i Langs vandkanten. Det andet hold har foreløbig inspireret den lille stjerne under gåturen, ro omkring håndtrykket og en regnbue ind i måneskinnet. Før og nu sammenligner de to sæt tegnekode med fælles kalender, ur og framerate. De nye gåture starter og slutter på de nye positioner. I panelet tager turene samme tid som i forpremieren. To af dem er fysisk kortere på selve øen.

En stikprøve i test/next07/spacing.cjs måler nærhed mellem en omtrentlig højde på Kani og Kohakus ben i hver anden bevægelsesramme på turene. Før viste den 73 mulige sammenfald fordelt på 14 ture, efter den nye placering ingen. Det er en geometrisk stikprøve, der ikke kan afgøre billedkvalitet. De første 45 ændrede kapitler er desuden kontrolleret for synlig forskel i de to faktiske browserelementer ved de valgte tidspunkter.


## Afslutning 28. december 2026

Begge visninger er færdige. Afspilning nummer to tog 1.813,132 sekunder. Program og rå video er de samme for begge hold. Alle fem fik 656 ark med 54.393 bevægelsesbilleder. verify.cjs har sammenholdt rækkefølgen, tidsmærker, ark, log og noter i check.json. Dommernes medianer fra frigivelse til åbning ligger fra 7,1 til 11,1 sekunder. Maksimum er 83,7 sekunder, bl.a. ved genoptagelse. Flere ark er genåbnet ved afkortet visning. Der mangler ingen. Det er tidsstyret billedlæsning af en afspilning ved 1×. Dommerne ser ikke et glidende videobillede direkte.

| Dommer | Favorit | Virker | Justér | To udvalgte kapitler i filmens rækkefølge |
|---|---:|---:|---:|---|
| Billede | 19 | 29 | 22 | 16 og 60 |
| Bevægelser | 14 | 37 | 19 | 31 og 45 |
| Publikum | 20 | 34 | 16 | 13 og 23 |
| Langtidsindtryk | 17 | 38 | 15 | 22 og 69 |
| Personlighed | 20 | 33 | 17 | 4 og 22 |

Alle fem valgte Boblerne svarer som favorit i kapitlets vurdering. Kapitel 22, Herfra kan vi se det hele, blev valgt i to af de fem afsluttende top-to-lister.

Der er 350 domme, heraf 89 med Justér. 87 henviser til kapitler med en billedsammenligning af en rettelse. To andre handler om sammenhæng. Ønsket til Løvbunken blinker er gennemført på den indgående tur i kapitel 40. Hatteønsket ved kapitel 51 er håndteret i Ølivs vægtning af rækkefølgen. 64 faste blandinger med 60 historier i hver gav ingen grupper på tre hatte i træk i rhythm.cjs efter justeringen, mod fire i første forsøg. Fri blanding garanterer ingen bestemt rækkefølge.

Jeg har valgt mellem modstridende ønsker. Ildfluerne danner stadig et hjerte. En enkelt flyver ned til Kanis mindre svar. Postkortet rykker frem, når Sumi er med, og viger for månen. Kani bærer støvlen til trappen allerede i slutningen af sin historie, så den kan stå der, når han selv går videre. Den sidste melonspire blomstrer i den følgende historie. Den gemmes ikke frem til næste kalenderdag. Nogle handlinger kræver bestemte minder, afstand eller vejr. Den endelige ø har stadig 60 historier og 10 mellemspil. I den faste prøve er turene ved historien om støvlen og to andre historier ændret i længde. Panelet bevarer forpremierens spilletid med de nye gåtures slutpunkter.

### Slutprøver

- Den endelige HTML gav alle 60 historier i rækkefølge, de 59 gåture imellem dem, overgangen til første historie og en prøve af Øliv i begge billedformater. De hurtige browserprøver, 15 sider og PNG-eksport, migration, genåbning, filoverførsel, de negative importprøver, panel og panorama bestod. Kalenderens besøg, vejr og femtimerstidspunkt er simuleret.
- Forprøver med rigtigt ur i Edge tog 434,47 og 434,39 sekunder for de 15 nye historier inkl. gåture. Fire skjulte WebView2-visninger spillede 500 sekunder hver i en selvstændig prøveversion. Se test/next07/windows-watch/RESULTAT.md. Den afsluttende Windows-prøve kørte den endelige fil og den byggede .scr med skjult forhåndsvisning. Ingen installation eller ændring af systemindstillinger. Ingen fysisk fuldskærmsprøve på flere skærme.
- I den rettede tidslinje blev der taget 1.128 stikprøver med 68 ture. Afstandsprøven fandt ingen af de markerede mulige sammenfald i den afsluttende kørsel. Panelets 49 rettelser har alle en synlig forskel i de to lærreder i test/next07/changes/audit.json. Det viser forskelle og er ikke en ny dommerrunde.
- Alle 70 kapitler og fem danske undertekstspor er læst tilbage. 857 tekstblokke i alt. Afkodning af hele filmen, identiske videopakker, 365 postkortbilleder, panorama på 5120 × 1440 og ZIP med 50 filer, kontrolsummer og genopbygget HTML bestod. live07/integrity.json indeholder den afsluttende kontrol af de seks leverancer, og alle seks filer i 0.6 stemmer med de oprindelige kontrolsummer.

