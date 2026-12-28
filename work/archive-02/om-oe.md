# Ræveøen · Kohaku & Kani

Kohaku er en voksen kitsune med tre haler og en svaghed for store tryllenumre. Hendes nabo Kani er en meget lille krabbe med en meget stor appetit. Når man kigger væk, lever de bare videre.

## Genskab den selvstændige HTML-fil

Åbn en terminal i mappen med denne vejledning. Du skal bruge Node.js, eksempelvis version 22 eller 24. Bygget bruger kun de indbyggede moduler og kræver ingen server.

~~~powershell
node udpak.cjs
node build.cjs
~~~

Første kommando læser billeder og lyd fra pakketeksten i `../../Raeveoen.html` og gemmer dem i `assets`. Filer, der allerede findes i den mappe, bliver bevaret. Du kan også angive stien til originalen som argument. Anden kommando skriver `Raeveoen.html` her i `oe`. Udgaven i hovedmappen bliver liggende. Når du redigerer JavaScript eller billeder, skal du blot køre den anden kommando igen.

Åbn den nye HTML-fil direkte i en browser. Vil du prøve den i Windows-værten, kan du lægge en kopi af den i en separat mappe sammen med SCR-filen og begge DLL-filer fra hovedmappen. Se `../BUILD.md` om C# og WebView2.

## Hvad styrer hvad?

| Fil i `src` | Funktion |
|---|---|
| `head.js`, `kohaku.js` | Kohakus ansigtsudtryk, hår, ører, hænder, bevægelser, tøj og tre haler |
| `crab.js`, `fox.js`, `gull.js` | Kani, ræveformen og mågen med pilotbriller |
| `props.js` | Risboller, tekopper, lanterner og andre rekvisitter |
| `sea.js`, `panosea.js` | Bølger, fisk, lys, vind og vejr i de to formater |
| `stories.js` | De 15 pantomimer med bevægelser og tidspunkter |
| `moments.js` | De seks stille scener, der kun vises i Øliv |
| `secrets.js` | Fem små reaktioner på klik i browseren |
| `end-stories.js` | Offentliggør scenerne og funktionen, der tegner en scene |
| `sound.js` | Afspiller lydeffekter på bestemte tidspunkter i hver historie |
| `view.html`, `view.js` | Knapper, galleri, billedkomposition, lys, ur, rækkefølge og PNG-foto |

Filerne fra `stories.js` til `end-stories.js` deler et funktionsomfang. Byggescriptet samler dem i den tilsigtede rækkefølge og kontrollerer syntaksen for hele programmet. Figurerne bliver tegnet med kurver i Canvas 2D for hvert billede. Billedprompter og baggrundenes indbyrdes sammenhæng er i `Billedprompter.md`. Bølgeskvulp og korte lydeffekter er skabt med Sound og tilpasset scenerne. Afspilleren starter altid uden lyd.

## Figurstørrelse

I demo 0.2 er begge figurer sat til 40 % af deres oprindelige højde. Brug knappen med figuren og dobbeltpilen i browseren, eller tryk på minus og plus. Tasten 0 nulstiller størrelsen. Justeringen gælder for den åbne side, herunder fotos. Gallerioversigten bruger stadig store figurer, så de små miniaturebilleder er nemmere at kende fra hinanden.

Ankeret på stranden er (1040, 805) i scenens 1920 × 1080 koordinatsystem. Kroppe, rekvisitter og skygger følger samme skalering. Fangsten, båden og de flyvende ting bevæger sig mellem punkter, der følger figurerne, og punkter på havet eller i himlen, som bevarer deres placering. Windows-visningen starter altid med standardstørrelsen.

## Afspilning og billedformat

Browseren starter med 15 historier på i alt 360 sekunder. Øliv blander alle historierne i hold af 15 og vælger fortrinsvis månescener ved mørkets frembrud. Der kommer en kort hverdagsscene efter en eller to historier. Lyset gennemløber et døgn på tre minutter.

Billedformater bredere end 2,05 bruger panoramamaleriet og en særskilt placering af figurernes scene. Ved 5120 × 1440 kan browseren tegne direkte i denne størrelse. Windows-værten bruger op til 3840 × 1080 på en skærm i 32∶9 og skalerer billedet op. Ved 16∶9 er grænsen 2560 × 1440. Pauseskærmen har et loft på 30 billeder i sekundet. Den faktiske hastighed afhænger af maskinen.

Tilføj `#saver` til filens adresse for lydløs Øliv uden knapper. Med `#studio` får du en stillestående scene. Kald eksempelvis følgende i browserens udviklerkonsol efter indlæsning for at tegne *Te til to* i solnedgangen.

~~~js
illustrate(6, 14.7, 92.7, 2)
~~~

Argumenterne er scenenummer fra nul, sekunder i scenen, havets ur i sekunder og lysvalg. Lysvalg 0 følger uret, 1 er dag, 2 er solnedgang, og 3 er nat. Listerne `reel` og `moments` giver navn og længde på hver scene. Genindlæs siden efter et skift af URL-fragment.

## Afprøvning

Afspilning, galleri, fuld skærm, de fem klikområder, foto og skift mellem standardformat og panorama er afprøvet i Chrome. Figurernes tegnetilstand er kontrolleret ved 18 tidspunkter i hver historie og hver lille pause i begge formater. Windows-testen foregik i skjulte vinduer. Den omfatter miniaturevisning og to samtidige skærmstørrelser. Opstart på selve skrivebordet, fysisk mus og tastatur samt ydelsen på de fysiske skærme er ikke afprøvet.
