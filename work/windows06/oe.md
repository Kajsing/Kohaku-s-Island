# Ræveøen 0.6 · Kohaku & Kani

Kohaku er en voksen kitsune med tre haler og en svaghed for store tryllenumre. Hendes nabo Kani er en meget lille krabbe med en meget stor appetit. I *Strandpost* får de selskab af en eremitkrebs, en papirbåd og en lysende søstjerne.

## Byg HTML-filen

Åbn en terminal i `kilde\oe`, hvor denne vejledning ligger. Du skal bruge Node.js, eksempelvis version 22 eller 24. Begge scripts bruger kun indbyggede moduler.

~~~powershell
node udpak.cjs
node build.cjs
~~~

1. `udpak.cjs` læser seks PNG-billeder og to MP3-filer fra `../../Raeveoen.html` uden at afvikle koden i filen. Det lægger dem i `assets` og bevarer filer, der allerede ligger der. Du kan også angive stien til en anden original som argument.
2. `build.cjs` samler koden og medierne i `Raeveoen.html` her i `oe`. Originalen i hovedmappen bliver liggende. Når du har ændret koden eller medierne, behøver du kun køre dette script igen.

Åbn den nye fil direkte i en browser. Den kræver ingen server. Hvis du vil prøve den i Windows, kan du lægge en kopi i en særskilt mappe sammen med `Raeveoen.scr` og begge DLL-filer fra hovedmappen. Se [Windows-vejledningen](../BUILD.md) for at bygge og teste værten.

## Find vej i kildekoden

| Fil i `src` | Funktion |
|---|---|
| `head.js`, `kohaku.js` | Kohakus ansigtsudtryk, hår, ører, hænder, bevægelser, tøj og tre haler |
| `crab.js`, `fox.js`, `gull.js` | Kani, ræveformen og mågen med pilotbriller |
| `props.js` | Risboller, tekopper, lanterner og andre rekvisitter |
| `sea.js`, `panosea.js` | Bølger, fisk, lys, vind og vejr i de to billedformater |
| `stories.js` | De 15 oprindelige historier og fælles funktioner til bevægelse og timing |
| `walk.js` | Figurernes placering og gåturene mellem historierne |
| `beach.js`, `grove.js`, `evening.js` | Henholdsvis nr. 16–22, 23–29 og 30–35 |
| `daily.js` | Nr. 36–39 med sandslottet, opdagelsesturen, halebørstningen og aftenen ved havet |
| `post.js`, `tidemarks.js` | Nr. 40–45, de tre fund fra Strandpost og deres reaktioner på klik |
| `stationery.js` | Syv illustrerede postkort med frimærker og hilsner fra Kani |
| `island.js` | Tid, tidevand, sjældne besøg og lokal lagring |
| `keepsakes.js`, `climate.js` | Spor fra historierne, vækst, vejr og dyr i havet og på himlen |
| `moments.js` | De seks mellemspil i Øliv |
| `secrets.js` | Reaktioner på klik i fem områder af billedet |
| `end-stories.js` | Gør listerne `reel` og `moments` samt tegnefunktionen `playAct` tilgængelige |
| `sound.js` | Lydeffekter på bestemte tidspunkter i historierne |
| `view.html`, `view.js` | Afspilning, billedkomposition, lys, galleri, mindebog, filoverførsel og fotos |

`build.cjs` bestemmer rækkefølgen. Filerne fra `stories.js` til `end-stories.js` deler samme funktionsområde, så scriptet kontrollerer syntaksen for hele det samlede program. Canvas 2D tegner figurerne på ny for hvert billede. [Billedprompter.md](Billedprompter.md) beskriver baggrundene. Bølgeskvulp og korte lydeffekter er skabt med Sound og tilpasset scenerne. Afspilleren starter uden lyd.

## Afspilning og tid

Ved første besøg i browseren begynder en ny ø med nr. 40. Ved næste besøg fortsætter den i nummerorden efter den senest afsluttede historie. Med `G` åbner du galleriet. `1` til `9` vælger de første ni historier direkte. `N` går til nr. 40 og slår Øliv fra. Med `L` skifter du mellem nummerorden og Øliv.

| Indhold | Varighed uden gåture |
|---|---|
| Alle 45 historier | 17 min. 22 sek. |
| Heraf de seks historier i Strandpost | 2 min. 31 sek. |
| De seks mellemspil vist én gang hver | 1 min. 31 sek. |

Øliv blander historierne i hold på 45 og foretrækker månescener, når det bliver mørkt. Det første mellemspil kommer efter én historie. Derefter følger et mellemspil for hver to eller tre historier. Ved automatisk afspilning går figurerne over stranden, hvis der er langt nok til næste scenes startpunkt. Der er syv variationer af gåturen. Piletasterne og galleriet springer direkte til den valgte historie.

Med `D` kan du vælge skiftende lys, dag, solnedgang eller nat. I skiftende lys varer et døgn tre minutter. Enkelte historier har deres eget lys, blandt andet solnedgang i *Medvind* og *Herfra kan vi se det hele*. Vælger du nordlys eller stjerneskud i mindebogen, vender lyset tilbage til automatisk skift.

Tidevandet følger en cyklus på 214 sekunders aktiv afspilning. For hver fem timers afspilning får øen et særligt besøg i 30 sekunder. Afspilningen holder pause, når fanen er skjult, eller når galleriet eller mindebogen er åben. Palmens vækst og postkortenes ankomst følger computerens ur. Palmen er udvokset efter tre døgn, selv om øen har været lukket i mellemtiden.

## Figurstørrelse, billedformat og fotos

