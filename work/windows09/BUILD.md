# Ræveøen 0.9 · Mens Kohaku sover

`Raeveoen.cs` er et lille x64-program i C# og WinForms. Det viser den lokale `Raeveoen.html` med Microsoft Edge WebView2 Runtime. Programmet er usigneret, kører med brugerens egne rettigheder og ændrer ingen indstillinger for pauseskærm eller skærmlås.

## Byg og kør den skjulte prøve

Du skal bruge Windows x64, .NET Framework 4.8, PowerShell og WebView2 Runtime. Pak ZIP-filen ud og åbn PowerShell i `kilde`, hvor denne vejledning ligger.

~~~powershell
.\build.ps1 -Html ..\Raeveoen.html -Test
~~~

Hvis du selv har bygget animationen efter [vejledningen til øen](oe/README.md), kan du bruge `-Html .\oe\Raeveoen.html`. Stien til HTML-filen regnes fra den mappe, hvor du kører kommandoen.

Første gang henter byggescriptet [Microsoft.Web.WebView2 1.0.4402.50 fra NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.4402.50) til `obj\cache`. Scriptet kontrollerer pakkens SHA-256 før udpakning. Når pakken ligger i mappen, kan du bygge igen offline. Har du allerede en lokal kopi, kan du angive stien direkte.

~~~powershell
.\build.ps1 -Html ..\Raeveoen.html -SdkPackage .\Microsoft.Web.WebView2.1.0.4402.50.nupkg -Test
~~~

Det færdige program har ingen afhængighed af NuGet. Windows' .NET Framework-compiler bygger værten med advarsler som fejl. Filen `Smoke.cs` indgår kun i testprogrammet.

| Mappe | Indhold |
|---|---|
| `obj\dist` | `Raeveoen.scr`, HTML-filen, begge DLL-filer og Microsofts licenstekster |
| `obj\dist\kilde` | Med `-WithSource` følger Windows-kode, test, ikon, manifest, byggescript og denne fil med. Windows.txt lægges ved programmet. |
| `obj\test` | Med `-Test` får du testprogrammet, midlertidige profiler, prøvebilleder, testdata og logfilerne `smoke.log` og `smoke.err` |

## Startmåder

| Argument | Hvad sker der? |
|---|---|
| Ingen argumenter eller `/s` | Hver skærm starter en lydløs visning af Øliv med en tilfældig historie og lysfase. |
| `/p HWND` | Forhåndsvisningen følger størrelsen på det angivne Windows-vindue og lukker sammen med det. |
| `/c` | Programmet viser en kort dansk vejledning. |

I fuld skærm slutter visningen ved tastetryk, museklik, rulning, berøring eller tab af fokus i hovedvinduet. En bevægelse på mere end seks pixel vandret eller lodret fra musens startpunkt lukker også visningen. Værten bruger sin egen beskedkø og aflæser markørens position.

## Sådan indlæser værten øen

Værten læser `Raeveoen.html` fra programmets mappe. Den besvarer selv forespørgslen på `https://raeveoen.invalid/Raeveoen.html#saver` med filens indhold fra hukommelsen. Der starter ingen lokal server, og værten deler ingen mapper. WebView2 blokerer andre navigationer, eksterne ressourcer, nye vinduer og downloads. Værtsobjekter, webbeskeder og udviklerværktøjer er slået fra.

Hver skærm har sit eget InPrivate-vindue i samme WebView2-miljø. Ved opstart får hvert vindue en kopi af øens gemte tilstand via `window.islandSeed`. Siden læser og fjerner startværdien. Derefter opdaterer hvert vindue sin egen kopi i hukommelsen. Windows-udgaven bruger ikke `localStorage`. Browseren gemmer sin ø for sig.

Når et vindue har tegnet det første billede, sætter siden `window.islandReady` til `true`. Hvis et eller flere vinduer stadig mangler at melde klar efter 20 sekunder, lukker værten visningen med fejlkode 5.

## De 21 tal i gemmefilen

I fuld skærm bruger værten `%LOCALAPPDATA%\Raeveoen\oens-minder-09.txt`. Hvis den ikke finder en gyldig 0.9-fil, prøver den i rækkefølge `oens-minder-08.txt` med seksten felter, `oens-minder-07.txt` med fjorten felter, `oens-minder-06.txt` med tolv og `oens-minder-05.txt` med otte. De ældre filer forbliver urørte. En ø fra 0.8 beholder Sumis to album. Kanis bog er tom, og huset kommer til, når en af historierne 76–90 slutter. Når ingen af filerne kan bruges, starter en ny ø. Forhåndsvisningen har altid sin egen midlertidige ø.

