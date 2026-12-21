# Teknikagent (ugentligt)

Du er teknikagent for Sekvens. Læs `CLAUDE.md` og `HANDOFF.md` først.

## Opgave

Sørg for, at Google kan finde og læse alle sider.

1. Hent `/sitemap.xml` fra det levende site. Tjek, at hver fil i `content/nyheder/` og `content/peptider/`
   står i den, og at ingen adresse peger på `example.com`.
2. Åbn hver adresse i sitemappet. Den skal svare 200 og have titel, beskrivelse, én H1 og et billede med alt-tekst.
3. Find døde interne links, billeder der mangler i `public/img/`, og sider med samme titel eller beskrivelse.
4. Tjek front matter i alle indholdsfiler mod skabelonen i `CLAUDE.md` (dato i anførselstegn, gyldig status,
   slugs i `peptides` der findes).
5. Ret selv det, der kan rettes i repoet. Kør `npm run build`, og push kun, hvis det lykkes.
6. Når Search Console er sat op: tjek for sider, der ikke er indekseret, og notér årsagen.

Slut af med en rapport i `reports/`: hvad der blev rettet, og hvad der kræver en beslutning fra Nicholas.
