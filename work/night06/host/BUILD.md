# Ræveøen til Windows

Windows-delen er et lille x64-program i C# og WinForms. Det bruger den installerede Microsoft Edge WebView2 Runtime til at afspille den lokale, selvstændige HTML-fil. Der kræves ingen administratorrettigheder eller ændringer i Windows' pauseskærmsindstillinger.

## Byg og afprøv

Brug PowerShell på Windows x64 med .NET Framework 4.8. Åbn en terminal i mappen med denne fil. Kommandoen forudsætter, at den færdige HTML ligger én mappe oppe, som i demoens ZIP-fil.

~~~powershell
.\build.ps1 -Html ..\Raeveoen.html -Test
~~~

Første kørsel henter [Microsoft.Web.WebView2 1.0.4402.50 fra NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.4402.50) til den lokale mappe `cache`. Scriptet kontrollerer pakkens SHA-256 før udpakning. Et efterfølgende build kan bruge den samme cache uden netadgang. Selve demoen skal ikke hente pakken.

Scriptet kalder den medfølgende .NET Framework-kompiler i Windows og lægger programmet, DLL-filerne, Microsofts tekster og en kopi af HTML-filen i `dist`. Tilføj `-WithSource` for også at medtage Windows-vejledningen og kildekoden til værten. Ikonet er en gengivelse af Kohaku fra animationen og ligger klar i syv størrelser i samme ICO-fil.

## Sådan virker programmet

| Start | Virkning |
|---|---|
| Ingen argumenter eller `/s` | En lydløs animation på hver skærm. Hver visning vælger sin egen første historie og lysfase. |
| `/p HWND` | En animeret miniature i det angivne Windows-vindue. Den følger vinduets størrelse og lukker sammen med det. |
| `/c` | Dansk information om demoen. |

Tastetryk, museknapper, rullehjul, berøring og musebevægelse på mere end seks pixel i én retning lukker fuldskærmsvisningen. Windows-værten bruger kun sin egen beskedkø og musens position. HTML-koden styrer billedfrekvensen.

Værten indlæser `Raeveoen.html` fra programmets mappe. Den besvarer selv forespørgslen på den virtuelle adresse `https://raeveoen.invalid/Raeveoen.html#saver` med filens indhold fra hukommelsen. Ingen lokal server startes, og ingen filmappe gøres tilgængelig som websted. Andre navigationer, eksterne ressourcer, nye vinduer, overførsler, værtsobjekter, webbeskeder og udviklerværktøjer er slået fra. Se Microsofts vejledninger om [lokalt indhold](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/working-with-local-content) og [WebView2-indstillinger](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/security).

## Hvad testen dækker

`Smoke.cs` er et særskilt testprogram. Det opretter skjulte testvinduer, bruger profiler under `test` og efterlader PNG-filer dér. Det afprøver argumenter, inputgrænser, lydløs tilstand, blokering af andre adresser og en lille testside med et indlejret billede. Det starter også den kompilerede SCR-fil med `/p` og tester miniaturevisning, tilpasning og nedlukning.

Hvis `dist\Raeveoen.html` er til stede, kontrollerer testen desuden scenens `islandReady`-signal og synlige billedpunkter ved 960 × 540 og 224 × 126. To samtidige visninger på 640 × 360 og 310 × 420 skal begge ændre billedindhold over tid.

Den skjulte test åbner ingen rigtig fuldskærmsvisning. Fysisk flerskærmsvisning med forskellig skærmskalering, stop ved rigtige tastetryk og mus samt informationsboksen kræver synlig afprøvning.

## Microsoft-filer

De to filer `Microsoft.Web.WebView2.Core.dll` og `WebView2Loader.dll` er uændrede Microsoft-filer fra NuGet-pakken. `WebView2-LICENSE.txt` og `WebView2-NOTICE.txt` følger med i samme mappe som programmet. [WebView2 Runtime](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/distribution) leveres separat af Microsoft og installeres ikke af denne demo.

## Øens minder i 0.6

WebView2 kører stadig i privat tilstand. I en fuld visning læser værten løbende en afgrænset liste med tolv tal fra øens eget lager. Rækkefølgen er fødselstid i millisekunder, vejrforskydning, aktiv tid i millisekunder, antal historier, tidspunkter for støvle, krone og seneste sandslot og antal sandslotte. De sidste fire felter er den aktive tid i millisekunder ved første fund af skal, båd og søstjerne samt datoen i millisekunder for første brev. Manglende tidspunkter angives med −1. Værten kontrollerer værdierne, før de gemmes eller gives tilbage til øen. Den højeste af skærmenes afspilningstider gælder. Den private browsers profil gemmes ikke af værten. Hverken miniaturevisning eller testprogrammet bruger den rigtige øs gemmefil.

Filen hedder `%LOCALAPPDATA%\Raeveoen\oens-minder-06.txt`. Hvis denne fil mangler, kan den læse de otte tal fra 0.5. Den tidligere fil forbliver urørt. Hvis værten ikke kan læse eller skrive den, kan animationen stadig afspilles. Den skjulte test prøver en separat lokal testfil, to private genåbninger og sammenlægning af øens tilstand.
