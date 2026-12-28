# Ekstravisning af udvalgte klip

Kør fra `work`. Skriv listen i `live06/detail/show.json` som UTF-8. Eksemplet viser formatet.

```json
[{"n":5,"start":9,"seconds":10},{"n":5,"start":24,"seconds":4}]
```

`n` er kapitelnummeret. `start` og `seconds` angives i hele sekunder. Kapitlets ur fortsætter gennem en eventuel gåtur. Et klip må gerne ende i gåturen. Det skal slutte før næste kapitel begynder eller præcis ved overgangen. Et ufuldstændigt sekund i slutningen af en gåtur kan ikke vælges. Klip får numre fra 1 i listens rækkefølge.

```powershell
node live06/detail/detail.cjs prep show
node live06/detail/detail.cjs play show first
node live06/detail/detail.cjs play show second
```

Send kun `guide.txt` til hver dommer efter forberedelsen. Læs guiden med UTF-8. Hver afspilning venter op til ti minutter på at begge roller starter første klip. Første hold er art og motion. Andet hold er audience og long. Holdene kører uafhængigt. En påbegyndt visning overskrives aldrig. En ekstra kørsel kræver et nyt navn i filnavn, kommandoer og guidens `dRun`.

Når dommerne har gemt alle svar, kan holdene kontrolleres enkeltvis.

```powershell
node live06/detail/detail.cjs check show first
node live06/detail/detail.cjs check show second
```

## Metode og log

- `show/program.json` indeholder kapitler, kildebilleder, beskæringer og kontrolsummer. De valgte klip afkodes direkte fra `visning.mp4` ved 30 billeder i sekundet. Hver afspilning bruger FFmpeg med `-re` og sammenligner alle billeders tidskoder og SHA-256 med forberedelsen. Frigivelsen afventer både det sidste billede i arket og det tilsvarende antal sekunder på et monotont ur. Der er en kort opstartstid pr. klip.
- Et ark viser to sekunder i 1360 × 1144 px. Et sidste enkelt sekund vises i 1360 × 572 px. Pr. sekund bruges billede 5 i 960 × 540 og to udsnit i 352 × 198 fra billede 15 og 25, talt fra nul. Udsnittene bevarer kildens pixelskala og arkene gemmes som JPEG. Når figurer er spredt, bruges bevægelse og detaljer inden for feltet fra `boxes.json` til at vælge udsnit. Et udsnit kan udelade dele af figurerne.
- `show/first/` og `show/second/` får hver egne billedark, `start.json`, `events.jsonl` og `end.json`. `delta` angiver den samlede forsinkelse i millisekunder. `localMs` og `targetMs` følger uret for det enkelte klip.
- Hver rolle har sin egen mappe, fx `show/first/art/`. Her ligger `ready.json`, læserens `stream.jsonl` og svar som `01.json` med `k`, `n`, `at`, `opinion` og `utc`. Guidens funktion gemmer også `viewed.jsonl` med tidspunkter efter hvert billedkald, når svaret afleveres. Direkte brug af kommandolinjen uden kvitteringer giver nul billedkvitteringer i kontrollen. Loggen dokumenterer afkodning, frigivelse og modtagelse af ark. Den kan ikke måle opmærksomhed eller dokumentere kontinuerlig visning af alle 30 billeder i sekundet hos dommerne.

## Isolerede teknikprøver

`recheck` og `demo` indeholder kun tekniske prøver med automatiske testbeskeder. Ingen af dem indgår i bedømmelsen. Fire sekunder fra kapitel 5 over skiftet til gåtur gav 120 kontrollerede billeder pr. hold og to ark i hver visning. Begge kontroller bestod ved henholdsvis 4,096 og 4,089 sekunder. Guidens billedkald blev testet i én læser. De øvrige brugte kommandolinjen. En separat prøve med seks klip, herunder filmens sidste sekund, gav 270 kontrollerede billeder og syv ark. Et tidsmærke præcis ved klippets slutning blev korrekt afvist.
