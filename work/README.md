# Kohaku’s Island · The Fourth Cup

The [plan](PLAN.md) and [drawing guide](windows10/island/README.md) describe the 1.0 browser player and the Windows screensaver. Both use the same [source](src) and [eight media files](assets). Everything needed for playback travels in one HTML file.

## Build and test

Run the following commands from `work` with Node.js 22 or 24. The HTML build has no dependencies outside Node. The builder resolves paths relative to this folder. With no argument it writes `Kohakus-Island-1.0.html` here.

~~~sh
node build.cjs ../outputs/Kohakus-Island-1.0/Kohakus-Island.html
~~~

For the additional tests use a local installation of Chrome. The commands below show the development dependencies used for this release. In a fresh checkout on Windows, run

~~~powershell
npm install --no-save --no-package-lock playwright-core@1.62.1 @napi-rs/canvas@0.1.100 jszip@3.10.1
$html = '../outputs/Kohakus-Island-1.0/Kohakus-Island.html'
node test/next10/quality/check.cjs $html
node test/next10/invitation/check.cjs
node test/next10/fourthcup/check.cjs
node test/next10/fourthcup/visits.cjs
node test/next10/seasons/check.cjs
node test/next10/seasons/browser.cjs $html
~~~

The [functional suite](test/next10/quality/README.md) includes migration, exported islands, device settings, downloads and transitions. Some migration checks use the older downloads in the repository. The scene tests inspect props, movement and scale. The full browser loops advance a controlled animation clock. Real-time AI judging is a separate process.

### Windows and the public site

Follow the [Windows build guide](windows10/BUILD.md) and build with the same HTML as above.

~~~powershell
.\windows10\build.ps1 -Html $html -WithSource -Test
node pack10.cjs --check
node test/next10/native/check.cjs
node pack10.cjs
node test/next10/native/check.cjs --release
~~~

The last check extracts the ZIP, recovers the media, rebuilds the HTML and compares the bytes with the standalone edition. Windows tests use hidden windows. The ZIP includes the Windows sources and the JavaScript builder.

The static website is served from [docs](../docs). Its `play.html` is an exact copy of the release. The silent trailer and pictures are generated from the same file with Chrome, FFmpeg and FFprobe.

~~~powershell
Copy-Item -LiteralPath $html -Destination ../docs/play.html
node screen10/trailer.cjs ../docs/play.html
node screen10/site/check.cjs ../docs/play.html
~~~

### Comparing the two cuts

The [screening log](screen10/STATUS.md) explains the film, the separate viewing sessions and the review method. The offline archive uses the pinned drawing scripts and itineraries to play the same scenes. The separate MP4s and raw timing records are only needed for production audits.

~~~powershell
node screen10/compile.cjs
node test/next10/screenings.cjs ../outputs/Kohakus-Island-1.0/Screenings.html
~~~

### English 0.9 archive

The original English UI and drawing sources are kept in [archive-09/src](archive-09/src). `node archive-09/build.cjs ../test/next10/old.html` produces an isolated copy using the common artwork. The original ZIP builder is preserved as `archive-09/portable.cjs`. Its working directory is the unpacked source folder with its own local assets. Use `node test/next09/calendar.cjs` to test the old memory format.

## Danish production archive

The [English viewing guide](../docs/screenings.md) lists all 121 chapters in both languages. The two Danish screenings use the original sources in `live09/pilot/src` and `gensyn09/pilot/src`. The reviewed films, individual frames and local pilot HTML files remain on the production machine. Leave `ISLE09_DEV` unset for historical release checks.

<details>
<summary>Original development notes in Danish, versions 0.1–0.9</summary>

These notes describe earlier builds. Use the instructions above for the current edition.

# Ræveøen · arbejdsmappe til demo 0.1

Den færdige leverance ligger i `../outputs`. Øen kører offline, uden server. Intet er installeret som fast pauseskærm. Udgangspunktet er en original tegnefilm om en voksen kitsune og en krabbe med hverdagskomik på et fast udsnit af en lille ø.

## Byg igen

Kør i denne mappe. Det lokale `node_modules` er en henvisning til maskinens eksisterende værktøjer. Den indgår ikke i leverancen.

~~~powershell
node build.cjs
node test/invariants.cjs
node test/viewer.cjs Raeveoen.html demo
node test/run-pano.cjs Raeveoen.html pano
~~~

`build.cjs` bruger kun Node.js. Koden står i `src`. Se `om-oe.md`, `billedprompter.md` og `windows/BUILD.md` om spilletid, grafik, filrækkefølge og Windows-vært. I udpakningsscriptet i den udpakkede ZIP er stien relativ til `kilde/oe`. De seks PNG-filer og to MP3-filer findes allerede i `assets` her.

Browserprøverne bruger playwright-core og lokalt installeret Chrome. `test/run.cjs` afspiller i normalt format. `test/run-pano.cjs` afspiller i 32∶9. Hver af de to lange prøver tager omkring seks minutter og tyve sekunder. `test/pano.cjs` gemmer rene stillbilleder. Det valgte solnedgangsbillede er `test/pano-6.png`.

`node movie.cjs render 1920` bruger @napi-rs/canvas og FFmpeg til at tegne og kode udvalgte sekvenser fra den normale visning. `node mix.cjs mux` lægger lyden på og gemmer `test/Raeveoen-hd.mp4`. Postkortet har en separat otte sekunders scene i `post-akt.js`. `node post.cjs test` tester overgangen i løkken. `node post.cjs render 960 20` gemmer `test/post.webp`.

Windows-udgaven skal ligge i `windows/dist` sammen med kildekoden til værten. Kopiér den samme nye HTML til den mappe og til `../outputs`, når en revideret build er godkendt. `node pak.cjs` bruger jszip til at oprette Windows-arkivet ud fra en eksplicit filliste. Arkivet indeholder kildekoden til HTML og Windows-værten. Produktionsværktøjerne til film og postkort ligger kun her i arbejdsmappen.

## Afprøvet den 27. december 2026

- `test/final-run.log` viser et helt gennemløb i panorama med 15 historier, tilbage til starten efter 360,24 sekunder og en lille Øliv-scene efter skift. Den tidligere gennemløbstest i standardformat ligger i `test/long.log`.
- `test/invariants-final.log` viser 756 prøver af tegnetilstanden, alle 15 galleriknapper, fem klikområder og to PNG-eksporter.
- `test/endurance.log` viser en tidsmæssig simulering af 50 døgn uden billedtegning. `test/cache-final.log` dækker 3.360 tegninger.
- `test/display.log` viser målinger af tegnekald i en skjult Chrome ved 5120 × 1440 og 2560 × 1440. Målingerne kan afvige fra billedfrekvensen på fysiske skærme.
- `test/sounds-final.log` viser Web Audio-hændelser, pause, sceneskift og lyd fra. `test/media-final.log` dækker det animerede WebP-billede, PNG-panoramaet og MP4 ved seks tidspunkter.
- `test/pair-final.log` og `test/smoke-final.log` dækker to skjulte WebView2-vinduer, den kompilerede pauseskærms miniature, skalering og nedlukning. Der blev ikke taget kontrol over brugerens skrivebord. Fysisk visning på alle skærme og stop med rigtig mus eller tastatur er ikke afprøvet.
- Fra den udpakkede ZIP kunne de otte mediefiler og den selvstændige HTML genskabes byte for byte. Windows-værten blev også genbygget med den lokale kopi af Microsofts NuGet-pakke og bestod sin test.

