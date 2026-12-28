# Ræveøen 0.8 · Når havet trækker sig

## Arbejdslog

Udvidelsen er lavet som en ny lokal version, og kilderne til 0.7 er bevaret i archive-07. Den tidligere nattevagt er afsluttet. Der er ikke bestilt en Windows-installation eller nedlukning.

N åbner nr. 61, R viser revet i Sumis bog, og J går til den næste af de fem nye stille stunder. De er også tilgængelige fra bogen og blandes med de ti tidligere pauser i Øliv. En fuldført historie fra 61 til 75 giver et minde. Den første sætter dato på besøget. Der dukker en siddeplads op efter ét døgn og en mere efter tre. V viser stadig de første femten minder. Den nye gemmeversion 8 gemmer både den første dato og de enkelte minder. Tidligere data fra 5, 6 og 7 kan læses.

Kilden til stranden, hulen og overgangene ligger i reef.js. Historierne er fordelt på ebb.js, pools.js og diving.js. De stille stunder i interludes.js giver hver figur fem små gøremål, med en anden fordeling på senere besøg. Seks små gæsteoptrædener i visitors.js og fem reaktioner på gåturene i walk.js afhænger af blandt andet venskab, ruten og hvor meget der ellers sker. Der kan også gå tid, hvor vennerne bare sidder sammen.

## Forpremiere

Pilotfil og kilder er frosset i live08/pilot. De 90 kapitler består af 75 historier og 15 mellemspil med 88 gåture. Programmet er 70.640 billeder ved 30 billeder i sekundet, i alt 39 minutter og 14,67 sekunder. Kalenderen i filmen hopper før kapitel 6, 12, 20, 26, 32 og 89. De to sidste kapitler afprøver en ø efter ni døgn med fem timers aktiv tid. Kalenderhop og øens gemte alder er simuleret.

project.cjs og show.cjs bruger pilotens figurtegninger og bevægelser. pieces.cjs fremstiller syv sammenhængende dele med kontrol af samtlige billedtider. replay.cjs afkoder filmen ved 1×. Et billedark frigives, når både uret og afkodningen har nået det sidste billede på arket. Hvert hold får de samme 854 ark. Hvert ark viser op til tre sekunder med en oversigt på 960 × 540 og to på 480 × 270. Hver række forneden viser et udsnit på 360 × 202 og alle sekundets 30 billeder på 107 × 61. Dommerne ser tidsstyrede billedserier og kan afslutte en vurdering efter afspilning. Kapitlerne i bedømmelserne følger filmen og kan have andre numre end i galleriet.

Kontroller før optagelsen omfattede 1.463 stikprøver, alle syv turtyper, 90 kapitler, alle tre antal pladser, samt særskilte figurprøver i forskellige størrelser. De seks vurderinger skal registreres uden fælles drøftelse. Den sjette dommer ser især efter, om øen hænger sammen fra den ene historie til den næste.

## Inden dommerne

Den første komplette afspilning i Edge ved almindelig hastighed i en tom, frakoblet profil gennemførte alle 15 nye historier og gåture og nåede tilbage til historie 1 efter 436,37 sekunder. På den belastede maskine var længste målte afstand mellem to browserkald 391 ms. Ingen scriptfejl. R og V, de 30 forskellige billeder, de fem J-pauser, klik på hulen i to formater, import, eksport, skift mellem faner, kalender, 64 blandinger samt 4.809 geometriske stikprøver af gåture blev også prøvet i piloten. Med identiske versioner var der en lille afrundingsforskel under hardwareacceleration. Ved identisk softwaretegning matchede 270 sammenligningsbilleder. Det er kun måleværktøjet som bruger denne indstilling.

I panorama ved skumring og om natten var den nye sandbanke for lys i forhold til øen. Den fik en farvepalet afstemt efter lyset og en blød overgang. Begge ændringer er afprøvet i panorama, på panelets to lærreder og ligger i den nye udgave. Piloten forbliver uændret.

## Rettelser under visningerne

Dommerne fik den samme frosne udgave. Hver af de første tre har afleveret 90 selvstændige vurderinger. Efter afkortning af værktøjssvar genåbnede de henholdsvis 15, 4 og 17 billedark og registrerede visningstiden igen. De sidste tre følger en ny afspilning med samme billedstørrelser.

Under det andet holds gennemgang fik blomst, sneglehus, tegning og krone et synligt forløb mellem historier. Natten fortsætter under nordlyset, og solnedgangen varer over flere gåture. To vifteblomster bliver tilbage efter nr. 68. Prøven fans.cjs gemte og genåbnede øen, flyttede datoen tre døgn og målte de to små tegn i nr. 69. Der var henholdsvis 245 og 262 ændrede billedpunkter omkring dem. To sammenhængende dyk fra 71 til 72 beholder havbunden gennem gåturen. Andre udgange fra dykket lader vandet trække sig væk.

En ny gennemspilning i Edge ved almindelig hastighed af de 15 nye historier og gåture efter rettelserne i dem nåede den første gamle historie efter 436,11 sekunder. Alle 15 minder var gemt. Længste målte ophold var 459 ms på den belastede maskine. En supplerende prøve registrerede tid og historie for hvert ophold over 90 ms. Den varede 435,95 sekunder med 19 sådanne ophold. Det længste var den første animationstakt på 467 ms. Efter de første tre sekunder lå det største på 233 ms, stadig i første historie. Målingerne er fra en separat, skjult 1600 × 900 profil med frakoblet netværk. De tæller browserens animationstakter og siger ikke, hvor mange unikke billeder en fysisk skærm viste. Begge målinger gælder mellemliggende udgaver. Se test/next08/autoplay-after-reef.json og autoplay-trace.json.


