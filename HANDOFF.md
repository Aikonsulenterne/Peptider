# Handoff to Claude Code

Read this first, then `CLAUDE.md` (the editorial rules every agent must follow).

## What this is

Sekvens is an independent Danish media site about peptides. It collects news, studies and regulatory
changes and checks every claim against a named source. It does not sell peptides and never links to sellers.

Owner: Nicholas. He is not a developer. Explain what you did in plain language, and do the work yourself
rather than handing him steps, except where an account, a payment or a login is his.

## Current state

Updated 21 December 2026, evening.

- The site is built and passes `npm run build` (25 static pages).
- It is **not deployed**. The GitHub repo is `Aikonsulenterne/Peptider` (public). There is no Vercel project and no domain yet.
- No agents are scheduled yet. Six agent briefs are ready in `agents/`.
- Seed content: 4 news articles, 11 peptide profiles. All 11 profiles were reviewed against the studies on
  29 December 2026 and got a fourth section, "Hvad oplever folk?" (rules in `CLAUDE.md`).
- **All Danish copy was rewritten on 21 December** to Nicholas's approved tone: every content file and every
  fixed string in the pages. Treat the current wording as approved. Match it; do not "improve" it unasked.
- The language rules behind that tone are in `CLAUDE.md` under "Sprog". All agents must follow them.

## Tested

Done from a clean unzip with `npm ci`:

- Build passes. All 20 URLs in the sitemap return 200; an unknown URL returns a real 404.
- 25 internal links and all images resolve. Every page has one H1, a title, a description and image alt text.
- All 15 content files are in the sitemap; front matter is valid; every `peptides` slug exists.
- `tools/render.py` runs.
- Checked visually at 1280 px and 390 px. Two mobile bugs were fixed (duplicate wordmark on the home page,
  section headings overflowing on profile pages). Mobile rules sit at the bottom of `app/globals.css`.

Not tested, because it does not exist yet: the Vercel deployment, Search Console, and any agent run.

## Stack (decided)

- **Next.js 15, App Router, plain JavaScript and plain CSS.** No TypeScript, no Tailwind, no CMS.
- **Content is Markdown with front matter** in `content/`. Publishing = commit to `main`.
- **Hosting: Vercel**, connected to the GitHub repo. A push to `main` deploys.
- **No database.** Supabase was considered and rejected for now. Do not add one unless Nicholas asks for
  member logins, paid content or a searchable side-effects database.
- Fonts load from Google Fonts with a `<link>` in `app/layout.js` (not `next/font`, so builds work offline).

## Map

| Path | What |
| --- | --- |
| `site.config.mjs` | Name, tagline, vision, mission, status labels. Change the name here only. |
| `app/` | Pages: home, `/nyheder`, `/nyheder/[slug]`, `/peptider`, `/peptider/[slug]`, `/lovlighed`, `/om`, sitemap, robots |
| `lib/content.js` | Reads Markdown, sorts, splits a page into its three question blocks |
| `lib/ui.js` | Header, footer, cards, chips, the three coloured question blocks |
| `content/nyheder/`, `content/peptider/` | Published content |
| `content/kladder/` | Drafts an agent was not sure about. Never rendered. |
| `agents/` | One brief per agent |
| `tools/render.py` | Makes an article image in the site's style: `python3 tools/render.py public/img/<slug>.jpg <seed>` (needs `numpy`, `opencv-python-headless`) |
| `reports/` | Create on first run. One dated Markdown file per agent run. |

## Setup, in order

1. **Repo.** Done: `Aikonsulenterne/Peptider`. Nicholas decided on 21 December that the repo may live under
   the AIK GitHub account, so the earlier rule about keeping it outside AIK no longer applies to the repo.
   Do not use AIK or Mindforward channels or secrets here unless he says so. Publishing = `main`.
2. **Vercel.** Nicholas imports the repo. Done. The live site is `https://www.peptiden.dk`
   (`peptiden.dk` redirects to it). That address is the default in `site.config.mjs`, so `NEXT_PUBLIC_SITE_URL` is optional.
3. **Domain.** Not bought yet. `sekvens.dk`, `sekvens.nu` and `sekvens.io` are taken. Nicholas buys the
   domain at Simply.com, where he manages DNS, then adds it in Vercel.
4. **Search Console.** Add the domain property, verify with a DNS TXT record at Simply.com, submit
   `/sitemap.xml`. For the agents, create a Google Cloud service account, add it as a user on the property,
   and store its JSON key as a secret. The agents must not depend on Nicholas's computer being on.