Den automatiske godkendelseskontrol afviste samlet oprydning af testkopier. De berørte filer ligger under `test`, adskilt fra leverancen.

## Demo 0.2 · mindre figurer

Den nye leverance ligger i `../outputs/Raeveoen-02`. Den første udgave ligger stadig i mappen ovenover. `archive-01` indeholder første udgaves kildefiler. Det ændrede ønske var væsentligt mindre figurer på skærmen. Jeg valgte 40 % af den oprindelige størrelse. Skyderen og plus/minus i browseren tillader 20 til 100 %. Tasten 0 nulstiller. Størrelsen gælder kun i den aktuelle fane, indtil siden genindlæses. Windows bruger 40 %.

Figurernes skala er forankret ved (1040, 805). Hav, himmel og fjerne objekter tegnes i øens koordinater. Fiskeline, båd, måge, lanterner, drage, stjerneskud og fyrværkeri tager højde for de to koordinatsystemer. Galleriet viser de store miniaturefigurer.

I denne version skriver `movie.cjs` og `mix.cjs` filmfiler med endelsen `-small.mp4`. Postkortet bygges med `node post-small.cjs render 1280 20`. De opdaterede prøver ligger i `test/size-controls.cjs`, `test/invariants.cjs`, `test/media-small.cjs` og `test/release-small.cjs`. De bestod sammen med skjulte Windows-prøver. Der er ikke ændret i computerens indstillinger.


## Demo 0.3 · rundt på hele øen

Leverancen ligger i `../outputs/Raeveoen-03`. Browseren starter ved Muslingekongen (nr. 16) og viser de 20 nye først. Windows starter stadig Øliv i tilfældig rækkefølge. Begge starter ved 30 %. Størrelsesvalget gælder også fiskestimen, de to springende fisk med vandstænk og alle fem klikreaktioner. Miniaturerne i galleriet er fortsat forstørret for læsbarhed.

Nye filer i `src` er `walk.js`, `beach.js`, `grove.js` og `evening.js`. De tidligere historier og pauser har også fået nye placeringer. Der er valgt animerede gåture ved automatisk afspilning med længere afstand mellem figurerne og deres næste startpunkt. Manuelle valg skifter direkte. Der er 796 s historie i alt, heraf 436 s nye historier. En tur i rækkefølge ved 30 % har 34 forbindende ture på cirka 133 s i alt. I Øliv er der desuden seks små pauser.

Den særskilte dommeragent har bedømt alle 20 nye historier ud fra prøver under produktionen. I `test/jury/dommer.md` er 13 godkendt efter rettelse og syv godkendt direkte. `book.cjs` bruger de bedømte billedark og notaterne til at bygge Dommerbogen. Visuelt eftersyn er baseret på stikprøver ved 30 % og for otte historier også ved 100 %. Ved maksimal forstørrelse står skildpaddeungerne i nr. 19 tæt. Ved standardstørrelsen er de adskilt.

Byg med `node build.cjs`. Film, lydmix, postkort, panorama og arkiv benytter `movie03.cjs`, `mix03.cjs`, `test/post03.cjs`, `test/pano03.cjs` og `pak.cjs`. Browserprøverne i `test` hedder `viewer03`, `invariants03`, `scale03`, `run03`, `book03` og `media03` med endelsen .cjs. De bestod sammen med `fish03.cjs`, `release03.cjs` og Windows-prøverne i skjulte vinduer. Begge skærmformater gennemløb alle 35 historier og skiftet til Øliv med fremskyndet ur. ZIP-filen er pakket ud, kontrolleret og bygget igen med byteidentisk HTML. Fysisk aktivering af pauseskærmen er ikke testet. Windows-indstillingerne er uændrede.


## Demo 0.4 · tre dommere

Den nye leverance ligger i `../outputs/Raeveoen-04`. 0.3 ligger uændret i den tidligere mappe. `archive-03/src` er kilden, som dommerne vurderede. Tre agenter med separate samtaler gennemgik hver 35 scener ved 30 %. De fik 12 tidsprøver og et panorama per historie fra `test/panel.cjs`. De kunne hente yderligere tidsprøver til deres egne mapper. Publikum fik billederne før titlerne. Animatorens undersøgelse inkluderede koden og spor fra 23.880 tidspunkter ved 30 Hz. Det var en visuel stikprøve og en bevægelsesanalyse. Der er ikke foretaget tre ubrudte visninger i realtid.

Dommernes enkelte vurderinger blev gemt i `test/art/judge.json`, `test/motion/judge.json` og `test/audience/judge.json`. Først da alle tre var færdige, fik hver agent adgang til de andres vurderinger og en ny opgave som implementør. `node test/combined.cjs 1 35 all` viser sammenstillingen. Mindst én dommer fandt en vigtig rettelse i 13 scener. Hele panelet ville bevare nr. 5, 16 og 25. De øvrige 32 historier blev tilpasset. Dommerbogen viser de oprindelige vurderinger af 0.3 og de konkrete valg i 0.4, uden at kalde ændringerne en ny samlet godkendelse. Kapitel 1 er igen første historie, og G viser hele galleriet. 1 og N starter henholdsvis første og sekstende historie. Automatisk lys gør bl.a. aftenhimlen mørk under fyrværkeriet. Historierne er stadig 796 sekunder lange tilsammen, plus cirka 129 sekunders gåture. Varigheden af de seks mellemspil i Øliv er uændret.

Der er justeringer i `src` til historier, kostumer og bevægelser, rekvisitter, lys, lyd og galleri. Byg den nye demo med `node build.cjs`. `node panel-book.cjs` bruger de to kildeversioner, dommene og de fire JSON-filer i `test/final04` til sammenligningen. `render04.cjs` anvender `movie04.cjs` og `mix04.cjs` til et uddrag på 7691 billeder med alle 35 historier. Derudover anvendes `test/post04.cjs`, `test/pano04.cjs` og `pak.cjs`. Til sidstnævnte skal den nye HTML ligge både i leverancemappen og i `windows/dist`.

