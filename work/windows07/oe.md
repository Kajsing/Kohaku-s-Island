# Ræveøen 0.7 · Den tredje skygge

Kohaku er en voksen kitsune med tre haler og en svaghed for store tryllenumre. Hendes nabo Kani er en meget lille krabbe med en meget stor appetit. I *Den tredje skygge* vover den lilla blæksprutte Sumi sig op på stranden. Først hilser hun med bobler. Senere hjælper hun Kani med at bygge et tårn, mens Kohaku prøver at læse i fred.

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
| `sumi.js` | Sumis ansigtsudtryk, krop og otte bevægelige arme |
| `props.js` | Risboller, tekopper, lanterner og andre rekvisitter |
| `sea.js`, `panosea.js` | Bølger, fisk, lys, vind og vejr i de to billedformater |
| `stories.js` | De 15 oprindelige historier og fælles funktioner til bevægelse og timing |
| `walk.js` | Figurernes placering og gåturene mellem historierne |
| `beach.js`, `grove.js`, `evening.js` | Henholdsvis nr. 16–22, 23–29 og 30–35 |
| `daily.js` | Nr. 36–39 med sandslottet, opdagelsesturen, halebørstningen og aftenen ved havet |
| `post.js`, `tidemarks.js` | Nr. 40–45, de tre fund fra Strandpost og deres reaktioner på klik |
| `arrival.js` | Nr. 46–50, hvor Sumi får venner på stranden |
| `playmates.js` | Nr. 51–55 med kokosnødder, målepind, lånte haler, vandkamp og sjippetove |
| `trio.js` | Nr. 56–60 med vind, regn, måne og de tre venners fælles billede |
| `visitors.js` | Sumi på gåture, små besøg, nattegæster og fire nye mellemspil |
| `stationery.js` | Syv illustrerede postkort med frimærker og hilsner fra Kani |
| `album.js` | Sumis bog med femten minder og de små hilsner under billederne |
| `island.js` | Tid, tidevand, sjældne besøg, venskab og lokal lagring |
| `keepsakes.js`, `climate.js` | Spor fra historierne, vækst, vejr og dyr i havet og på himlen |
| `moments.js` | De første seks mellemspil i Øliv |
| `secrets.js` | Reaktioner på klik i fem områder af billedet |
| `end-stories.js` | Gør listerne `reel` og `moments` samt tegnefunktionen `playAct` tilgængelige |
| `sound.js` | Lydeffekter på bestemte tidspunkter i historierne |
| `view.html`, `view.js` | Afspilning, billedkomposition, lys, galleri, mindebog, filoverførsel og fotos |

`build.cjs` bestemmer rækkefølgen. Filerne fra `stories.js` til `end-stories.js` deler samme funktionsområde, så byggescriptet kontrollerer syntaksen for hele det samlede program. Canvas 2D tegner figurerne på ny for hvert billede. [Billedprompter.md](Billedprompter.md) beskriver baggrundene. Bølgeskvulp og korte lydeffekter er skabt med Sound og tilpasset scenerne. Afspilleren starter uden lyd.

## Afspilning og tid

Ved første besøg i browseren begynder en ny ø med nr. 46, *Boblerne svarer*. Ved næste besøg fortsætter den i nummerorden efter den senest afsluttede historie. Med `G` åbner du galleriet og kan vælge *Nye · 46–60* eller *Alle · 60*. `1` til `9` vælger de første ni historier direkte. `N` går til nr. 46 og slår Øliv fra. Med `L` skifter du mellem nummerorden og Øliv.

| Indhold | Varighed uden gåture |
|---|---|
| Alle 60 historier | 23 min. 35 sek. |
| Heraf de femten nye historier | 6 min. 13 sek. |
| De ti mellemspil vist én gang hver | 2 min. 31 sek. |

Øliv blander historierne i hold på 60. Det tager hensyn til lyset og til, hvor godt vennerne kender Sumi. Det første mellemspil kommer efter én historie. Derefter følger et mellemspil for hver to eller tre historier. Ved automatisk afspilning får figurerne tid til at gå hen til næste historie. Sumi kan følge med, dykke eller komme op ved vandkanten. Piletasterne og galleriet springer direkte til den valgte historie.

Med `D` kan du vælge skiftende lys, dag, solnedgang eller nat. I skiftende lys varer et døgn tre minutter. Enkelte historier har deres eget lys. Tidevandet følger en cyklus på 214 sekunders aktiv afspilning. For hver fem timers afspilning får øen et særligt besøg i 30 sekunder. Afspilningen holder pause, når fanen er skjult, eller når galleriet eller mindebogen er åben.

Palmen, postkortene og venskabet følger computerens ur. Palmen er udvokset efter tre døgn, selv om øen har været lukket i mellemtiden.

## Sumis bog

Tryk `V` eller vælg *Venner* i *Øens minder*. Når en af historierne 46–60 slutter, registrerer `IslandLife.complete` dens nummer. `friends` er et heltal mellem 0 og 32767. Bit 0 står for nr. 46, og bit 14 står for nr. 60. `met` gemmer tidspunktet, da den første af de femten historier sluttede, i millisekunder siden 1. januar 1970 UTC. Indtil da er værdien `null`. Hvert nummer tæller kun én gang.

