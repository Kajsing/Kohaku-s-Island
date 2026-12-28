# Ræveøen 0.7 · Teknisk forprøve i WebView2

**PASS** den 28. december 2026 kl. 05.14–05.23 UTC. Fire skjulte, isolerede visninger spillede i godt 8 minutter og 20 sekunder hver.

| Tilstand og format | Varighed | Sidst gemte ur | Afsluttede historier | Nye minder |
|---|---:|---:|---:|---:|
| Normal 16∶9, 1280 × 720 | 500,416 s | 497,269 s | 17 | 15 af 15 |
| Normal 32∶9, 1280 × 360 | 500,633 s | 497,277 s | 17 | 15 af 15 |
| Windows #saver 16∶9, 960 × 540 | 500,695 s | 499,411 s | 14 | 11 af 15 |
| Windows #saver 32∶9, 960 × 270 | 500,540 s | 499,436 s | 14 | 9 af 15 |

Normalvisningerne afsluttede nr. 46–60 efter henholdsvis 432,824 og 433,090 sekunder. Begge gemte alle 15 minder (32767) og fortsatte med nr. 1 og 2. Den uændrede Windows-vært blandede historier og pauser. Begge Windows-visninger bevarede alle 14 felter ved genåbning af hver sin testfil.

Hvert forløb gav 705 aflæsninger og 89 billedprøver med synlig ændring mellem hver prøve. Historietælling, minder og første mødetidspunkt stemte med de observerede kapitler. De fire testprocesser og deres fire WebView2-browserprocesser lukkede med kode 0. Prøven dækker teknisk afspilning i skjulte vinduer. Billedkvalitet, fysisk fuldskærm og systemets pauseskærm er ikke vurderet.

Den uændrede forprøve har SHA-256 `C25832E925E272958EEBCF7A8DD58C6851CF6BD0833E12E6730BDD42A1974336`.

Se [metode og den rettede kompileringsfejl i testkoden](metode.md), [målinger](metrics.json), [alle 62 afslutninger](completions.csv) og [procesafslutninger](exitcodes.txt). Rådata ligger i hver testmappes `run.log`.