Kontrollerne af alle galleriknapper, fem klikområder, 20–100 % zoom, lys, lydknap, foto, skift, to formater og Øliv bestod. Det samme gælder 0.4-gennemløbet med fremskyndet ur, 30 Hz spor, de seks leverancefiler, de 105 dommertekster, filmsøgning, skjulte Windows-prøver og byteidentisk genopbygning fra Windows-arkivet. Anvendte prøver omfatter `test/viewer04.cjs`, `test/run04.cjs`, `test/invariants03.cjs`, `test/scale03.cjs`, `test/fish03.cjs`, `test/panel-book.cjs`, `test/traces04.cjs`, `test/media04.cjs` og `test/release04.cjs`. Vælg den rigtige HTML som argument i browserprøverne. 20 % gør de tre skildpaddeunger svære at skelne fra hinanden. Windows-programmet er uændret og usigneret. Det er ikke installeret eller startet på det fysiske skrivebord.


## Visningen af 0.4 · 27. december 2026

De samme tre AI-dommere gennemgik i separate samtaler 35 historier og 33 mellemliggende gåture. De kendte 0.3 og havde selv bidraget til 0.4. De udvekslede ingen nye domme under gennemgangen. Den oprindelige demo i `../outputs/Raeveoen-04` er bevaret. HTML-kildens SHA-256 er 2577db27a721f3db6991272b0ede1b8c22c724910360253747d3eaca4b5dcee7.

`live04/project.cjs` verificerer kilden og udtrækker tegnefunktionerne. `live04/show.cjs` kørte én gang ved 1× fra kl. 04.52.36 til 05.07.59 UTC. Det lydløse forløb med automatisk lys i 16∶9, 1280 × 720 og 30 % figurer tog 922,912 sekunder. Alle 27.686 billeder blev tegnet efter en tidsplan med 30 billeder i sekundet. Enkelte billeder blev tegnet op til 2,23 sekunder sent. De 161 billedark indeholder et oversigtsbillede pr. sekund og et udsnit på 80 × 45 pixels af hver billedramme. Agenterne så arkene i grupper på op til syv sekunder. De så ikke en flydende videostrøm som en menneskelig seer. Den længste forsinkelse fra et ark var klar til læseren hentede det var 37,64 sekunder. `live04/reader.ps1` loggede rækkefølgen. Alle tre bekræftede, at de gennemgik samtlige ark.

`node live04/verify.cjs` kontrollerede 3 × 161 ark i korrekt rækkefølge uden huller eller gentagelser. Resultater og målinger ligger i `live04/check.json`. Billede, bevægelse og publikum gav henholdsvis 10, 9 og 11 favoritter samt 9, 7 og 5 forslag til justeringer. Alle tre anbefalede nr. 16 og 35 som favoritter og foreslog justeringer i nr. 15 og 31. Dommene og de afsluttende indtryk ligger i `live04/notes`.

`node live04/compile.cjs` bygger Dommerpanelet.html med 105 nye vurderinger, de tidligere 0.3-kommentarer og 35 korte noter om ændringerne fra 0.3. Genvejene på forsiden følger de første to favoritter, som hver dommer omtaler i sit helhedsindtryk. `node live04/movie.cjs` kopierer billedsporet fra visningen til Raeveoen-04.mp4 med 35 kapitler og tre valgfri danske undertekstspor. De to filer ligger i `../outputs/Raeveoen-04-Visning`. Filmen blev afkodet fra start til slut, og alle tre tekstspor blev læst tilbage og sammenholdt med samtlige 105 domme. Begge dele bestod.


`node live04/test-player.cjs` bestod for 35 kapitler, 33 gåture, 105 tidspunkter og gamle kommentarer, billedark, fuld skærm, genveje, filtre, offlinebrug og otte vinduesstørrelser. Ved første sammenstilling af HTML og film blev to forskellige nedskaleringsmetoder brugt, hvilket gav store forskelle i detaljerne. `node live04/compare.cjs` bruger nu samme gennemsnit over 4 × 4 pixels begge steder. Alle 35 stikprøver ved bevægelsesdommerens tidsmærker bestod med de oprindelige grænser. Største gennemsnitlige absolutte afvigelse var 1,84 af 255. Hverken tegninger eller afspilning blev tilpasset for at bestå prøven.

## 0.5 · Øen husker · 27. december 2026

Den selvstændige HTML-fil i `../outputs/Raeveoen-05` er genereret af `node build.cjs ../outputs/Raeveoen-05/Raeveoen.html`. Kildekopien fra 0.4 står i `archive-04`. Den tidligere leverance er bevaret. Kilden til 0.5 omfatter nu 23 filer i `src`. Den genererede fil og HTML til Windows har SHA-256 a14506b23aa387099ff702d21bb4a39f514290f2ce511a1ecde2ced970449715.

- `island.js` styrer afspilningstid, tidevand, variation i vejret og lokale opdagelser. Kokosnødden følger kalenderen over tre dage. En særlig begivenhed kommer ved hver femte times aktiv afspilning. Højvandet passerer slottet i en cyklus på 214 sekunder med mindst tolv sekunder efter byggeriet. `keepsakes.js` tegner genstande på stranden. Ved ophold uden lageradgang bevares minderne kun i det åbne vindue.
- `daily.js` tilføjer fire historier fra 36 til 39. `head.js`, `kohaku.js` og `crab.js` føjer små reaktioner og bagfra-positurer til tegningerne. `climate.js`, `sea.js` og `panosea.js` står for vind, vand, vejr, nordlys, stjerneskud og hvaler i begge billedformater. De syv prioriterede rettelser i 4, 6, 15, 17, 19, 24 og 31 samt smårettelser i 2, 3, 13 og 34 er fordelt på `stories.js`, `beach.js`, `grove.js`, `evening.js` og `walk.js`. Den tvetydige mønt i 28 blev bevaret.
- Visningen og den lokale mindebog med tasten H ligger i `view.js` og `view.html`. Browserens første besøg starter med 36. Senere besøg efter en fuldført historie starter med 1. N går til 36, og G viser 39 historier. Windows vælger Øliv og bevarer 30 % figurer.
- Windows-værten i `windows05` bruger fortsat InPrivate. Den gemmer specifikt otte validerede tal om øen i én lokal fil ved fuldvisning. Ingen webbeskeder, værtsobjekter eller eksterne forespørgsler er blevet åbnet. Data læses med tidsmellemrum, så de sidste sekunder inden afbrydelse kan mangle. WebView2 returnerede store millisekundtal i eksponentnotation under prøven. Læseren understøtter derfor den form, kontrollerer heltalsværdier og talgrænser og formaterer tal selv til den næste visning. Prøver af kompileret SCR i en skjult miniature, to samtidige skærmstørrelser, separat testfil, genåbning to gange og sammenlægning af fremskridt bestod. Udgaven er usigneret og hverken installeret eller startet synligt. Den gemmer ikke i browserens ø.
- `test/next05` indeholder visuelle prøver og regressionstest. `clock.cjs` afprøvede 10 timers simuleret vejr, tre dages vækst og 1.800 højvandstidspunkter. `experience.cjs` afprøvede bl.a. genindlæsning og simuleret tid på en ældre ø. `angles.cjs` prøvede 18 tidspunkter i hver af 45 scener i begge formater, alle 39 galleriknapper, fem klikområder og foto. `viewer.cjs`, `loop.cjs`, `scale.cjs` og `fish.cjs` bekræftede afspilning, blandet visning, lydknap, lys, offlinebrug, zoom 20–100 %, skift til fuld skærm, fisk og klik. Alle bestod. De tekniske gennemløb med fremskyndet ur er separate fra dommervisningerne.