| Venskabstrin | Forskellige minder | Tid siden første minde |
|---|---|---|
| Et vink fra vandet | 0 | – |
| På besøg hos Kani | Mindst 1 | Straks |
| Tre på stranden | Mindst 4 | Mindst 24 timer |
| Her hører jeg til | Mindst 9 | Mindst 48 timer |

Øen vælger det højeste trin, hvor begge krav er opfyldt. Trinnet påvirker blandt andet Sumis små besøg og hilsner på stranden. Lysgoplerne og stjerneræven nederst i bogen skifter lyset til nat. Nordlys og stjerneskud under *Stranden* skifter tilbage til automatisk lys.

Billederne i Sumis bog tegnes fra de samme scener som animationen. `Gem billede` henter det valgte minde som PNG på 1600 × 1060 pixel. De tomme pladser viser vej til de manglende historier.

## Figurstørrelse, billedformat og fotos

Figurerne begynder ved 30 % af deres oprindelige størrelse. Brug `−` og `+` eller skyderen i browseren til at vælge fra 20 til 100 % i trin på fem procentpoint. `0` gendanner de 30 %. Valget gælder for den åbne side og for fotos. Galleriet og Sumis bog bruger egne størrelser. Windows-udgaven bruger altid 30 %.

Figurerne bevæger sig i et koordinatsystem på 1920 × 1080. Rekvisitter og skygger følger figurstørrelsen. Når noget flyver fra en hånd ud over vandet, følger startpunktet hånden, mens målet ligger fast i landskabet.

| Visning | Baggrunde i `assets` | Største tegneflade i browseren | Største tegneflade i pauseskærmen |
|---|---|---|---|
| 16∶9 | 1672 × 941 | 2560 × 1440 | 2560 × 1440 |
| Panorama ved 32∶9 | 2172 × 724 | 5120 × 1440 | 3840 × 1080 |

Når vinduets bredde er mere end 2,05 gange højden, vælger afspilleren panoramabilledet. Den tilpasser billedudsnittet til vinduet op til et bredde-højde-forhold på 3,69. Tabellen viser grænserne ved to bestemte formater. Størrelsen på vinduet og skærmens skalering afgør, hvor mange pixel der faktisk tegnes. Pauseskærmen og browserbilleder over 3100 pixel i bredden sigter efter 30 billeder i sekundet. Maskinen kan begrænse hastigheden.

`P` gemmer den aktuelle tegneflade som PNG uden knapper. Vælg `H`, *Postkort* og *Gem postkort* for at få et kort på 1600 × 1050 pixel med tekst og frimærke. Det første kort kommer, når nr. 42 eller 43 slutter. De næste seks kommer med 24 timers mellemrum.

## Tegn en enkelt scene

Tilføj `#saver` til filens adresse for at afspille Øliv uden lyd og knapper i browseren. Den visning bruger stadig browserens ø. Med `#studio` får du en stillestående scene uden lokal lagring. Genindlæs siden efter et skift af adressefragment.

Når `window.islandReady` har værdien `true` i `#studio`, kan du tegne *Bare én til* med det færdige kokosnøddetårn fra browserens udviklerkonsol.

~~~js
illustrate(50, 11.96, 92.7, 1, 0, 0.6)
~~~

Første argument er scenens indeks fra nul, så 50 er historie nr. 51. De næste to værdier er sekunder i scenen og sekunder på havets ur. Fjerde argument vælger lys. 0 følger uret, 1 er dag, 2 er solnedgang, og 3 er nat. De to sidste argumenter er variationen og figurstørrelsen som brøk. Udelader du dem, bruger programmet 0 og 0,30. `reel` og `moments` giver navn, indeks og varighed for hver scene.

## Gem og flyt øen

Browseren bruger `raeveoen.island.07` i `localStorage`. Hvis den ikke finder en gyldig ø dér, prøver den `raeveoen.island.06` og dernæst `raeveoen.island.05` i samme lager. De ældre poster forbliver urørte. Markeringen for læste postkort ligger separat i `raeveoen.opened.07`. Adgangen til lageret kan afhænge af filens placering og browserprofilen.

Tryk `H` og åbn *Tag øen med til en anden browser*. *Gem en kopi* henter en JSON-fil med minderne. *Åbn en kopi* læser og kontrollerer filen. Først når du vælger *Brug den valgte ø*, erstatter kopien din nuværende ø. Andre åbne faner med den gamle ø skal genindlæses, før de kan gemme igen. Hvis lokal lagring er blokeret, kan du stadig hente en kopi, inden du lukker siden.

Hvis uret er stillet tilbage, kan et gemt starttidspunkt, en postdato eller Sumis første besøg ligge mere end et døgn fremme. Ved genåbning retter øen det berørte tidspunkt til nu og bevarer fund og afspilningstid. Det gælder lokalt gemte minder. Ved import af en JSON-fil afvises datoer mere end et døgn fremme.

Windows-værten gemmer sin egen ø i en lokal fil med fjorten tal. Den læser den aktive tilstand fra hvert vindue og samler fundene. Se [BUILD.md](../BUILD.md) for filformat og test.
