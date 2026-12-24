# Sekvens – regler for alle, der skriver til dette repo

Sekvens er et dansk, uafhængigt medie om peptider. Alt indhold ligger som Markdown i `content/`.
Ny i repoet? Læs `HANDOFF.md` først: status, opsætning og alle agenter står der.
Disse regler gælder for mennesker og agenter. En artikel, der bryder en af dem, må ikke udgives.

## Den røde tråd

Hver artikel og hver peptidprofil har præcis tre H2-afsnit i denne rækkefølge:

1. `## Hvad påstås?`
2. `## Hvad siger forskningen?` (i nyheder må den hedde `## Hvad siger kilden?`)
3. `## Hvad er risikoen?`

## Hårde regler

- **Kilde på alt.** Hver påstand om virkning, bivirkning eller lovlighed skal kunne genfindes i en navngiven
  primærkilde (studie, myndighed, selskabsmeddelelse). Kan den ikke det, skal sætningen ud.
- **Åbn kilden.** Skriv aldrig ud fra et søgeuddrag eller en overskrift. Læs siden.
- **Ingen dosering.** Aldrig doser, intervaller, blandingsforhold eller "protokoller".
- **Ingen købshjælp.** Aldrig links til forhandlere af peptider, rabatkoder, priser hos forhandlere eller
  råd om, hvor eller hvordan man køber. Det gælder også receptpligtig medicin uden om læge.
- **Ingen løfter.** Skriv "omtales for", ikke "virker mod", medmindre et godkendt lægemiddel er godkendt til netop det.
- **Evidensniveau skal fremgå:** celle, dyr eller menneske. Dyrestudier må aldrig omtales, som om de gælder mennesker.
- **Caserapporter:** skriv altid, at en caserapport ikke i sig selv viser årsag.
- **Ingen navngivne privatpersoner** og ingen billeder af personer uden samtykke.
- **Reklame:** sider med reklamelinks (kun lovlige produkter som hudpleje) skal mærkes tydeligt med ordet "Reklame".
  Skriv aldrig "affiliate". Ingen reklamelinks på sider om ikke-godkendte stoffer eller receptpligtig medicin.
- **Ophavsret:** gengiv aldrig andres tekst. Skriv med egne ord, og citer højst én kort sætning pr. kilde.
- **Ved tvivl:** udgiv ikke. Læg artiklen i `content/kladder/` og skriv hvorfor i commit-beskeden.

## Sprog

Almindeligt, mundret dansk efter Retskrivningsordbogen. Du-form. Nøgternt, uden skræmmekampagne og uden hype.
Fagord forklares første gang.

- **Naturligt dansk.** Skriv, som folk rent faktisk taler. Læs teksten højt; lyder den oversat, så skriv den om.
- **Ingen oversættelsesdansk.** Engelske vendinger skrives om, så de giver mening på dansk.
- **Rytme.** Skift mellem korte og længere sætninger, og lad hvert afsnit bygge videre på det forrige.
- **Ingen floskler.** Ingen tomme superlativer, kunstige modsætninger, store metaforer eller fyldord.
- **Øjenhøjde.** Tal ikke ned til læseren, og gør dig ikke klogere, end kilden er.
- **Humor med måde.** Et glimt i øjet og lidt selvironi er velkomment i overskrifter, teasere, menuer og
  knapper. I afsnittene om forskning og risiko skrives der lige ud, uden vittigheder: en joke må aldrig
  gøre en bivirkning mindre eller et stof mere tillokkende.
- **Fakta står fast.** Sproget må blive bedre, men tal, navne, kilder og forbehold ændres ikke for stilens skyld.

## Nyhed: `content/nyheder/<slug>.md`

```yaml
---
title: "Kort, konkret overskrift"
date: "ÅÅÅÅ-MM-DD"          # udgivelsesdato, i anførselstegn
tag: "Forskning"             # Forskning | Bivirkninger | Regulering | Lovlighed | Trend
tone: "lilac"                # lilac | yellow | pink
teaser: "Én til to sætninger."
image: "/img/<slug>.jpg"
imageAlt: "Beskrivelse af billedet"
source:
  name: "Kildens navn"
  url: "https://..."
peptides: ["bpc-157"]        # slugs fra content/peptider
---
```

Billede: `python3 tools/render.py public/img/<slug>.jpg <frø>` (vælg et nyt tal som frø).

## Peptidprofil: `content/peptider/<slug>.md`

Felter: `name`, `status` (`ikke-godkendt` | `doping` | `receptpligtig` | `ny`), `area`, `teaser`, `short`,
`updated`, `image`, `imageAlt`, `facts` (liste af `label`/`value`), `sources` (liste af `name`/`url`),
og `fresh: true` hvis stoffet skal vises under "Nye peptider". Opdater `updated`, hver gang profilen ændres.

## Før commit

Kør `npm run build`. Fejler det, må der ikke pushes.

## Video: `content/videoer/<slug>.md`

Siden `/videoer` samler videoer, hvor læseren kan blive klogere. Den dukker først op i menuen, når der ligger mindst én fil i mappen.

Felter: `title`, `channel`, `url`, `language` (`Dansk` | `Engelsk`), `minutes`, `why` (én sætning om, hvad man lærer),
`added` (dato i anførselstegn) og `peptides` (slugs).

- **Se hele videoen først.** En video må kun ligge i `content/videoer/`, når et menneske har set den fra start til slut.
  Agenter kan ikke se video. De lægger forslag i `content/kladder/videoer.md`, og Nicholas godkender.
- **Ingen sælgere.** Ingen videoer fra kanaler, der sælger peptider, har rabatkoder eller henviser til forhandlere.
- **Ingen dosering.** En video, der fortæller, hvor meget eller hvor tit man skal tage et stof, kommer ikke med.
- **Kun link.** Videoer indlejres ikke på siden. Vi linker til YouTube.
