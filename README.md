# Sekvens

Dansk, uafhængigt medie om peptider. Next.js-site med indhold som Markdown i `content/`.

## Kør lokalt

```
npm install
npm run dev
```

## Sæt i luften

1. Læg koden i et GitHub-repo.
2. Importér repoet i Vercel (standardindstillinger).
3. Sæt miljøvariablen `NEXT_PUBLIC_SITE_URL` til domænet, fx `https://ditdomæne.dk`.
4. Tilføj domænet i Vercel, og peg DNS derhen.
5. Tilføj domænet i Google Search Console, og indsend `https://ditdomæne.dk/sitemap.xml`.

Nyhedsbrev: sæt `NEXT_PUBLIC_NEWSLETTER_ACTION` til formularens adresse hos din udbyder. Indtil da viser
siden "Nyhedsbrevet åbner snart".

## Skift navn

Navn, payoff, vision og mission står i `site.config.mjs`.

## Indhold og agenter

- `content/nyheder/` og `content/peptider/` – artikler og profiler
- `CLAUDE.md` – redaktionelle regler, som alle agenter følger
- `agents/` – opgavebeskrivelser til nyhedsagenten og profilagenten
- `tools/render.py` – laver billeder i sitets stil

## Mangler før lancering

- Kontakt-mail på siden "Om os" (`[KONTAKT-MAIL]`)
- Navn på faglig redaktør, hvis der kommer en
- Privatlivs- og cookietekst, når der kommer nyhedsbrev eller statistik på