### Dommervisning og udgivelse af 0.5

De tre tidligere AI-dommere havde bidraget til 0.5. Den nye langtidsdommer kom til uden forudgående kendskab til arbejdet. De så hver for sig alle 202 billedark i rækkefølge og afleverede 45 kommentarer og ét helhedsindtryk hver. Hvert ark viser op til syv sekunder med ét oversigtsbillede og 30 små udsnit af handlingen pr. sekund. Det er en billedgennemgang under løbende afspilning. Den opleves anderledes end flydende video og inkluderer ingen lyd.

Filmen varer 1.131,067 sekunder med 33.932 billeder i 1280 × 720 ved 30 Hz, 30 % figurer, 39 historier, seks mellemspil og 42 gåture. I kapitel 44 og 45 er tre dage og fem timers samlet afspilning simuleret. Første visning begyndte 05.24.47 UTC. Første besøg på 43 kapitler sluttede til tiden efter 1.093,372 sekunder. Hele forløbet sluttede 26,416 sekunder forsinket. De tre dommere genså derfor kapitel 10–21 og 44–45 i filmens tempo i to hold. Begge afspilninger tog 346,5 sekunder. Ingen ændrede deres domme. Den fjerde fulgte hele den tidskodede film fra 05.44.42 UTC på 1.131,079 sekunder.

`node live05/verify.cjs` bekræftede fire komplette sæt uden huller eller gentagelser og de tre gensyn på hver 62 ark. `live05/check.json` rummer tider, forsinkelser og domme. Seks historier og et mellemspil var enstemmige favoritter. Alle fire foreslog ændringer i nr. 7 og 33. Der er ikke ændret i de bedømte animationer efter visningen.

`node live05/document.cjs`, `node pack05.cjs`, `node live05/movie.cjs` og `node live05/compile.cjs` bygger dommernoter, Windows-pakke, film og det interaktive dommerpanel. Hele filmen blev afkodet og alle fire danske tekstspor læst tilbage og sammenholdt med de 180 originale kommentarer. `node live05/test-player.cjs` bestod for bl.a. offlinebrug, tidsmærker, fuld skærm, minder, filtre og otte vinduesstørrelser. `node live05/compare.cjs` bestod for alle 45 stikprøver fra filmen og dommerpanelet. Den største gennemsnitlige absolutte farveafvigelse var 2,93 af 255. `node test/next05/release.cjs` bekræftede alle seks leverancer, alle 42 arkivfiler med CRC, alle kommentarer samt byteidentisk genopbygning af den bedømte HTML fra arkivets kilde. Den tidligere 0.4-demo er fortsat uændret.


## 0.6 · Strandpost · første udgave · 27. december 2026

Den tidligere kilde ligger i `archive-05`. Alle tidligere udgivelser står urørt. Den første udgave af 0.6 er også gemt særskilt i `night06/pilot`. SHA-256 for det samlede dokument er cd301320b7240eb5f0e22900006da2f2ab8d2bbfc00e7a9d418c08e3b7e810cc. Arbejdet tager afsæt i de fire dommeres kommentarer til 0.5 og den frie opgave om at fortsætte med dommere.

- `src/post.js` tilføjer nr. 40–45. De seks nye historier om eremitkrebsen, brevet og havet varer 151 sekunder. `tidemarks.js` lader tre genstande følge tidevandet og reagere på klik i både panorama og almindeligt format. `stationery.js` tegner syv illustrerede postkort. Efter den første fuldførte historie med brevet kan man se og gemme kort i H. Hvert døgn frigives endnu et kort, også når siden er lukket. `build.cjs` samler 26 kildefiler med de seks baggrunde og to lydfiler fra de tidligere demoer.
- `view.html`, `view.js` og `island.js` udvider den lokale mindebog. Browseren kan læse minder fra 0.5 hvis de er synlige på den nye filsti. Den husker hvor man kom til, beskytter minder mod gamle skrivninger fra andre vinduer og kan gemme og indlæse en valideret lokal kopi. Ved flytning skal man selv vælge filen og bekræfte skiftet i øen. Lukkede faner optjener ingen spilletid. Begivenheder på himlen venter nu på et egnet tidspunkt. Øliv fordeler beslægtede historier, bruger færre mellemspil og fortsætter med alle numre før omblanding.
- Syv gangmønstre i `walk.js` samt nye svar og pauser i `moments.js`. 16 tidligere historier har fået ændringer i `stories.js`, `beach.js`, `grove.js`, `evening.js` og `daily.js`. De 39 tidligere numre og varigheder er bevaret. Særlige rettelser til 7, 17, 31, 33, 34, 37 og 38, de to stille mellemspil, og variation mellem 12, 15 og 24. `keepsakes.js` nedtoner minder, der ville skjule landingerne.
- `windows06` er baseret på `windows05`. En ottefeltsfil fra 0.5 kan læses én gang. Der skrives kun til den nye fil med tolv hele tal. Ved en test på en skaleret skærm blev miniaturen 225 × 126 i stedet for 224 × 126. Værten styrer nu lærredet efter klientens fysiske pixels, også ved 150 % skalering. WebView2 kører stadig i privat tilstand uden bro og uden lyd. Skjulte vinduer, privat genåbning, to samtidige skærme, tilpasning af miniature og det faktiske SCR-program i miniature bestod derefter. Ingen installation eller ændring af skærmlås.
- `night06/check.ps1 -Label pilot` bestod. De ti prøver i `test/next06` omfatter bl.a. simuleret tid, 41.082 forløb i planlægningen af himlen, skala og kontakter i 16∶9 og panorama, 1.836 øjeblikke i scener, alle 45 galleriknapper, de syv kort, kopiering og genåbning, tre klik på strandminder i tre formater, de fem tidligere klik, fuld skærm, lydknap og begge gennemløb med fremskyndet ur. I et 1280 × 360 vindue kunne kontrolbjælken først opsnappe klik i sandet og derefter klik i træet under den korte overgang. Den ligger nu roligt øverst i de lave vinduer. Begge sæt klikprøver består. De separate ruteprøver i `spor` dækker 81.401 gåture og 5.299 korte klip. Ved 20 % i 32∶9 er detaljerne i brevet meget små.
- `live06` tegner på forhånd og giver tidskodede billedserier til to hold af dommere under en faktisk afspilning med ffmpeg -re. Det undgår uens hastighed under tung tegning. Hvert ark har ét overblik pr. sekund og et udsnit af handlingen i hver billedramme. Agenterne kan bruge forskellig tid på at læse serierne. Gennemgangen er adskilt fra de automatiske prøver.


