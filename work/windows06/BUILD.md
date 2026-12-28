# Ræveøen 0.6 til Windows

`Raeveoen.cs` er et lille x64-program i C# og WinForms. Det viser den lokale `Raeveoen.html` med Microsoft Edge WebView2 Runtime. Programmet er usigneret. Det kører med brugerens egne rettigheder og ændrer ingen indstillinger for pauseskærm eller skærmlås.

## Byg og kør testen

Brug Windows x64 med .NET Framework 4.8, PowerShell og WebView2 Runtime. Pak ZIP-filen ud og åbn PowerShell i `kilde`, hvor denne vejledning ligger. Kommandoen bruger HTML-filen fra mappen ovenover.

~~~powershell
.\build.ps1 -Html ..\Raeveoen.html -Test
~~~

Hvis du selv har bygget animationen efter [vejledningen til øen](oe/README.md), kan du i stedet bruge `-Html .\oe\Raeveoen.html`.

Ved første kørsel henter scriptet [Microsoft.Web.WebView2 1.0.4402.50 fra NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.4402.50) til `cache`. Det kontrollerer pakkens SHA-256 før udpakning. Når pakken ligger i `cache`, kan du bygge igen uden netadgang. Den færdige demo kræver ingen adgang til NuGet.

Scriptet bruger Windows' .NET Framework-compiler og lægger `Raeveoen.scr`, begge DLL-filer, Microsofts licenstekster og en kopi af HTML-filen i `dist`. Med `-WithSource` følger også `Windows.txt` og Windows-kildekoden med test, ikon, manifest, byggescript og denne fil. Ikonet viser Kohaku i syv størrelser. Med `-Test` får du desuden et separat testprogram, testprofiler og PNG-billeder i `test`.

## Startmåder

| Argument | Hvad sker der? |
|---|---|
| Ingen argumenter eller `/s` | Hver skærm starter en lydløs visning af Øliv med en tilfældig historie og lysfase. |
| `/p HWND` | Forhåndsvisningen følger størrelsen på det angivne Windows-vindue og lukker sammen med det. |
| `/c` | Programmet viser en kort dansk vejledning. |

I fuld skærm slutter visningen ved tastetryk, museklik, rulning, berøring eller tab af fokus i hovedvinduet. En bevægelse på mere end seks pixel vandret eller lodret fra musens startpunkt lukker også visningen. Værten bruger sin egen beskedkø og aflæser markørens position. HTML-koden styrer billedfrekvensen.

## Sådan indlæser værten øen

Værten læser `Raeveoen.html` fra programmets mappe. Den besvarer selv forespørgslen på `https://raeveoen.invalid/Raeveoen.html#saver` med filens indhold fra hukommelsen. Der starter ingen lokal server, og værten deler ingen mapper. WebView2 blokerer andre navigationer, eksterne ressourcer, nye vinduer og downloads. Værtsobjekter, webbeskeder og udviklerværktøjer er slået fra.

Hver skærm har sit eget InPrivate-vindue i samme WebView2-miljø. Ved opstart får hvert vindue en kopi af øens gemte tilstand via `window.islandSeed`. Siden læser og fjerner startværdien. Derefter opdaterer hvert vindue sin egen kopi i hukommelsen. Windows-udgaven bruger ikke `localStorage`. Den almindelige browser gemmer sin ø for sig.

Når et vindue har tegnet det første billede, sætter siden `window.islandReady` til `true`. Hvis et eller flere vinduer stadig mangler at melde klar efter 20 sekunder, lukker værten visningen med fejlkode 5.

## De tolv tal i gemmefilen

I fuld skærm bruger værten `%LOCALAPPDATA%\Raeveoen\oens-minder-06.txt`. Hvis den ikke kan læse en gyldig 0.6-fil, prøver den `oens-minder-05.txt` i samme mappe. Den gamle fil har otte felter og forbliver urørt. Mangler begge filer, starter en ny ø. Forhåndsvisningen bruger kun en midlertidig ø.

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

`-1` markerer et manglende fund eller tidspunkt. Båden og det første postkort skal enten begge være registreret eller begge mangle. Ved genåbning retter værten en starttid eller postdato, der ligger mere end 24 timer fremme efter en ændring af systemuret. Den bruger da det aktuelle tidspunkt for det berørte felt og bevarer fund og aktiv tid.

Med cirka 700 millisekunders mellemrum henter værten de tolv tal fra den aktuelle tilstand i hvert indlæst vindue via `window.islandSnapshot()`. Den validerer tallene og samler resultaterne. Den bruger den længste afspilningstid, de højeste tællere, den tidligste registrering af hvert fund og det seneste sandslot. På den måde tæller parallelle visninger kun tiden én gang.

Når kun afspilningstiden ændrer sig, skriver værten normalt med cirka 12 sekunders mellemrum. Nye fund og ændrede tællere udløser en tidligere skrivning. Ved stop gemmer værten de senest kontrollerede værdier uden at vente på et nyt svar fra WebView2. De sidste sekunder kan derfor mangle. Animationen kan fortsætte, selv om filen ikke kan gemmes.

## Hvad tester Smoke.cs?

Testen kører i skjulte vinduer og bruger en separat gemmefil. Den kontrollerer argumenter, inputgrænser, lydløs privat visning, et indlejret billede og blokering af andre adresser. To testsider skal hver for sig melde klar med den booleske værdi `true`. En indlæst side med teksten `"true"` tæller først som klar, når den sætter den korrekte værdi.

Testen starter også selve `Raeveoen.scr` med `/p`, ændrer størrelsen fra 224 × 126 til 352 × 198 og kontrollerer, at processen lukker med sit værtsvindue.

Når `dist\Raeveoen.html` findes, afprøver testen også selve øen.

- Ved 960 × 540 og 224 × 126 kontrollerer den `islandReady`, billedstørrelsen og synlige billedpunkter.
- To samtidige vinduer på 640 × 360 og 310 × 420 får forskellige startværdier. Testen kontrollerer, at både tid og billede ændrer sig i hvert vindue, og at kun det ene har en båd. En postdato langt ude i fremtiden skal blive rettet, uden at båden forsvinder.
- Testen afviser ugyldige poster, indlæser en post fra 0.5, kombinerer fund fra to visninger, læser testfilen tilbage og åbner øen to gange i nye private vinduer.

Testen omfatter ingen fysisk fuldskærmsvisning. Forskellig skalering på flere fysiske skærme, faktisk billedhastighed på skærmene, stop med mus og tastatur samt informationsboksen kræver en synlig prøve.

## Microsoft-filer

`Microsoft.Web.WebView2.Core.dll` og `WebView2Loader.dll` er uændrede Microsoft-filer fra NuGet-pakken. `WebView2-LICENSE.txt` og `WebView2-NOTICE.txt` ligger sammen med programmet. Microsoft leverer [WebView2 Runtime](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution) separat. Demoen installerer den ikke.

Microsoft beskriver også [lokalt indhold i WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/working-with-local-content) og [sikkerhedsindstillingerne](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/security).
