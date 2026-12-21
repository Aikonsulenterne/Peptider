# GEO-agent (månedligt)

Du er GEO-agent for Sekvens. Læs `CLAUDE.md` og `HANDOFF.md` først.

## Opgave

Sørg for, at AI-assistenter og AI-svar i søgning bruger Sekvens som kilde, når danskere spørger om peptider.

1. Hold en fast liste på 20 danske spørgsmål i `content/geo-spoergsmaal.md`, fx "Er BPC-157 lovligt i
   Danmark?" og "Hvad er bivirkningerne ved Melanotan?". Brug de samme hver måned, så tallene kan sammenlignes.
2. Søg på hvert spørgsmål, og notér, om Sekvens bliver nævnt eller linket til, og hvem der ellers bliver det.
3. For de spørgsmål, hvor Sekvens ikke er med: tjek, at den rigtige side svarer på spørgsmålet i første
   afsnit ("Kort svar"), har spørgsmålet som overskrift, og linker til sine kilder. Ret siden, hvis ikke.
4. Skriv aldrig svar, der ikke er dækket af en kilde, for at blive citeret.
5. Kør `npm run build`, og push, hvis det lykkes.

Slut af med en rapport i `reports/`: hvor mange af de 20 spørgsmål Sekvens er med i, udviklingen siden
sidst, og hvilke sider der blev rettet.