### 0.6 · rettelser under den første visning

Pilotens kilder er låst. Næste udgave bygges foreløbig i `night06/candidate`. Første uafhængige gennemgang af mindebogen afslørede, at en anden åben fane kunne skrive hen over en import fra en ø med samme fødselsdato. Der er nu revisionsmærker, overtagelse af den nye ø og kontrol før næste skrivning. Taster, endepunkter, små skærme, højvande og klik tæt ved knapper og tooltips er rettet i `view.html`, `view.js`, `island.js` og `stationery.js`. `test/next06/transfer.cjs` og `test/next06/tide-ui.cjs` bestod. Dobbeltvisning af mindeslottet er dæmpet i 17 og 18. I samme kandidat faser `liveLight` nu to naboscener sammen uden et spring til solopgang midt i natten. `test/next06/light.cjs --preview` bestod i 702.270 tidspunkter.

Gennemgangen i to hold gav grund til at rette nr. 2, 8, 21, 22, 31, 34, 38 og 43, mange små overgange og de to første mellemspil. Håndens placering, svarets størrelse og lyset i vandet, de to små glimt af Kani i halerne, det blivende kølvand, vægt og bøjede knæ, farvede strandsten med sand og glimt på støvlen og den flyvende pandekage er kontrolleret ved udvalgte tidspunkter med `night06/proof.cjs`. De fire prøver angles, scale, fish og clicks bestod på en særskilt kopi. Versionen med alle ændringer skal stadig gennem den fulde prøverække inden udgivelse.


### 0.6 · første dommerrunde og afslutninger

Den 27. december 2026 kl. 07.04.44–07.26.26 og 07.27.07–07.48.49 UTC fulgte de fire uafhængige AI-dommere filmen i to hold. De to afspilninger tog 1.302,28 og 1.302,29 sekunder ved 1×. Tjekket i `night06/pilot/jury/check.json` bekræfter 39.068 billeder som 233 ark pr. dommer uden huller eller gentagelser. Hver af de fire skrev 51 domme og en opsamling. Medianen fra frigivelse til afhentning var mellem 172 og 187 ms, det længste efterslæb var 41,5 sekunder. Den gemte afspiller i `night06/pilot/Dommerpanelet.html` blev kontrolleret mod filmen ved 51 tidspunkter. Alt indhold i `night06/pilot` tilhører den nu afsluttede første runde.

I alt 37 forslag til ændringer i de 204 bedømmelser. Fem historier var enstemmige favoritter, heriblandt nr. 42 med tegningen, der bliver til en båd. Alle fire foreslog ændringer til nr. 34. En synlig gylden krumme går nu hele vejen fra mågen til Kani, og stakken har fået smør og sirup. Krabben får gradvist kronen på under vandring. `grove.js` og `walk.js` fører bladene videre, lader papirkrabberne folde sig til traner, lader solsikken bukke og vindklokkerne forsvinde én ad gangen. Mønten rammer en rod, vipper og vender hjem i kisten. Prøven i `test/next06/efterklang` dækkede 6.054 billeder, 170 ruter og 74 direkte overgange med alle 17 figurstørrelser og begge formater. I `live06/project.cjs` har vi lagt afstand mellem fire ture langs vandet. Hatten ligger mellem skildpadderne og flaskeposten, og morgengymnastikken giver en kort pause mellem surfturen og redningen. Galleriet i demoen beholder numrene. De to versioner i den nye sammenligning i `live06/compile.cjs`, `report.html` og `pair.js` matches efter ID, mens filmtid og gåture hører til hver sin visning.

### 0.6 · opfølgning på lagring

- En uafhængig afprøvning i `test/next06/native-extra` genskabte to fejl i den første Windows-vært. To besøg på hver knap syv sekunder gav ingen gemt tid. To private visninger delte samtidig det interne lager. `windows06/Raeveoen.cs` og `view.js` giver nu hver skærm sin egen kopi og aflæser de samme tolv tal fra den aktuelle ø. Værten samler tallene uden at tælle dobbelt og gemmer ved nye fund, efter et interval og efter at vinduerne er lukket. Den gemmer højst den sidst aflæste spilletid, så en kort rest kan mangle. Ingen ny adgang til værten eller systemdata.
- De to korte forsøg gav nu 12.468 ms ekstra aktiv tid. Tre skjulte visninger beholdt forskellige private data. En fuldført nr. 41 efter indlæsning fra en lokal 0.5-prøve efterlod en skal ved genåbning. Prøvefilen fra 0.5 forblev uændret. Værten er mærket 0.6.0.0. En beskadiget visning, hvor første billede udebliver, skal også stoppe ved opstartens 20 sekunders grænse. `Smoke.cs` er udvidet. Den isolerede prøve med miniaturrammen stoppede efter 20,35 sekunder ved manglende første billede, mens en gyldig visning fortsatte og stadig kunne lukkes.
- `island.js` håndterer nu, at uret kan være stillet tilbage mellem to besøg. Kun lokalt gemte datoer kan rettes til nu. Filimport afviser fortsat ugyldige datoer. `test/next06/rollback.cjs` kontrollerer datoer i både det gamle og det nye format i en isoleret browser.


### 0.6 · samlet kontrol af den færdige ø

Den seneste HTML i `outputs/Raeveoen-06` er genopbygget fra `src` og er identisk med den separat testede kopi i `night06/candidate`. SHA-256 er 8f7fc13c50de98c10e82504ab17282cd863b3e62088ffc43275d2e473d3c69b8. `night06/check.ps1 -Label release` bestod på denne udgave. Derudover bestod de fire prøver for lysskift, overførsel, tilbageskruet ur og knapper ved højvande. I hvert af to formater blev der kørt gennem både hele galleriet og overgangen til Øliv med fremskyndet ur. De 45 historier varer i alt 1.042 sekunder, heraf står de seks nye for 151 sekunder. Syv prøvetegninger i 5120 × 1440 og en selvstændig animeret forhåndsvisning på 342 billeder og 17,1 sekunder er bygget fra samme kilde.

Windows-værten blev genbygget med kilder og den endelige HTML. 61 kontrolpunkter i `test/next06/windows-final.log` bestod. De fire vejledninger i `windows06` er rettet tilsvarende. Den nye sammenligning i panelet er afprøvet i seks vinduesstørrelser og i 502 fulde tegninger mod de to separate afspillere. Ved softwaretegning regnes små afrundinger i gennemsigtige lag som ens, under 256 forskellige pixels af 921.600 og mindre end 480 trin summeret over samtlige farvekanaler. Største forskel i den sidste forhåndsprøve var 212 pixels. Brugerfladens endelige prøve med alle domme er separat.


### 0.6 · afspilning og sammenligning

