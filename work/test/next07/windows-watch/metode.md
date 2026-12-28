## Sådan blev prøven kørt

Den 28. december 2026 kl. 05.12 UTC kopierede jeg kandidaten til dette testområde. Den oprindelige fil og testkopien havde samme SHA-256, gemt i `preview.sha256`. Testprogrammet læste uændrede HTML-bytes fra kopien. Værten, manifestet og den lokale WebView2-pakke fra `work/windows06/cache` er identificeret i `dependencies.sha256`. Den lokale .NET Framework x64-compiler byggede testprogrammet med WebView2 SDK 1.0.4402.50. WebView2 Runtime var 159.0.4402.78.

Hvert format og hver tilstand fik en selvstændig proces, WebView2-browserproces og tom lokal InPrivate-profil. Alle vinduer var underordnede et skjult vindue med lyden slået fra. Testen kontrollerede, at underordningen og den skjulte tilstand holdt. Der blev hverken åbnet en rigtig pauseskærm eller aktiveret inputhåndtering.

- Normalvisning brugte en kopi af værten med `#saver` udeladt i adressen. Den begyndte selv ved nr. 46 og fortsatte i rækkefølge. Prøven aflæste sidens egne periodiske lagringer og hver historiefærdiggørelse i localStorage. Det sidste lagrede ur kan være omkring otte sekunder bag det aktive ur.
- Windows-visning brugte den uændrede kilde `Raeveoen.cs` og `#saver`. Den vælger selv en tilfældig rækkefølge blandt 60 historier og indskyder pauser. Testprogrammet kaldte værtens `Session.Checkpoint` cirka hvert 0,7 sekund, lukkede visningen og åbnede igen fra den lokale testfil. Det kontrollerede alle 14 felter og tillod, at afspilningsuret gik frem under genåbningen.
- Testprogrammet ændrede hverken tid, tilfældighed, rækkefølge eller sidens data. Det sammenlignede små canvasprøver i hukommelsen med cirka 5–6 sekunders mellemrum. `verify.ps1` sammenholder de observerede kapiteltitler med historietælleren, de 15 bit for Sumi-minder og det første mødetidspunkt. Tidspunktet for det sidste nye minde er første måling med alle 15 bit sat.
- Den første kompilering af testprogrammet fejlede med CS1061, fordi testkoden forsøgte at hente browserens proces-id fra WebView2-miljøet. Testkoden blev rettet til at læse id'et fra selve webvisningen. Fejlen opstod inden afspilningen og krævede ingen ændring i projektet.

Prøven måler fremdrift og gemt tilstand. Den dækker ikke billedkvalitet, jævn billedhastighed, fysiske skærme, systemets pauseskærm, brugerinput, lyd eller flere døgns udvikling.
