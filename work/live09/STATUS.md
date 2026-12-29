# Ræveøen 0.9 · Mens Kohaku sover

## Kilder og arbejdslog

Kilderne til 0.8 og byggeværktøjet er gemt i archive-08. De tidligere udgivelser bliver liggende. 0.9 er en ny lokal udgave. Der bliver hverken installeret en pauseskærm eller ændret Windows-indstillinger under arbejdet.

Kohaku falder i søvn ved helligdommen. De første fem historier ligger i src/sleep.js, de næste fem i midnight.js, og morgenstunden i dawn.js. Et fælles udgangspunkt for sovestillingen binder de ti første natscener sammen med turene fra den ene til den næste. Aftenens gæster er de to lokale venner, krabben Kani og blæksprutten Sumi. De fem nye mellemspil i rituals.js er »Stadionbølgen«, »De tre aftryk«, »Bare fem minutter«, »Jeg gør ligesom dig« og »Lys i vinduet«. De to midterste hverdagsglimt har ti små gøremål til hver figur. To døgn efter de første to mellemspil kommer nye fortolkninger.

N starter nr. 76. K åbner Kanis billedbog. T skifter mellem de fem nye mellemspil. V, R, J og galleriet G er bevaret. Via H kan en ø flyttes mellem lokale filer. Gemmeversion 9 i island.js husker afsluttede nathistorier, mellemspil, datoen for det første natteminde samt de første to traditioner. Version 5 til 8 kan læses. Ved det første natteminde begynder Kanis kokosnød i coconut.js at blive til et hjem. Det får nye detaljer efter et, to, tre og fem døgn. Ingen server, dato i skyen eller konto.

## Første visning

De to nye mapper live09/pilot og gensyn09/pilot er til henholdsvis første og anden version. Den første er frosset 28. december 2026 kl. 08.28 UTC. Nummeret på et filmkapitel svarer ikke altid til nummeret i galleriet. 1–10 viser historierne 76–85. Lys i vinduet ligger mellem nat og morgen. 12–16 viser 86–90. 17–20 viser de øvrige nye mellemspil. 21–110 viser alt fra 0.8. Kapitel 111 og 112 vender tilbage til bølgen og aftrykkene. Ni ekstranumre med andre udgaver af »Bare fem minutter« følger til sidst, så alle tre figurer får vist hver ti forskellige vaner. Kontrollen af de 112 første kapitler viste samme indhold og rækkefølge før og efter tilføjelsen. Kalenderen i filmen hopper før kapitel 4, 7, 11, 16, 26, 32, 40, 46, 52, 109 og 111. Før 109 sættes øens alder tæt på fem timers aktivitet. På den måde kan hukommelsen prøves uden at vente 17 dage.

Forpremieren indeholder 93.943 billeder, 121 kapitler og 108 gåture. Ved 30 billeder i sekundet varer den ca. 52 minutter og 11 sekunder. Forprøven bestod med 1.837 stikprøver af tegninger, 5.756 stikprøver af gåture, 64 blandinger af de 90 historier og varianter af de 30 små vaner i flere størrelser. Optællingen af Sumis arme ved løftet i penselhistorien skal ses efter igen.

## Metode

project.cjs læser tegnekoden i pilotkopien, og pieces.cjs samler ni filmede dele og tjekker alle tidsmærker. replay.cjs afkoder mp4 ved 1×. Både afkodning og det faktiske ur skal være fremme før næste ark kan læses. Dommerne ser tidsstyrede billedserier i rækkefølge. De ser ikke en videostrøm som en menneskelig seer. Svar og indlæsning kan være forsinkede. Et ark dækker højst tre sekunder med helbilleder på 1280 × 720 og 640 × 360, tre udsnit på 480 × 268 og alle bevægelserne i mindre udsnit på 143 × 81. 1.136 ark på op til 1920 × 1530 pr. dommer og runde. verify.cjs kontrollerer film, ark, billedrækkefølge, indlæsning, tidsmærker og noter.