Visningen fra de endelige kilder i `live06` er på 39.288 billeder i 1280 × 720 ved 30 billeder i sekundet. Også filmens 234 billedserier er sammenlignet med visningen fra før rettelsen af tilbageskruede ure. Resultaterne var identiske. En sideløbende prøve af piloten i en isoleret Chrome i 1280 × 720 løb i to virkelige timer, 215.957 billeder ved 29,995 i sekundet i snit efter opvarmning og ingen registrerede fejl. Den brugte en ø med fremrykket alder og allerede optjente 14.250 sekunder, så grænsen for det sjældne besøg blev passeret. Dens tal omfatter derfor både simuleret starttilstand og målt afspilning.

`live06/compile.cjs` bruger de målte områder fra hvert sekund som fælles kamerabane i Før og nu. I `report.html` og `pair.js` er der en valgfri lup til at se små forskelle i begge udgaver. En fast forstørrelse på 2× skar kanten af kaptajnens skib i vendingen, så hver historie vælger nu én rolig forstørrelse mellem 1,35× og 2×. Udsnittet kan bevæges med træk eller piletaster, og Følg igen slår automatikken til. Piloten og anden visning tegnes uændret i baggrunden. Det ændrer ingen indstillinger, afspilning eller minder i selve pauseskærmen. `live06/test-lens.cjs --preview` bestod på syv vinduesstørrelser, også med simuleret berøring.


### 0.6 · anden dommerrunde og film

Afspilningerne 08.34.07–08.55.57 og 08.56.42–09.18.32 UTC den 27. december 2026 tog 1.309,628 og 1.309,606 sekunder. `live06/verify.cjs` fandt 39.288 billeder i 234 ark pr. dommer, 51 bedømmelser hver og ingen manglende eller gentagne ark i loggen. De fire dommere så uafhængigt af hinanden et overblik i 240 × 135 for hvert sekund og bevægelsen i udsnit på 80 × 45 for hvert billede. Billedarkene fulgte to afspilninger ved 1×. Der kan være forsinkelse fra frigivelse til en dommers læsning af arket. Medianerne var 171–193 ms, og det længste efterslæb til afhentning var 42,668 sekunder. Dette er ikke en menneskelig betragtning af flydende video. De to sidste mellemspil i begge visninger bruger simuleret alder og spilletid.

`live06/results.cjs` matcher efter historie og titel hen over den ændrede rækkefølge. De to runder gav henholdsvis 57 og 61 favoritter, 110 og 109 »virker« og 37 og 34 »justér«. Færre forslag i 10 kapitler og flere i 14. Alle fire pegede i anden runde på hvalerne ved solnedgang, Stor i slaget, skyggeteateret og stjerneturen som favoritter. Alle fire foreslog ændringer til Et svar fra dybet og Kaptajn Kani, især for at gøre små ting synlige. Oplevelsen er følsom for størrelsen af overblikket, for lyset og for den valgte rækkefølge. Tallene er personlige indtryk og siger ikke, at alle kapitler er forbedret.

`live06/movie.cjs` genbruger de oprindelige videobilleder i den lydløse film, tilføjer 51 kapitler og fire valgfri danske undertekstspor og kontrollerer hvert spor ved genudlæsning. Fuld afkodning af `Visningen.mp4` bestod. Filmen er 457.800.673 byte. De 204 undertekstvurderinger hører til anden runde.


### 0.6 · gensyn og udgivelse

Efter sidste bedømmelse fik alle fire dommere ti klip à 12 sekunder ved 1×. Fem historier med mange forslag, to med uenighed, et stille mellemspil, den bukkende solsikke og skyggeteateret. De præcise udsnit er kapitel 2, 5, 10, 12, 16, 19, 35, 39, 42 og 48 i `live06/detail/show.json`. Både tidsmærker og SHA-256 for hvert af de 3.600 afkodede billeder blev kontrolleret. De to afspilninger tog 120,855 og 120,889 sekunder inklusive skift. Til hver dommer var der 60 billedark med 60 registrerede billedkvitteringer. Hvert sekund havde tre forskellige tidspunkter, et overblik i 960 × 540 og to detaljer i 352 × 198. Se `live06/detail/README.md`. Disse 40 ekstra observationer giver mulighed for at læse, hvad der opdages med mere billedplads, herunder den blomstrende støvle ved trappen og motivet på brevet. De er ikke ombedømmelser.

- `live06/closeups.cjs`, `document.cjs`, `compile.cjs`, `report.html` og `pair.js` samler alle 40 gensyn med tidsmærker i panelet og i Dommernoter.md. Vælg Alle kapitler og Gensyn for at hoppe til sammenligningen. `test-closeups.cjs` bestod for alle 40 og seks vinduesstørrelser. `test-player.cjs` afprøvede alle 204 tidsmærker, 51 kapitler, 49 gåture, fuld skærm i den isolerede browser, filtre, otte størrelser og lokal brug. `test-pair.cjs` sammenlignede alle 204 par af kommentarer og 502 tegninger med begge de oprindelige afspillere. Højst 204 pixels med afrundingsforskelle. `test-lens.cjs` kontrollerede den synkroniserede lup og positionsskift på syv størrelser med mus, tastatur og simuleret berøring. Alle bestod.
- `live06/compare.cjs` sammenholdt 51 tidspunkter i den færdige film med panelet. `pack06.cjs` og `test/next06/release.cjs` kontrollerede alle seks leverancer, alle 45 filer i arkivet, CRC, kildeudpakning, genbygning, ens HTML på tværs af ZIP, browser, dommergrundlag og Windows og originalerne af 0.4 og 0.5. Begge bestod. Windows-filerne er usignerede. Intet installeret, systemets pauseskærm ikke ændret og ingen afprøvning i fysisk fuld skærm.


### 0.6 · uafhængig slutprøve og browsertekster

En uafhængig gennemgang af ZIP-filen med SHA-256 4eb04a7155d30c35cb5dbed8121e1a21dc3864559f9b2d2788c8aa40906b7148 i en mappe med mellemrum og danske tegn bestod. En ren, isoleret Edge-profil åbnede den lokale fil uden net. Med naturlig spilletid begyndte historien om frokosten efter de seks nye historier og gåture på ca. 168,1 sekunder. En PNG på 1600 × 1050, kopi som JSON, genstart med samme profil og kontrolleret import i en anden ren profil gav de tre fund, det første kort og de seks gennemførte historier. Se `test/next06/kunde/PRØVE.md`.

Edge viste ingen tekstspor på HTML-videoelementet med den lokale MP4, selv om filen indeholder fire valgfri danske mov_text-spor. I `live06/captions.js`, `compile.cjs` og `report.html` er nøjagtig de samme 627 tidsstyrede undertekster nu tilgængelige offline i Dommerpanelet. CC vælger en dommer, C slår teksten til og fra, og et klik på underteksten flytter den mellem øverste og nederste del af billedet. Panelet virker med og uden filmen ved siden af. `live06/test-captions.cjs` prøvede i både Edge og Chrome hvert tekstskift på billedet før, første, sidste og billedet efter. Alle 2.508 grænsebilleder hver, hastighedsskift, spoling, fuld skærm i testbrowseren og otte vinduesstørrelser bestod.

