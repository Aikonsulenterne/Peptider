# Sekvens – regler for alle, der skriver til dette repo

Sekvens er et dansk, uafhængigt medie om peptider. Alt indhold ligger som Markdown i `content/`.
Ny i repoet? Læs `HANDOFF.md` først: status, opsætning og alle agenter står der.
Disse regler gælder for mennesker og agenter. En artikel, der bryder en af dem, må ikke udgives.

## Den røde tråd

Hver artikel har præcis tre H2-afsnit i denne rækkefølge:

1. `## Hvad påstås?`
2. `## Hvad siger forskningen?` (i nyheder må den hedde `## Hvad siger kilden?`)
3. `## Hvad er risikoen?`

Peptidprofiler har fire: `## Hvad oplever folk?` står mellem forskningen og risikoen. Nicholas bad om afsnittet
den 29. december 2026. Der gælder disse regler for det:

- **Kun dokumenterede oplevelser:** hvad deltagere har fortalt i forsøg, spørgeskemaer, caserapporter og studier af
  opslag på nettet. Kilden skal være åbnet. Gengiv aldrig enkelte opslag eller tal fra sælgeres hjemmesider.
- **Skriv, hvad det ikke viser.** En oplevelse er ikke et bevis for virkning. Sig, om der manglede en kontrolgruppe,
  og om indholdet af produktet var kendt.
- **Findes der ingen undersøgelser, så skriv det.** Et tomt felt må ikke fyldes ud med gæt.
- **Ingen "vi har endnu ikke gennemgået" på en udgivet profil.** Gennemgå studierne, før profilen udgives.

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

Billede: se afsnittet "Billeder".

## Peptidprofil: `content/peptider/<slug>.md`

Felter: `name`, `status` (`ikke-godkendt` | `doping` | `receptpligtig` | `godkendt-usa` | `ny`), `area`,
`topic` (`Vægttab` | `Skader` | `Hud` | `Træning` | `Betændelse`; filteret i peptidfinderen),
`alsoTopics` (valgfri liste, hvis stoffet også omtales for noget andet, fx `["Hår"]`),
`evidence` (1 = kun celler og dyr, 2 = små forsøg med mennesker, 3 = store forsøg med mennesker; siger intet om virkning),
`aliases` (andre navne og stavemåder, folk søger på), `teaser`, `short`,
`updated`, `image`, `imageAlt`, `facts` (liste af `label`/`value`), `sources` (liste af `name`/`url`),
og `fresh: true` hvis stoffet skal vises under "Nye peptider". Opdater `updated`, hver gang profilen ændres.

## Billeder

Nicholas fravalgte den 24. december 2026 de renderede kugler. Sitet bruger nu rigtige fotos, og de skal være forskellige.

- Find et foto på Pexels (søg med WebSearch, `allowed_domains: pexels.com`), og hent det med
  `python3 tools/photo.py <pexels-id> public/img/<navn>.jpg`. Id'et er tallet sidst i fotoets adresse.
- **Se på billedet, før du bruger det** (åbn filen). Skriv `imageAlt` ud fra det, du ser.
- Fotoet skal passe til emnet: laboratorium, træning, søvn, hudpleje, apotek og lignende.
- **Aldrig:** kanyler og sprøjter, ansigter, før-og-efter-billeder, kropsidealer, synlige varemærker.
- Brug ikke et foto, der allerede ligger i `public/img/`, til en ny artikel. Kilderne står i `public/img/KILDER.md`.
- `tools/render.py` er kun en nødløsning, hvis Pexels ikke kan nås.

## Før commit

Kør `npm run build`. Fejler det, må der ikke pushes.

## Video: `content/videoer/<slug>.md`

Siden `/videoer` samler videoer, hvor læseren kan blive klogere. Videoagenten lægger én ny på om ugen.

Felter: `title`, `channel`, `url`, `language` (`Dansk` | `Engelsk`), `why` (én sætning om, hvad videoen handler om),
`added` (dato i anførselstegn), `watched` (`true`, når et menneske har set hele videoen) og `peptides` (slugs).

Nicholas besluttede den 24. december 2026, at videoer må lægges på uden at være set igennem. Til gengæld gælder:

- **Tjek kanalen.** Slå titel og kanal op hos YouTube (`https://www.youtube.com/oembed?url=<video>&format=json`).
  Findes videoen ikke, kommer den ikke med.
- **Ingen sælgere.** Ingen kanaler fra klinikker, netapoteker eller butikker, der sælger peptider eller receptpligtig
  medicin, og ingen kanaler med rabatkoder.
- **Ingen dosering eller løfter i titlen.** Lover titlen et resultat, eller handler den om doser, kommer videoen ikke med.
- **Skriv ikke mere, end du ved.** `why` må kun bygge på titlen. Påstå aldrig, at vi har set en video, vi ikke har set.
- **Siden siger det ærligt.** Teksten øverst på `/videoer` fortæller, at videoerne ikke alle er set igennem. Den må ikke fjernes.
- **Kun link.** Videoer indlejres ikke på siden. Vi linker til YouTube.
- **Fjern ved tvivl.** Melder en læser eller Nicholas, at en video giver dosering eller købshjælp, fjernes den samme dag.

## Podcast: `content/podcasts/<slug>.md`

Siden `/podcasts` samler afsnit fra andres podcasts. Nicholas bad om den den 29. december 2026.

Felter: `title`, `channel`, `url`, `language`, `why`, `published` og `added` (datoer i anførselstegn), `heard` (`true`,
når et menneske har hørt hele afsnittet) og `peptides`. Der gælder samme regler som for video: ingen sælgere eller
rabatkoder, ingen doser eller løfter i titlen, `why` bygger kun på titlen, og vi linker kun. Titel, podcast og link
skal være slået op i Spotify. Ved vi ikke, hvem der står bag, kommer afsnittet ikke med. Teksten øverst på siden må ikke fjernes.