## Ekstranumre og billeder

Før ekstranumrene springer det indre ur fra ca. 18.082 til 18.107 sekunder for at starte på den næste usete vane. Programmet viser de ni ekstra kombinationer i rækkefølge som en særvisning. De har hver sin overskrift i dommerpanelet og filmen. I pauseskærmen får man dem enkeltvis hen ad vejen, når en af de to hverdagsstunder vender tilbage. 

Billedet fra Diskotek i morild er valgt som motiv på panoramaet. En prøve af De tre aftryk i panorama viste en hård afgrænsning af skummet nær vandkanten. Den er noteret sammen med løftet i penselhistorien.

## Pilotkontrol

Edge afspillede de 15 nye historier og 15 gåture uden tidsstyring i en skjult, frakoblet browser. Efter 444,81 s kom nr. 1. Alle femten billeder i Kanis bog var husket, og der var ingen scriptfejl. Der blev målt 52.767 anmodninger om et nyt billede. 24 intervaller oversteg 90 ms, længste var 439,7 ms, mens de otte filmdele og senere den niende blev tegnet på samme maskine. Der er ikke garanti for en bestemt billedhastighed på en fysisk skærm.

Webprøver med fem udgaver af gemte øer, to faner, T, J, 45 minder, skærmbredder fra 320 px til 5120 px, fem forskellige hytter, klik på hytte og hule og panoramabilleder bestod. Skjult Windows-prøve med to visninger, 21 gemmefelter og husets fem trin bestod. Ingen installation. Arkivet blev kontrolleret efter udpakning og genskabte identisk HTML.

Tre konkrete rettelser som følge af den tekniske gennemgang. Billedets tape i den smalle udgave ligger nu inden for bogens kant, og den skærpede prøve på 320 px bestod. I 79 styres de seks bagerste arme nu direkte, så der ikke tegnes ekstra arme på Sumi. I 107 følger skumkanten et bredt stykke af strandlinjen og bliver tyndere mod siderne. Disse rettelser er med i den anden udgave.

## Første hold og første rettelser

Billedet, Bevægelserne og Personlighed startede med samme afspilning 08.45.34 UTC. Filmen sluttede 09.37.45. Alle tre så 1.136 ark hver, skrev 121 domme og valgte hver to favoritter. De tidligste afkortede ark blev indlæst igen med opdaterede tidsmærker. Vejledningen bruger nu højst fire ark ad gangen. De sidste bedømmelser kom efter filmens slutning. 118 vurderinger med »justér« fordelte sig på 73 kapitler. De første rettelser er kontrolleret i test/next09/compare.cjs med 73 synlige forskelle på de valgte tidspunkter. Blandt andet løfter Kohaku fødderne i vendinger, Kani hilser efter en kroning, Sumi styrer sine otte arme ved penslen, og solskiven forsvinder bag bjerget i det almindelige format.

I gensynsfilmen bruges de oprindelige gåtider ved sammenligning. Når en ændring flytter vennerne et andet sted hen på stranden, følger tidspunktet for sol, nordlys og senere besøg med filmens oprindelige ur. Pauseskærmens egne ture følger fortsat afstanden. En prøve blev afbrudt af kontrollen for forskellige kildefiler og HTML, da der kom en ny rettelse efter bygningen. Ny bygning og uændrede kilder gav en bestået prøve med 1.936 billeder i 121 kapitler og 108 gåture. Afstandsprøven fandt ingen sammenstød på 5.756 målepunkter i gåturene.

Andet hold begyndte 09.49 UTC. Publikum, Langtidsindtryk og Øens sammenhæng ser den uændrede første film. Deres noter er uafhængige af første hold.


## Andet hold og teknisk efterprøve

Andet holds visning sluttede kl. 10.41.17 UTC. Publikum og Langtidsindtryk valgte begge månegyngen. Publikum genså kapitel 33 og fik derfor 11 ekstra loglinjer. De tæller ikke med to gange. Fortælleren begyndte kl. 10.48 UTC med sin egen afspilning.