Efter denne ændring ramte en genkørsel af sammenligningsprøven en forskel på 300 af 921.600 pixels i pilotens første overgang til Morgengymnastik. Det overskred den hidtidige grænse på 256, men den største forskel på én pixel var kun fire trin summeret over RGB. Se `live06/test/pair-variation-1.log`. Chrome med CPU-forespørgsel på lærredet kunne stadig variere, også med JIT slået fra. Med hele browsersessionen i softwaretilstand var de 502 par af tegninger helt ens i tre prøver med og uden JIT. Derfor kræver standardprøven i `live06/test-pair.cjs` nu nøjagtig identitet ved softwaretegning. Den gamle prøve kan stadig undersøges med `--mixed`. Der er ikke ændret nogen indstillinger i de leverede apps. Filmens 51 stikprøver, gensyn, kapitelprøven, luppen og den samlede udgivelseskontrol med de nye undertekster bestod igen.


### 0.6 · to realistiske afspilninger i Edge

I en selvstændig offlineprøve i `test/next06/filmklub` spillede Visningen.mp4 fra start til slut på 1.309,606 sekunder ved 1×. Edge registrerede syv tabte billeder af 39.288 og ingen beskadigede. Et ophold på 5 ms under opstart, ingen fastlåsning. HTML-videoelementet viste ingen tekstspor. En uafhængig kontrol med FFmpeg udlæste alle fire. De 627 tekster ligger inden for deres egne kapitler uden overlap og har højst to linjer på hver 43 tegn. Ingen lyd i filmen.

`live06/natural.cjs` afspillede derefter den leverede Dommerpanelet.html med teksten fra Langtidsindtryk i en ren lokal Edge-session i 1366 × 768. Ved 1× tog hele afspilningen 1.309,589 sekunder. Alle 51 kapitler, 49 gåture og 168 undertekster fra denne dommer fulgte rækkefølgen. Ved hvert vist billede blev den synlige tekst og dens tidsplacering kontrolleret mod SRT. Der var ingen uoverensstemmelser, tilbagespring eller skjulte intervaller. Af 39.288 tidspunkter var 39.255 synlige i observationerne. 33 blev sprunget over ved normal afspilning, højst seks i træk. Se `live06/test/natural-pass.json`. Dette er en anden prøve end dommernes 1×-visninger, som dækkede hvert af de 39.288 billeder i billedserier.


### 0.6 · to skjulte Windows-visninger i 100 minutter

`test/next06/native-extra/longrun` byggede et afgrænset testprogram af værtskoden og kørte den udgivne HTML med to adskilte WebView2-visninger på 1280 × 720 og 960 × 270. Start 09.25.58 og afslutning 11.06.00 UTC. Log i `run-20261227-092558377/run.log`. Testprogrammet registrerede 8.454 kontrolpunkter over 6.000,053 sekunder. De to visninger gennemførte 176 og 175 historier. Den fælles kopi gemte 176 historier og 6.000,133 sekunder, og alle tolv felter blev bevaret efter lukning og genåbning. Begge visninger havde deres eget besøg på stranden undervejs. Ingen dobbelttælling eller fejl. Prøven var skjult og isoleret fra brugerens filer og systemets indstillinger, uden fysisk flerskærmsafprøvning.


### 0.6 · ultrabred langtidstest og afslutning

Fra 08.01.39 til 11.14.00 UTC kørte `night06/run.cjs` den uændrede færdige HTML i en isoleret Chrome med 2560 × 720, `#saver`, tom profil og naturligt ur. `night06/wide-watch/result.json` registrerede 11.541,015 sekunder, altså 3 t. 12 min. og 21 sek. 346.178 tegnede billeder, 29,9965 i sekundet målt efter første interval. En forsinkelse over 160 ms på 304,4 ms lå i de første 10,47 sekunder. Ingen registrerede sidefejl, stop eller eksterne forespørgsler. Tælleren i bogen nåede 338 afsluttede historier. Hver af de 45 historier og seks mellemspil forekom 7–23 gange i titelloggen, og alle syv slags gåture var med. Der blev registreret 13 hvalbesøg, 10 nordlys og syv stjerneskud. Forsøget nåede ikke alene de fem timers aktive afspilning.

Sidste kontrol af de seks leverancer, deres SHA-256 og den observerede fordeling af titler ligger i `night06/integrity.json`. Både HTML, ZIP, panel og film er de samme filer som ved slutprøverne. Det samlede projekt er lokalt. Ingen af prøverne har ændret Windows' valg af pauseskærm eller installeret programmer.


## Ræveøen 0.7 · Den tredje skygge

Kopien i archive-06 og leverancen i outputs/Raeveoen-06 er bevaret. Åbn ../outputs/Raeveoen-07/Raeveoen.html lokalt. N starter de 15 nye historier fra nr. 46. De varer tilsammen 373 sekunder, plus gåture. Med V kan man se Sumis bog og gemme tegninger. G åbner galleriet og L skifter til Øliv. M slår bølger og små lyde til. Øen henter ingen data udefra.

Sumi er den lille blæksprutte fra svaret på brevet. Det første møde åbner hendes bog. Efter fire forskellige minder og et døgn leger hun mere frit. Efter ni og to døgn er øen hendes hjem. Man kan altid se historierne. Venskabet ændrer optræden og små gensyn, også i ældre historier. En spire fra melonen bliver stående ind i den næste historie. Den er kortvarig og gemmes ikke, når man lukker øen.

Nye tegnefunktioner i src/sumi.js, arrival.js, playmates.js og trio.js er koblet til det eksisterende lærred. visitors.js giver fire mellemspil, nattegæster, reaktioner på vejret og besøg i den øvrige serie. walk.js bruger figurernes målte positioner, også ved nye ruter. Venskabsbogen i album.js, visningen og tastaturgenvejene i view.html og view.js bruger det nye format i island.js. En gammel eksport kan åbnes i bogen. Ved lokal opgradering læses gamle nøgler, hvor de er tilgængelige. 0.7 gemmer i sit eget område.

Fra work bygger node build.cjs ../outputs/Raeveoen-07/Raeveoen.html den selvstændige side. windows07 indeholder WebView2-værten og dens byggevejledning. pack07.cjs pakker kilder, vejledning og program til Windows. Testene ligger i test/next07, herunder browser, vækst med simuleret kalender, eksport, filimport, normal og bred visning, gåture og kontrol af kildepakken. Mapperne live07 og test er udviklingsmateriale.

### Dommernes visning

live07/STATUS.md dokumenterer metoden. De fem dommere ser samme forpremiere i to hold. Filmen i leverancen er forpremieren med fem valgfrie danske undertekstspor. Dommerpanelet viser den rettede ø og kan afspille den oprindelige ved siden af. Panelets kalender, spoling og billeder påvirker ikke brugerens bog. Der er intet krav om at genafspille visningerne for at bygge leverancen.