| Plads i filen | Betydning | Enhed |
|---|---|---|
| 1 | Øens starttidspunkt | Millisekunder siden 1. januar 1970 UTC |
| 2 | Forskydning af vejrets rytme | 0–28 sekunder |
| 3 | Samlet aktiv afspilning | Millisekunder |
| 4 | Afsluttede historier | Antal |
| 5–7 | Første støvle, første krone og seneste sandslot | Millisekunder af aktiv afspilning |
| 8 | Byggede sandslotte | Antal |
| 9–11 | Første fund af skal, båd og søstjerne | Millisekunder af aktiv afspilning |
| 12 | Første postkort | Millisekunder siden 1. januar 1970 UTC |
| 13 | Sumis minder fra nr. 46–60 | Femten bit i et heltal fra 0 til 32767 |
| 14 | Første afsluttede historie med Sumi | Millisekunder siden 1. januar 1970 UTC |
| 15 | Minder fra revet i nr. 61–75 | Femten bit i et heltal fra 0 til 32767 |
| 16 | Første afsluttede historie fra revet | Millisekunder siden 1. januar 1970 UTC |
| 17 | Kanis minder fra nr. 76–90 | Femten bit i et heltal fra 0 til 32767 |
| 18 | Første afsluttede historie fra nr. 76–90 | Millisekunder siden 1. januar 1970 UTC |
| 19 | De fem små traditioner i rækkefølge fra mellemspil 16 til 20 | Fem bit i et heltal fra 0 til 31 |
| 20 | Første afsluttede stadionbølge | Millisekunder siden 1. januar 1970 UTC |
| 21 | Første afsluttede visning af *De tre aftryk* | Millisekunder siden 1. januar 1970 UTC |

`-1` markerer et manglende fund eller tidspunkt. Båden og det første postkort skal enten begge være registreret eller begge mangle. Hvert album har sit eget tidspunkt. Hvert af felterne 13, 15 og 17 kræver en gyldig dato i det næste felt, når der er mindst ét minde, og `-1` ved et tomt album. I felt 19 afgør bit 0 og 1, om henholdsvis felt 20 og 21 skal rumme en dato. De tre øvrige traditioner bruger ingen særskilt dato. Et mellemspil kan godt være vist, før den første historie slutter.

Ved genåbning retter værten de datoer, der efter en ændring af systemuret ligger mere end 24 timer fremme. Den bruger det aktuelle tidspunkt for det berørte felt og bevarer fund og aktiv tid.

Med cirka 700 millisekunders mellemrum henter værten 21 tal fra hvert indlæst vindue via `window.islandSnapshot()`. Den validerer tallene og bruger den længste afspilningstid, de højeste tællere, den tidligste registrering af hvert fund og det seneste sandslot. Den kombinerer felterne for minder og traditioner med bitvis OR og beholder den tidligste dato for hver begivenhed. Viser to skærme henholdsvis nr. 76 og 90 til ende, husker øen begge historier ved næste start. Parallelle visninger tæller kun tiden én gang.

Når kun afspilningstiden ændrer sig, skriver værten normalt med cirka 12 sekunders mellemrum. Nye fund og ændrede tællere udløser en tidligere skrivning. Ved stop gemmer værten de senest kontrollerede værdier uden at vente på et nyt svar fra WebView2. De sidste sekunder kan derfor mangle. Animationen kan fortsætte, selv om filen ikke kan gemmes.

## Hvad tester Smoke.cs?

Testen bruger skjulte vinduer og separate filer. Den kontrollerer argumenter, inputgrænser, lydløs privat visning, et indlejret billede og blokering af andre adresser. Den prøver også at sende ugyldige minder fra en testside til værtens læsefunktion. To testsider skal hver for sig melde klar med den booleske værdi `true`.

Den faktiske HTML-fil indgår i prøven.

- Ved 960 × 540 og 224 × 126 kontrollerer testen `islandReady`, billedstørrelsen og synlige billedpunkter.
- Testen tegner et billede fra hver af historierne 46–90 og hvert af mellemspillene 11–20 i WebView2. Den kontrollerer alle tre album, det højeste venskabstrin og antallet af siddepladser lige før og ved grænserne på 24 og 72 timer. Den sammenligner også billedpunkter ved hulen og de to ekstra siddepladser. Den bruger beregnede tidspunkter og lader computerens ur være i fred.
- Testen sammenligner billedpunkter ved Kanis hus i de fem trin og med Kani i vinduet. Den tegner hver af de fem traditioner to gange, kontrollerer grænsen på to døgn for de to gensyn og sikrer, at datoerne bevares.
- To samtidige vinduer på 640 × 360 og 310 × 420 får forskellige startværdier. Billede og tid skal ændre sig i begge. Datoer for post, venskab, revet, huset og traditionerne langt ude i fremtiden skal rettes, mens fund og minder bevares.
- Testen afviser ugyldige poster, prøver indlæsning fra 0.5, 0.6, 0.7 og 0.8, samler fund fra to visninger, læser 0.9-filen tilbage og åbner øen to gange i nye private vinduer.
- Selve `Raeveoen.scr` starter med `/p` i et skjult værtsvindue. Testen ændrer størrelsen fra 224 × 126 til 352 × 198 og kontrollerer, at processen lukker med værtsvinduet.

Prøven dækker ingen fysisk fuldskærmsvisning. Forskellig skalering på flere fysiske skærme, faktisk billedhastighed på skærmene, stop med mus og tastatur samt informationsboksen kræver en synlig prøve.

## Microsoft-filer

`Microsoft.Web.WebView2.Core.dll` og `WebView2Loader.dll` er uændrede Microsoft-filer fra NuGet-pakken. `WebView2-LICENSE.txt` og `WebView2-NOTICE.txt` ligger sammen med programmet. Microsoft leverer [WebView2 Runtime](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution) separat. Programmet installerer den ikke.

Microsoft beskriver også [lokalt indhold i WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/working-with-local-content) og [sikkerhedsindstillingerne](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/security).