Kani går videre med den blå spand som hjelm efter sandslottet. En ildflue følger ham efter dansen, og han får mere tid snude mod klo med ræven ved den lille portal. Nordlys og hvaler venter på sommerfuglen. Lagnet fra »Hvem sagde bøh?« er en lille lysgæst mellem goplerne. På billedet med de tre aftryk er der større afstand mellem de små arme. Sumi får mere tid til sin sandtegning, og bølgen tager den med. Den lyse streg langs hendes tegning virker som måneskin om natten. Fortællerens første ønsker har blandt andet givet Kani en rolle i portrættet. Han sætter de sidste knurhår med sin blå klo.

En særskilt læsning af kilderne har ført til tre nye browserprøver med i alt 13 kontroller i test/next09/visits.cjs. Den første udgave fejlede 11 af dem. Rettelsen lader stjerneræven og goplerne komme på besøg, når de kaldes frem fra bogen, også på øens første aften. De øvrige spontane besøg følger stadig øens ur. Fra 52 tager Kani kronen med, før han kaster den tilbage på den tomme knage. På en ældre ø måles gåturene nu fra de rigtige pladser. Den samme øtilstand bliver sendt til beregningen af ture i gensynsfilmen. De 13 kontroller bestod i den nye prøve. Der var nul afstand fra de tre figurers afsluttende stillinger til deres første skridt efter to simulerede døgn, og ingen ekstra krone på huset midt på turen.

Indtil videre 95 synligt forskellige kapitler i sammenligningen. Genberegningen af turene bevarede 108 ture og 93.943 billeder. Afstandsprøve, prøven af 1.936 filmudsnit og kalenderprøve bestod igen.


## Yderligere kontrol og små bevægelser

Tre prøver (play, transfer og souvenirs) pegede tidligere på filen i outputs selv med ISLE09_DEV sat. Filvalget er rettet i prøverne. I en af de gamle kørsler udløb tiden ved en af 43 eksporter umiddelbart efter prøven af et ugyldigt sandslot. Loggen ligger i test/next09/import/report-first-timeout-1109.json. Årsagen er ukendt. Der er nu tidstagning for hvert forsøg, så det kan undersøges ved gentagelse. Alle tre prøver bestod mod den nye kladde med de 43 eksporter. Den længste eksport tog 34 ms i den prøve.

I nr. 73 rækker søstjernen ud og rører kloen. Den møder Kani i 38 billeder, før de hopper sammen. Den afsluttende familie får lov at flyde uden et ekstra hjerte. I nr. 90 er der bedre plads ved fødderne og to par øjne, der kigger op på skift. I kapitel 120 løfter Kohaku konkylien op fra stranden og lægger den tilbage. På en ung ø bevarer hun sin lyttebevægelse, selv om hun endnu ingen konkylie har. Begge udgaver er prøvet på alle 570 billeder.

I Luftpost bøjer mågen nakken for at se, hvad der hænger under risbollen. Fuglen beholder grebet om maden under bevægelsen. Kohaku lægger hovedet længere tilbage under overflyvningen. Gennemset ved 30 % figurer.


## Forpremieren afsluttet 11.40 UTC

Alle syv dommere afleverede hver 121 domme om forpremieren. 206 favorit, 379 virker og 262 justér. De 262 fordelte sig på 95 forskellige kapitler. Desuden blev klospidsen i Sover hun nu? justeret efter en dom med »virker«. I alt 96 kapitler med udvalgte sammenligninger. Ønsker i samme scene er afvejet sammen, og ikke alle forslag er fulgt ordret. Den forbudte gynge og Kuglefisken fik hver syv favoritter.

Afspilningerne tog 3.131,462 / 3.131,445 / 3.131,437 s. Sidste ark blev lagt frem kl. 11.40.31 UTC. Den største forsinkelse ved frigivelse af et ark var 49 ms. Indlæsningen hos dommerne lå længere efter. Tiden fra frigivelse til dommernes billedkald i sekunder står her som median, 95-percentil og maksimum. Ark der blev afkortet i et langt svar, blev hentet igen. Gentagelser er talt én gang.

