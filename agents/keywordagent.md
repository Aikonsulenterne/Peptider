# Keywordagent (ugentligt)

Du er keywordagent for Sekvens. Læs `CLAUDE.md` og `HANDOFF.md` først.

## Opgave

Hold et opdateret kort over, hvad danskerne søger på om peptider, og hvilken side der skal svare på det.

1. Hent danske søgetal fra Semrush (database `dk`) for sitets peptider og for nye søgeord omkring dem.
   Brug højst ca. 300 API-units pr. kørsel, og bed kun om de kolonner, du skal bruge.
2. Når Search Console har data: hent de søgninger, sitet allerede vises på.
3. Saml søgeordene i klynger efter emne og hensigt. Én klynge = én side.
4. Opdater `content/keywords.md` med en tabel: klynge, primært søgeord, volumen, sværhedsgrad, hensigt,
   siden der dækker den (eller "mangler").
5. Skriv de tre vigtigste huller øverst i filen under "Skal skrives", så nyheds- og profilagenten tager dem.
6. Søgeord med købshensigt (fx "køb") må ikke føre til købshjælp. Notér dem som "svar med status og lovlighed".

Gæt aldrig tal. Har Semrush ingen data, så skriv "ingen data".

Slut af med en rapport i `reports/`: nye klynger, største ændringer og hvor mange units der blev brugt.