5. **Schedule the agents** (table below) as cloud tasks that check out the repo.
6. **Newsletter.** The site publishes its news as RSS at `/feed.xml` (put `nyhedsbrev: false` in an article to leave
   it out). Suggested provider, awaiting Nicholas: MailerLite, where an "RSS campaign" checks the feed weekly and only
   sends when there is something new. That needs the paid Comfort plan. Nicholas must create the account. Then: turn on
   double opt-in, match the form field name in `lib/ui.js` to the provider's, set `NEXT_PUBLIC_NEWSLETTER_ACTION`, and
   publish a privacy text naming who is responsible. Until then the sign-up form stays hidden.

## Agents

All agents: read `CLAUDE.md`, work in the repo, run `npm run build` before pushing, never push a failing
build, and write a short report to `reports/<date>-<agent>.md`.

| Agent | Brief | Schedule | Needs |
| --- | --- | --- | --- |
| News | `agents/nyhedsagent.md` | Daily | Web search |
| Profiles | `agents/profilagent.md` | Weekly | Web search |
| Keyword clustering | `agents/keywordagent.md` | Weekly | Semrush, later Search Console |
| Sitemap and technical | `agents/teknikagent.md` | Weekly | Live site |
| Quick wins | `agents/quickwinsagent.md` | Weekly | Search Console (3–4 weeks of data first) |
| GEO | `agents/geoagent.md` | Monthly | Web search, live site |

Start News, Profiles and Keyword clustering as soon as the repo exists. Start Sitemap and GEO when the site
is live. Start Quick wins when Search Console has about a month of data.

Semrush costs API units per row. Cap the clustering run at about 300 units and use database `dk`.

## Navigation and finder (29 December 2026)

- `/hvad-er-peptider` is the entry page for beginners. The home page and footer link to it.
- `lib/Finder.js` is the search and filter used on the home page and `/peptider`. It reads `topic`, `evidence` and `aliases`.
- `lib/Nav.js` is the menu (one button on mobile). The newsletter button appears only when `newsletterAction` is set.
- The contact section on "Om os" appears only when `contactEmail` is set in `site.config.mjs`.

## Rules that are easy to break

- **Health content.** Every claim needs a primary source that the agent actually opened. No dosing, no
  buying help, no promises. Full list in `CLAUDE.md`.
- **Advertising law.** Advertising prescription medicines to the public, or medicines that cannot legally be
  sold in Denmark, is not allowed. So: no paid or commission links on any page about unapproved peptides or
  prescription medicine. Commission links are only for legal products such as skincare, and the page must be
  labelled with the word "Reklame" (not "affiliate").
- **Don't invent status.** Approval status for new drugs changes. Look it up at the regulator before writing it.
- **Wording is approved.** Facts, numbers, sources and caveats never change for the sake of style. Humour is
  welcome in headlines, teasers and buttons, never in the research and risk sections.
- **Don't attribute what a source didn't say.** One rewritten sentence credited a conclusion to a study's
  authors that they had not been seen to make; it was changed to the site's own assessment. Watch for this.
- **Article URLs are stable.** A headline may change, the file name (slug) may not, or links break.
- **Design is approved.** Youthful magazine style: paper background, deep green, lilac, yellow and pink,
  Bricolage Grotesque with Fraunces italics. Nicholas rejected orange, white and black, and a formal look.
  Do not restyle without asking.

## Open decisions (Nicholas)

- Final name and domain. "Sekvens" is a working name; other Danish companies use it.
- Where agent reports go besides `reports/`: Slack, email or nothing.
- Nicholas' full name for `responsible` in `site.config.mjs` (he chose his own name). It turns on `/privatliv` and "Hvem står bag?" on "Om os". The contact email is set: `kontakt@peptiden.dk`.
- A named pharmacist or doctor as professional reviewer.
- A lawyer's sign-off before any commission links go live.

## Not built yet

- Video and interview pages (no content yet), skincare section, cookie and privacy pages,
  site search, the "Wegovy pris" price page, a custom 404 page.

## First session checklist

1. Run `npm ci && npm run build` to confirm the starting point.
2. Ask Nicholas for the repo name and the domain. Push to `main`.
3. After Vercel is connected, confirm `NEXT_PUBLIC_SITE_URL` is set and that `/sitemap.xml` shows the real domain.
4. Schedule News, Profiles and Keyword clustering. Do a supervised first run of each and show Nicholas the result
   before letting them run alone.
5. Set up Search Console and the service account, then schedule Sitemap and GEO.
6. Put a reminder in `reports/` to start Quick wins four weeks after launch.

## Background

Keyword research, the plan and the brand platform are in the Claude Doc "Peptid-sitet: søgeordsanalyse og
plan" (two tabs). The clickable design prototype is the artifact "Sekvens – prototype".