| Dommer | Median | 95 % | Maks. |
|---|---:|---:|---:|
| Billedet | 152,7 | 375,9 | 405,7 |
| Bevægelserne | 270,6 | 548,2 | 625,7 |
| Personlighed | 123,0 | 273,2 | 294,5 |
| Publikum | 148,0 | 300,0 | 378,2 |
| Langtidsindtryk | 99,9 | 283,7 | 363,4 |
| Øens sammenhæng | 371,5 | 1.065,4 | 1.168,0 |
| Fortælleren | 32,8 | 111,9 | 168,1 |

Den første films 93.943 billeder og alle 847 undertekstdomme fordelt på syv danske spor er læst tilbage og kontrolleret. Ingen af sporene er valgt automatisk.

Kani får nu sin egen tur over puderne med stjernen i Det sidste hop. I ekstranumrene kæder bevægelserne de tre venner sammen. Et glimt fra dirigentstokken får Sumi til at dukke sig. Hun løfter sit lille sneglehus i strakt arm, før hun sætter det på hovedet. Kanis to løse ører vipper til hendes trommeslag, og når hun gemmer sig bag blomsten, titter han op gennem sandet.


## Den reviderede ø og prøverne

Gensynets kilde blev låst 11.47 UTC. Den identiske fil i outputs og gensyn09/pilot har SHA-256 1ece54c4560e0cc2c490dc8677ab4d153e3bc32d839482c5849158852cf6db9a. Gensynsfilmen blev samlet 11.59 UTC. Kontrol af samme afviklingsplan, startbilleder, kapitellængder og bogtilstand som i forpremieren bestod. Inden første visning blev hver af de 93.943 tidspunkter kontrolleret mod 30 billeder i sekundet.

Edge fulgte de første 15 historier og ture uden at ændre browserens ur og uden samtidig produktion eller afspilning af film. De 15 billeder var gemt, da nr. 1 startede efter 443,66 s. 52.894 anmodninger om et billede. 16 intervaller over 90 ms, længst 308,2 ms ved opstart. Efter første sekund var længste interval 182 ms. Ingen scriptfejl. Se test/next09/autoplay-final.json. Kaldet brugte standardnavnet autoplay-pilot.json, så den tidligere måling står alene som sammenfatning ovenfor. Brug tredje argument ved fremtidige målinger, fx node test/next09/autoplay.cjs ../outputs/Raeveoen-09/Raeveoen.html kontrol.

Den skjulte Windows-prøve i WebView2 bestod. To simulerede skærme meldte sig klar hver for sig. ZIP-filen er pakket ud på ny, og kildekoden gav identisk HTML. Ingen ændring af Windows, skærmlås eller installation. Ingen fysisk prøve på to skærme.

Følgende prøver mod den færdige HTML bestod. Se test/next09/end-*.log. Kalenderen med tidligere udgaver, fem trin i huset og begge traditioner. Fordeling af 64 blandede sæt à 90 historier. Afstande ved 5.756 punkter på alle 108 ture. Kald af gæster. Kronen og turene efter 2 døgn. 43 nye eksporter med største svartid 41 ms. Ingen eksterne forespørgsler eller scriptfejl i flytteprøven. Alle 45 minder og brug af bøger på forskellige bredder. Prøver af 20 panoramabilleder i 5120 × 1440 og forprøven med 1.936 filmudsnit. Det animerede kort viser et eget udsnit af nr. 82 i 365 billeder på 18,25 s.

Den første gennemløbsprøve fejlede i både 16∶9 og 32∶9 i test/next09/loop.cjs efter alle 90 historier og 90 ture. En forventning fra 0.8 regnede med revet før det første venskabsminde. Materialet ligger i test/next09/loop-before-milestones. I 0.9 går rækkefølgen fra 76 til 90 og derefter 1 til 75. Den udvidede prøve aflæser nu alle tre bøger ved alle 91 begyndelser. Begge formater bestod med det første natteminde efter 1 historie, første venskabsminde efter 61 og første minde fra revet efter 76. Datoen i hver bog blev bevaret efterfølgende, og alle 45 minder blev gemt. Skift til Øliv bestod i begge formater. Der var ingen ændringer i øen for at få prøven til at bestå.


