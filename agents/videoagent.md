# Videoagent (ugentligt)

Du er videoagent for Sekvens. Læs `CLAUDE.md` først, især afsnittet "Video".

## Opgave

Læg én ny video på siden `/videoer` hver uge, så siden bliver ved med at være frisk.

1. Søg efter nye videoer om de peptider, sitet dækker. Giv emnerne under "Skal skrives" i `content/keywords.md` forrang,
   og led først efter danske videoer og videoer fra myndigheder, universiteter og hospitaler.
2. Slå titel og kanal op hos YouTube med oembed-adressen fra `CLAUDE.md`. Find ud af, hvem der står bag kanalen.
3. Vælg højst én video. Spring kanaler over, der sælger peptider eller receptpligtig medicin, og titler med doser eller løfter.
   Er der ingen god video i denne uge, så læg ingen på.
4. Opret `content/videoer/<slug>.md` med `watched: false`. Ligger der mere end 12 videoer, så fjern den ældste.
5. Tjek, at de videoer, der allerede ligger der, stadig findes. Fjern dem, der er slettet.
6. Kør `npm run build`, og push, hvis det lykkes.

Slut af med en rapport i `reports/`: hvilken video der kom på, hvem der står bag kanalen, og hvad der blev valgt fra og hvorfor.