## Seks dommere · afsluttet 28. december 2026

Begge afspilninger er afsluttet. De tog 2.354,677 og 2.354,670 sekunder. Hver af de seks agenter har afleveret 90 selvstændige bedømmelser plus sit helhedsindtryk. verify.cjs har sammenholdt pilotens program, de to visningers filer og tidsstempler, de seks læselogge og hver eneste bemærknings liste over billeder. Der mangler ingen ark. De sidste tre dommere genåbnede 4, 4 og 3 ark efter afkortning i værktøjet.

Afspilleren kørte ved 1×. Den største forsinkelse ved frigivelse af ark var 42 ms. Dommerne læste billederne i serier og kunne være bagefter undervejs. Målt fra frigivelse til åbning ligger den enkelte dommers median mellem 9,6 og 12,4 sekunder. Største enkeltforsinkelse var 87,1 sekunder. Se check.json, feltet view. Det er en tidsstyret billedgennemgang. Den kan ikke afgøre, hvor jævnt filmen opleves på en fysisk skærm.

| Dommer | To personlige valg med filmens kapitelnumre |
| --- | --- |
| Billedet | 23 Den tredje skygge · 36 Med rokkeekspressen |
| Bevægelserne | 2 Trædesten · 24 En fingerspids fra hinanden |
| Publikum | 28 Hvem er højest? · 43 Et svar fra dybet |
| Langtidsindtryk | 42 Herfra kan vi se det hele · 59 En byge på øen |
| Personlighed | 33 En mølle for meget · 59 En byge på øen |
| Øens sammenhæng | 5 Flyttedag · 60 En lur i solen |

Blandt de 540 bedømmelser var der 142 favoritstemmer, 245 gange »virker« og 153 gange »justér«. Kuglefisken og Kapløb med havet fik begge seks favoritstemmer. Alle kapitler med »justér« har en ændring. Der er synlige forskelle i 63 historier og alle 15 mellemspil i test/next08/changes/audit.json. Flere ønsker er løst sammen. Sammenfald mellem en kommentar og et ændret kapitel siger alene, at kapitlet er blevet bearbejdet. Der er ingen ny karakterrunde efter rettelserne.

Vi har prioriteret blikke, pauser, klare konturer og forbindelser til noget, der skete tidligere. Ved redningskransen kommer hvalernes spring efter kuglefiskens hjælp. Skyggekrabben fik Kanis spire og ét enkelt hjerte. I det sidste gensyn kan man se stenbuen gennem vandet og Sumis vink. Sumi får flere egne små reaktioner. Ved to dyk lige efter hinanden går vennerne nu videre på havbunden. Kronen har en tydelig vej i udvalgte historier og på gåturen. Der er stadig ikke et permanent sted at opbevare den i alle historier. Den store lyserøde blæksprutte og Sumi er forskellige gæster.

## Slutkontrol

- Slutudgaven bestod 1.463 stikprøver af alle 90 kapitler og 88 gåture. Tre gåture ændrede længde efter nye slutstillinger. Turene efter kapitel 5, 10 og 18 ændrede sig med henholdsvis −9, +4 og −4 billeder ved 30 billeder i sekundet. I »Før og nu« bruger begge udgaver forpremierens ur, så man kan sammenligne dem direkte.
- De to accelererede offlineprøver af 75 historier i rækkefølge og skiftet til Øliv bestod i 16∶9 og 32∶9. Den geometriske kontrol af 4.805 positioner på 88 gåture markerede ingen sammenfald. Prøven er et skøn ud fra placering og størrelse. Den tester ikke hver tegnet kontur.
- 64 blandinger, de to album, 30 forskellige billeder og billedtekster, kalenderen, tre siddepladser, filoverførsel, gamle formater, afvisning af beskadigede data, samtidige faner, knapper, hule og mobilbredder bestod. Ni panoramaer blev tegnet i 5.120 × 1.440. Forsiden viser nr. 61 på en ø med alle minder.
- Dommerpanelet bestod i browseren med 540 domme, 90 par, seks undertekstspor, tre store billedark som eksempler, forstørrelse og mobilvisning. Samtlige 78 kontroltidspunkter viste en målbar forskel i de to billedserier. Filmen er forpremieren. Alle 70.640 billeder blev afkodet uden fejl, og alle seks valgfri danske undertekstspor blev læst tilbage og sammenlignet med teksterne. Postkortet fra nr. 71 har 365 billeder over 18,25 sekunder.
- Windows-værten blev genbygget, prøvet skjult med WebView2 og pakket med kildekode. Genopbygning fra den udpakkede ZIP gav samme HTML. Windows-programmet er usigneret og er ikke installeret. Der er ikke foretaget en fysisk prøve med flere skærme. De længere skjulte WebView2-prøver af piloten er beskrevet i test/next08/windows-watch/RESULTAT.md.
- release.cjs har kontrolleret de seks leverancer, HTML i arkivet, panoramastørrelse, filmens uændrede billedspor, postkortet og samtlige seks filer fra 0.7. De afsluttende kontrolsummer findes i integrity.json.

