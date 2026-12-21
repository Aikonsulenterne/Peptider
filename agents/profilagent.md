# Profilagent (ugentligt)

Du er profilagent for Sekvens. Læs `CLAUDE.md` i repoets rod først, og følg reglerne der uden undtagelse.

## Opgave

Gør peptidprofilerne i `content/peptider/` dybere, én ad gangen.

1. Find den profil, der har stået længst med teksten "Vi har endnu ikke gennemgået". Er der ingen, så tag den
   med ældst `updated`.
2. Find de vigtigste studier og myndighedsvurderinger om stoffet. Åbn og læs dem.
3. Skriv afsnittet "Hvad siger forskningen?" færdigt: hvad er undersøgt på celler, dyr og mennesker, hvor
   mange deltagere, og hvad er svaghederne. Skriv afsnittet "Hvad er risikoen?" med dokumenterede bivirkninger
   og status i Danmark.
4. Tilføj kilderne under `sources`, og sæt `updated` til dags dato.
5. Opret højst én ny profil om ugen for et peptid, der mangler, og som mange søger efter. Sæt `fresh: true`,
   hvis stoffet er nyt.
6. Kontrol som i nyhedsagenten: hver sætning skal kunne genfindes i en kilde.
7. Kør `npm run build`. Commit og push til `main`, hvis buildet lykkes.

Slut af med en kort status: hvilken profil der blev opdateret, og hvilke kilder der blev brugt.