Kohaku og Kani begynder ved 30 % af deres oprindelige størrelse. Brug `−` og `+` eller skyderen i browseren til at vælge fra 20 til 100 % i trin på fem procentpoint. `0` gendanner de 30 %. Valget gælder for den åbne side og for fotos. Galleriet bruger egne størrelser, så figurerne kan ses på miniaturebillederne. Windows-udgaven bruger altid 30 %.

Figurerne bevæger sig i et koordinatsystem på 1920 × 1080. Rekvisitter, skygger, fisk og de fem klikreaktioner følger figurstørrelsen. Når noget flyver fra en hånd ud over vandet, følger startpunktet hånden, mens målet ligger fast i landskabet.

| Visning | Baggrunde i `assets` | Største tegneflade i browseren | Største tegneflade i pauseskærmen |
|---|---|---|---|
| 16∶9 | 1672 × 941 | 2560 × 1440 | 2560 × 1440 |
| Panorama ved 32∶9 | 2172 × 724 | 5120 × 1440 | 3840 × 1080 |

Når vinduets bredde er mere end 2,05 gange højden, vælger afspilleren panoramabilledet. Den tilpasser billedudsnittet til vinduet op til et bredde-højde-forhold på 3,69. Tabellen viser grænserne ved to bestemte formater. Størrelsen på vinduet og skærmens skalering afgør, hvor mange pixel der faktisk tegnes. Pauseskærmen og browserbilleder over 3100 pixel i bredden sigter efter 30 billeder i sekundet. Maskinen kan begrænse hastigheden.

`P` gemmer den aktuelle tegneflade som PNG uden knapper. Vælg `H`, *Postkort* og *Gem postkort* for at få et kort på 1600 × 1050 pixel med tekst og frimærke. Det første kort kommer, når nr. 42 eller 43 slutter. De næste seks kommer med 24 timers mellemrum.

## Tegn en enkelt scene

Tilføj `#saver` til filens adresse for at afspille Øliv uden lyd og knapper i browseren. Den visning bruger stadig browserens ø. Med `#studio` får du en stillestående scene uden lokal lagring. Genindlæs siden efter et skift af adressefragment.

Når `window.islandReady` har værdien `true` i `#studio`, kan du eksempelvis tegne *Te til to* i solnedgangen fra browserens udviklerkonsol.

~~~js
illustrate(6, 14.7, 92.7, 2)
~~~

Første argument er scenens indeks fra nul, så 6 er historie nr. 7. De næste to værdier er sekunder i scenen og sekunder på havets ur. Fjerde argument vælger lys. 0 følger uret, 1 er dag, 2 er solnedgang, og 3 er nat. De to valgfrie argumenter er variationen (standard 0) og figurstørrelsen som brøk (standard 0,30). `reel` og `moments` giver navn, indeks og varighed for hver scene.

## Gem og flyt øen

Browseren bruger `raeveoen.island.06` i `localStorage`. Hvis den ikke finder en gyldig ø dér, prøver den `raeveoen.island.05` i samme lager. Markeringen for læste postkort ligger separat i `raeveoen.opened.06`. Adgangen til lageret kan afhænge af filens placering og browserprofilen. Hvis lokal lagring er blokeret, kan du stadig hente en kopi, inden du lukker siden.

Tryk `H` og åbn *Tag øen med til en anden browser*. *Gem en kopi* henter en JSON-fil med minderne. *Åbn en kopi* læser og kontrollerer filen. Først når du vælger *Brug den valgte ø*, erstatter kopien din nuværende ø. Andre åbne faner med den gamle ø skal genindlæses, før de kan gemme igen.

Hvis uret er stillet tilbage, kan et gemt starttidspunkt eller en postdato ligge mere end et døgn fremme. Ved genåbning retter øen det berørte tidspunkt til nu og bevarer fund og afspilningstid. Det gælder lokalt gemte minder. Ved import af en JSON-fil afvises datoer mere end et døgn fremme.

Windows-værten gemmer sin egen ø i en lokal fil med tolv tal. Den læser den aktive tilstand fra hvert vindue og samler fundene. Se [BUILD.md](../BUILD.md) for filformat og test.

## Afprøvning og dommerpanel

De automatiske Chrome-prøver omfatter afspilning, alle 45 valg i galleriet, fuld skærm, de fem klikområder, PNG-fotos, alle syv kort og overførsel af øen. Tegnetilstanden er kontrolleret 18 gange i hver af de 51 scener i både 16∶9 og 32∶9. Windows-prøverne kørte i skjulte vinduer. De måler ikke ydelsen på fysiske skærme.

[Dommernoter.md](../../Dommernoter.md) indeholder sidste rundes kommentarer. `Dommerpanelet.html` og `Visningen.mp4` leveres separat fra ZIP-filen. Vælg *Før og nu* i panelet for at sammenligne samme øjeblik i to udgaver af en historie, selv om den har skiftet plads i visningen.

I hver af to runder vurderede fire AI-dommere uafhængigt af hinanden alle 51 kapitler. Det giver 204 kommentarer pr. runde. Filmen blev afspillet ved 1× for to dommere ad gangen. De læste billedserier i rækkefølge med korte forsinkelser. For hvert sekund fik de ét overblik over øen og små udsnit af samtlige billeder.

Den sidste visning varer 21 min. og 49,6 sek. med 49 gåture. Den er i 1280 × 720 ved 30 billeder i sekundet. De sidste to kapitler simulerer et besøg seks dage senere, hvor øen passerer fem timers samlet afspilning. Hverken panelet eller filmen ændrer dine egne minder.