Med komplette noter i live07/notes bruges node live07/verify.cjs, node live07/movie.cjs og node live07/compile.cjs i den rækkefølge. De skal læse den uændrede forpremiere, så ISLE07_DEV skal være fjernet. Brug derefter node test/next07/panel.cjs og node test/next07/compare.cjs. For postkortet og stikprøver fra den nye ø bruges i stedet ISLE07_DEV med stien til den nye HTML og node live07/post.cjs og node test/next07/preflight.cjs. Til sidst kontrollerer node live07/release.cjs alle seks leverancer, filmens billedspor, billeder, sammenligninger og ZIP-pakke.


### Aflevering 28. december 2026

Begge grupper er færdige med deres visning ved normal hastighed. live07/check.json bekræfter 350 vurderinger fordelt på 70 kapitler og fem dommere. Forpremieren varer 30 minutter og 13 sekunder. Panelet giver adgang til konkrete sammenligninger i 39 historier og alle 10 mellemspil. Flere ønsker gælder også skift mellem historier. Blandt andet vælger Øliv nu sjældnere en historie med en hat efter en anden.

Slutprøverne af de to billedformater, den lokale bog, filoverførsel, de 70 sammenligninger, underteksterne, den skjulte Windows-forhåndsvisning samt genopbygning fra ZIP bestod. De fulde domme gælder forpremieren. Senere rettelser er kontrolleret visuelt og i browserprøver. Tid, forbehold, konkrete valg og prøver er beskrevet i live07/STATUS.md. De seks leverancer til 0.7 er i ../outputs/Raeveoen-07. De seks tidligere leverancer til 0.6 er bevaret og kontrolleret.


## Ræveøen 0.8 · Når havet trækker sig · 28. december 2026

Leverancerne ligger i ../outputs/Raeveoen-08. Åbn Raeveoen.html lokalt. N starter de nye historier, R åbner minderne fra revet, V åbner venskabsbogen og J går til den næste af de fem nye stille stunder. En gemt ø kan flyttes via H og »Tag øen med til en anden browser«. Der er 75 historier, 15 mellemspil og to bøger med 15 minder i hver. Windows og browseren har hver sin lokale ø. Hele Windows-arkivet skal pakkes ud sammen.

Strand og hule er i src/reef.js. Historierne 61–75 er i src/ebb.js, pools.js og diving.js, mellemspillene i interludes.js. Forløbet ved skift mellem historier ligger især i view.js, walk.js og visitors.js. island.js gemmer revet og datoen for det første minde i version 8. De tidligere kilder ligger i archive-07.

Kør node build.cjs ../outputs/Raeveoen-08/Raeveoen.html fra work. Windows-værten har sin egen vejledning i windows08/BUILD.md. Browserprøverne under test/next08 omfatter calendar, fans, rhythm, spacing, play, transfer, souvenirs, panorama og preflight med ISLE08_DEV sat til ../outputs/Raeveoen-08/Raeveoen.html. Brug loop.cjs med stien til samme HTML og argumentet normal eller wide for at gennemløbe alle 75 historier og skifte til Øliv.

Ved kontrol af dommerne skal ISLE08_DEV være fjernet. Lad live08/pilot og program.json ligge uændret. node live08/verify.cjs kontrollerer begge afspilninger og alle 540 domme. movie.cjs laver filmen med seks valgfri undertekstspor, og compile.cjs samler Dommerpanelet.html med både pilot og revideret udgave. Kontrollér med node test/next08/panel.cjs og node test/next08/compare.cjs. Postkortet bruger live08/post.cjs med ISLE08_DEV sat til den reviderede HTML. Brug til sidst node live08/release.cjs uden ISLE08_DEV.

De to visninger ved 1×, de afsluttende browserprøver, skjult Windows-forhåndsvisning, kontrol af ZIP, seks leverancer og kontrol af den gamle 0.7 bestod. 78 kapitler har konkrete sammenligninger efter dommene. Metode, visningstider, rettelser og forbehold findes i live08/STATUS.md. Filernes kontrolsummer er i live08/integrity.json.


## Ræveøen 0.9 · Mens Kohaku sover · 28. december 2026

Åbn ../outputs/Raeveoen-09/Raeveoen.html lokalt. N starter de 15 nye historier fra nr. 76, K åbner Kanis billedbog og T viser de fem nye mellemspil. G går til galleriet og H viser tasterne og muligheden for at flytte en ø. V og R viser de to tidligere bøger. Pauseskærmens 90 historier og 20 mellemspil indeholder også 30 små vaner og gensyn med to gamle lege. Øen husker lokalt. Kopiér den med funktionen under H, hvis du vil flytte den mellem filer, browsere eller Windows-værten. Brug hele den udpakkede mappe til Windows.

Den nye animation ligger især i src/sleep.js, midnight.js, dawn.js og rituals.js. Hjemmet bygges i coconut.js. Gemmeversion 9 er i island.js. Første visning ligger i live09, gensynet i gensyn09 og de tidligere kilder i archive-08.

Byg med node build.cjs ../outputs/Raeveoen-09/Raeveoen.html. Windows-værten er beskrevet i windows09/BUILD.md. Browserprøverne under test/next09 omfatter calendar, rhythm, spacing, play, visits, transfer, souvenirs, panorama og preflight med ISLE09_DEV sat til ../outputs/Raeveoen-09/Raeveoen.html. Brug loop.cjs med stien til samme HTML og argumentet normal eller wide for at gennemløbe alle 90 historier og skifte til Øliv. autoplay.cjs med stien til HTML følger de 15 nye historier på browserens eget ur.

Ved kontrol af visningerne skal ISLE09_DEV være fjernet. Lad begge pilotmapper, begge program.json og visningsloggene ligge uændret. Kør node live09/verify.cjs og node gensyn09/verify.cjs. Hver mappe har sin egen movie.cjs med syv valgfri danske undertekstspor. Brug node live09/compile.cjs til Dommerpanelet.html, læg de to film ved siden af og kontrollér med node test/next09/panel.cjs og node test/next09/compare.cjs. live09/post.cjs bruger ISLE09_DEV sat til den reviderede fil. Kør til sidst node live09/release.cjs uden ISLE09_DEV. Se live09/STATUS.md for metode og prøver.

Gensynet blev afsluttet 29. december 2026. Dommerpanelet i outputs/Raeveoen-09 har begge udgaver og 1.694 vurderinger. Under Før og nu kan du sammenligne 96 ændrede kapitler. Den indbyggede afspiller virker uden de separate film. I den lokale produktionsmappe ligger Visningen.mp4 og Gensynet.mp4 med syv danske undertekstspor hver. Begge film, panelet og de fire øvrige filer bestod slutkontrollen.

</details>
