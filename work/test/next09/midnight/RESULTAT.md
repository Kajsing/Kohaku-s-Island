# Midnat · fem historier til Ræveøen 0.9

| Nr. | Historie | Tid | Vigtige billeder |
|---|---|---|---|
| 81 | [Det store krabberæs](81-livecropsmall.jpg) | 26 s | Kani vender om og trækker legetøjskrabben op. De kommer samlet i mål. |
| 82 | [Diskotek i morild](82-livecropsmall.jpg) | 25 s | En lysende perle bliver til spejlkugle. Sumi og Kani bytter dansetrin og lister til sidst på tå. |
| 83 | [Kanis hemmelige kongerige](83-livecropsmall.jpg) | 26 s | Vinden smækker døren. Sumi finder nøglen i kongens krone. |
| 84 | [Den forbudte gynge](84-livecropsmall.jpg) | 27 s | Sumi skubber Kani højere for hver tur og griber ham, da han slipper. |
| 85 | [Da månen faldt i vandet](85-livecropsmall.jpg) | 28 s | Kani bakser med den tunge måne. Sammen sender de den hjem i en boble. |

Alle fem scener bruger nat og varer tilsammen 132 sekunder. Kohaku sover på samme sted og reagerer kort i søvne.

## Afgrænsning

Kørt fra `work` med Node og lokal Canvas. Testen bruger tegnekode fra `archive-08` med `src/midnight.js`, `napKohaku` fra `src/sleep.js` og `src/coconut.js`. Baggrundsmotiver og nye figurer kan dermed undersøges, mens resten af 0.9 samles. Der er valgt et fuldt udbygget hus til billederne. Strandgæster, rev og overgange er udeladt.

- `node test/next09/midnight/test.cjs checklive` kontrollerer figurerne i almindeligt format.
- `node test/next09/midnight/test.cjs checklivewide` gentager med panoramakoordinater.
- Hver kørsel måler 7.920 tidspunkter og størrelser, 30 pr. sekund ved 30 % og 6 pr. sekund ved 20, 44, 58, 75 og 100 %. Der tjekkes for manglende figurer, ugyldige værdier, centre uden for billedet eller mistænkeligt tæt sammen og fejl i den returnerede transformation. Arme, haler og rekvisitter kræver stadig visuel bedømmelse.
- Eksempel på et [panoramaudsnit](84-livewidecropsmall.jpg) fra 3200 × 900. Brug `node test/next09/midnight/test.cjs livewidecropsmall 84 .3 1317 36 1314 814 9.02 10.96 13.11 14.72 15.18 15.8 17.12 19.35 20.48` til at gendanne det. Tal i billederne angiver sekunder.

## Rettelser inden dommerrunden

I den første test af gyngen kom Kani og Sumi for tæt på ved stor figurstørrelse. Sumi giver nu plads ved at gå i knæ og bevæge sig mod forgrunden. I panorama er gyngens vestlige udsving justeret, så Kani kommer fri af huset ved vendepunktet på anden store tur. Den bevægelige måne er placeret efter de to baggrundsmalerier.

Dette er tekniske stikprøver og visuel kontrol af udvalgte billeder. Dommernes realtidsgennemgang sker separat på den samlede 0.9.