## Gensyn på første hold

De samme tre dommere fra første hold så den reviderede udgave fra kl. 12.09.28 UTC. Afspilningen sluttede kl. 13.01.40. De fulgte billedarkene i rækkefølge og læste færdig i eget tempo. Billedet genåbnede ark 20, 21 og 31. Bevægelserne genåbnede 20 og 21. Alle tre gemte nye domme til alle 121 kapitler. De havde adgang til deres egne tidligere noter. 93 af de 118 tidligere »justér« blev nu til »virker« eller »favorit«. 25 fik »justér« igen, og 24 andre domme fik nu »justér«. Billedet fremhævede pandekagen på gåturen. Bevægelserne satte pris på den ekstra afstand undervejs. Personlighed nævnte den lille ildflue på bladet. Mere spil i skummet, når bølgen tager aftrykkene, var et ønske hos to af dem. Det næste hold begyndte kl. 13.20.30.


## Afbrydelse under andet holds gensyn

En brugsgrænse afbrød de tre dommere omkring 13.54 UTC. Publikum havde da skrevet 54 domme, Langtidsindtryk 62 og Øens sammenhæng 53. Afspilleren fortsatte ved 1× og sluttede kl. 14.12.41. De samme dommere fortsatte arbejdet ca. 14.14–14.16 UTC med kapitel 55, 63 og 54 på de frigivne ark. Således er det andet holds gensyn efter afbrydelsen en efterfølgende gennemgang. De oprindelige tidspunkter er bevaret i loggen. Panelet oplyser om pausen og om den fælles tidsplan i filmene.


## Stoppet efter brugerens ønske 2026-12-28T14:27:02.409Z

Dommerne er stoppet. Forpremieren er komplet med 847 domme. Gensynet har 593 gemte domme. art 121, motion 121, personality 121, long 84, audience 73, world 73, story 0. Ved eventuel fortsættelse skal de samme dommere begynde ved første ugemte kapitel. Fortælleren mangler hele sin visning. Den reviderede film uden undertekster findes i gensyn09/visning.mp4. Ingen ny rendering nødvendig. Dommerpanelet er foreløbigt. Slutkontrol af den samlede udgivelse og de sidste undertekstspor afventer alle domme.

## Gensynet fortsatte 29. december 2026

Ved genstarten var der 593 domme i gensyn09. SHA-256 for HTML i både outputs og pilotkopien stemte stadig med filmen. Der er ikke ændret i selve pauseskærmen efter dommernes gensyn. Fortælleren fik sin første fulde afspilning af den reviderede film fra 07.28.24 til 08.20.35 UTC. Den varede 3.131,458 s.

De samme tre dommere fra den afbrudte anden visning fortsatte ved det første kapitel uden en gemt dom. Publikum og Øens sammenhæng fik en ny afspilning fra kapitel 74 ved 1×. Den tog 1.140,464 s, fra kl. 07.30.05 til 07.49.06 UTC. Langtidsindtryk fik en afspilning fra kapitel 85. Den tog 856,436 s, fra kl. 08.03.15 til 08.17.32 UTC. Begge starter ved det foregående hele sekund. I gensyn09/replay.cjs er de to kørsler angivet med --resume=74 og --resume=85. De oprindelige visninger og deres tidsmærker er bevaret. Der er ikke ændret i dommene fra før pausen.

De sidste 416 ark til hver af de to dommere og de sidste 311 til Langtidsindtryk er registreret særskilt i resume-74 og resume-85. I de tre læselogge går henholdsvis 6, 6 og 13 tidligere ark igen, fordi vi begyndte et kapitel forfra. Hver af de tre rækker med tidsmærker i de gemte domme omfatter præcis 1.136 forskellige ark. Forsinkelse er målt fra den afspilning der blev brugt ved bedømmelsen. Det omfatter ventetiden under den første afbrydelse den 28. december.


