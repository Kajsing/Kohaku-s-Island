# Ræveøen 0.8 · Når havet trækker sig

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

## De seksten tal i gemmefilen

I fuld skærm bruger værten `%LOCALAPPDATA%\Raeveoen\oens-minder-08.txt`. Hvis den ikke finder en gyldig 0.8-fil, prøver den i rækkefølge `oens-minder-07.txt` med fjorten felter, `oens-minder-06.txt` med tolv og `oens-minder-05.txt` med otte. De ældre filer forbliver urørte. En ø fra 0.7 beholder venskabet med Sumi og begynder med et tomt album fra revet. Når ingen af filerne kan bruges, starter en ny ø. Forhåndsvisningen har altid sin egen midlertidige ø.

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

`-1` markerer et manglende fund eller tidspunkt. Båden og det første postkort skal enten begge være registreret eller begge mangle. Hvert album har sit eget tidspunkt. Når felt 13 er nul, skal felt 14 være `-1`. Når felt 15 er nul, skal felt 16 være `-1`. Et album med mindst ét minde kræver et gyldigt tidspunkt. Der kan godt være minder fra revet, selv om venskabsalbummet stadig er tomt.

Ved genåbning retter værten en starttid, postdato, mødedato eller dato for første besøg på revet, der ligger mere end 24 timer fremme efter en ændring af systemuret. Den bruger det aktuelle tidspunkt for det berørte felt og bevarer fund og aktiv tid.

Med cirka 700 millisekunders mellemrum henter værten seksten tal fra hvert indlæst vindue via `window.islandSnapshot()`. Den validerer tallene og bruger den længste afspilningstid, de højeste tællere, den tidligste registrering af hvert fund og det seneste sandslot. For hvert album kombinerer den de femten bit med bitvis OR og beholder det tidligste tidspunkt. Viser to skærme henholdsvis nr. 61 og 75 til ende, husker øen begge historier ved næste start. Parallelle visninger tæller kun tiden én gang.

Når kun afspilningstiden ændrer sig, skriver værten normalt med cirka 12 sekunders mellemrum. Nye fund og ændrede tællere udløser en tidligere skrivning. Ved stop gemmer værten de senest kontrollerede værdier uden at vente på et nyt svar fra WebView2. De sidste sekunder kan derfor mangle. Animationen kan fortsætte, selv om filen ikke kan gemmes.

## Hvad tester Smoke.cs?

Testen bruger skjulte vinduer og separate filer. Den kontrollerer argumenter, inputgrænser, lydløs privat visning, et indlejret billede og blokering af andre adresser. Den prøver også at sende ugyldige minder fra en testside til værtens læsefunktion. To testsider skal hver for sig melde klar med den booleske værdi `true`.

Den faktiske HTML-fil indgår i prøven.

- Ved 960 × 540 og 224 × 126 kontrollerer testen `islandReady`, billedstørrelsen og synlige billedpunkter.
- Testen tegner et billede fra hver af historierne 46–75 og hvert af de fem nye mellemspil i WebView2. Den kontrollerer begge albummer, det højeste venskabstrin og antallet af siddepladser lige før og ved grænserne på 24 og 72 timer. Den sammenligner også billedpunkter ved hulen og de to ekstra siddepladser. Den bruger beregnede tidspunkter og lader computerens ur være i fred.
- To samtidige vinduer på 640 × 360 og 310 × 420 får forskellige startværdier. Billede og tid skal ændre sig i begge. Datoer for post, venskab og besøg på revet langt ude i fremtiden skal rettes, mens fund og minder bevares.
- Testen afviser ugyldige poster, prøver indlæsning fra 0.5, 0.6 og 0.7, samler fund fra to visninger, læser 0.8-filen tilbage og åbner øen to gange i nye private vinduer.
- Selve `Raeveoen.scr` starter med `/p` i et skjult værtsvindue. Testen ændrer størrelsen fra 224 × 126 til 352 × 198 og kontrollerer, at processen lukker med værtsvinduet.

Prøven dækker ingen fysisk fuldskærmsvisning. Forskellig skalering på flere fysiske skærme, faktisk billedhastighed på skærmene, stop med mus og tastatur samt informationsboksen kræver en synlig prøve.

## Microsoft-filer

`Microsoft.Web.WebView2.Core.dll` og `WebView2Loader.dll` er uændrede Microsoft-filer fra NuGet-pakken. `WebView2-LICENSE.txt` og `WebView2-NOTICE.txt` ligger sammen med programmet. Microsoft leverer [WebView2 Runtime](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution) separat. Programmet installerer den ikke.

Microsoft beskriver også [lokalt indhold i WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/working-with-local-content) og [sikkerhedsindstillingerne](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/security).