## Alle syv dommere er færdige

Begge film har 121 kapitler med 108 ture og 93.943 billeder. De samme syv dommere har givet 847 vurderinger pr. film. Hver af de 1.694 vurderinger har et tidsmærke og et fuldstændigt sæt ark i rækkefølge for sit kapitel. I sidste runde er alle 847 kommentarer læst tilbage fra de syv danske undertekstspor i Gensynet.mp4, også efter opdelingen i kortere tekstbidder. Hele den udgivne film kunne afkodes. Den største forsinkelse fra afspilning til frigivelse i anden runde var 43 ms.

| Dommer | Favorit før → nu | Virker før → nu | Justér før → nu | Median i sek. | 95 % i sek. | Maks. i sek. |
|---|---:|---:|---:|---:|---:|---:|
| Billedet | 24 → 38 | 49 → 69 | 48 → 14 | 218,5 | 635,2 | 715,0 |
| Bevægelserne | 18 → 9 | 60 → 81 | 43 → 31 | 75,3 | 130,5 | 161,2 |
| Publikum | 35 → 38 | 50 → 75 | 36 → 8 | 392,5 | 1.923,9 | 1.996,8 |
| Langtidsindtryk | 22 → 30 | 54 → 73 | 45 → 18 | 238,5 | 1.652,2 | 1.714,1 |
| Personlighed | 34 → 45 | 60 → 72 | 27 → 4 | 430,2 | 992,2 | 1.067,0 |
| Øens sammenhæng | 43 → 38 | 51 → 63 | 27 → 20 | 388,6 | 1.929,2 | 1.987,3 |
| Fortælleren | 30 → 46 | 55 → 59 | 36 → 16 | 914,7 | 1.834,7 | 1.969,5 |
| I alt | 206 → 244 | 379 → 492 | 262 → 111 | | | |

De tre tidskolonner viser forsinkelsen fra frigivelse til åbning af arket under gensynet. Filmene blev afspillet ved 1×. Dommerne læste de store billedark i eget tempo og kunne være langt efter filmen. Ingen af resultaterne er en måling af menneskelige seeres reaktioner.

Af de 262 oprindelige »justér« blev 164 til »virker« og 44 til »favorit«. 54 fik »justér« igen fra samme dommer, enten af samme grund eller for en anden detalje. 57 andre vurderinger blev til nye »justér«. De 20 nye kapitler gik fra 46 til 17 »justér«. Samlet var der færre »justér« i 73 kapitler, uændret antal i 29 og flere i 19. Det eneste kapitel med syv favoritstemmer ved gensynet er Den forbudte gynge.

### Det vil dommerne stadig gerne se

Fire kapitler fik hver fire »justér« på gensynet. I Månekaninen foreslog alle fire at flytte landingen fri af hytten. I De tre aftryk handler det både om skummets bevægelse, lyset fra månen og de tre spors placering. I Bare fem minutter handler det om kronen, lysene og pladsen omkring Sumi. I Den sidste brise savnede dommerne, at spiren blev stående, eller at vennerne fulgte den med arm og blik. Det er forslag til næste version. Den udgivne HTML svarer fortsat til den gennemgåede udgave.

## Slutkontrol

Alle syv filer i outputs/Raeveoen-09 bestod den lokale udgivelseskontrol. De to films billedspor svarer til de afspillede udgaver. Panelet bestod i fire bredder fra 320 til 1.400 px, inklusive tidslinje, zoom, begge sæt af syv undertekstspor og alle 1.694 vurderinger. Alle 96 sammenligninger viste ændringer. Windows-arkivet indeholder samme HTML som gensynet. Filernes kontrolsummer findes i live09/integrity.json. Alle seks leverancer fra 0.8 er uændrede.
