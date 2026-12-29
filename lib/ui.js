import Link from 'next/link';
import { site, statuses } from '../site.config.mjs';
import { allPodcasts, allVideos, formatDate } from './content';
import Nav from './Nav';
import Evidence from './Evidence';

const menu = (hasVideos, hasPodcasts) => [
  { href: '/hvad-er-peptider', label: 'Hvad er peptider?', hot: true },
  { href: '/peptider', label: 'Peptider A–Å' },
  { href: '/nyheder', label: 'Nyheder' },
  { href: '/lovlighed', label: 'Lovlighed' },
  ...(hasVideos ? [{ href: '/videoer', label: 'Videoer' }] : []),
  ...(hasPodcasts ? [{ href: '/podcasts', label: 'Podcasts' }] : []),
  { href: '/om', label: 'Om os' },
  ...(site.newsletterAction ? [{ href: '#nyhedsbrev', label: 'Få nyhedsbrevet' }] : []),
];

export function Header({ ticker = [], home = false }) {
  const items = [...ticker, ...ticker];
  const hasVideos = allVideos().length > 0;
  return (
    <>
      {ticker.length > 0 && (
        <div className="ticker" aria-hidden="true">
          <div>
            {items.map((t, i) => (
              <span key={i}>{t} &nbsp;●</span>
            ))}
          </div>
        </div>
      )}
      <header className="wrap top">
        <Link href="/" className={home ? 'logo home-hide' : 'logo'}>{site.wordmark}</Link>
        <Nav items={menu(hasVideos, allPodcasts().length > 0)} />
      </header>
    </>
  );
}

export function Footer() {
  const open = Boolean(site.newsletterAction);
  return (
    <footer id="nyhedsbrev" className="news">
      <div className="wrap news-in">
        <h2>{open ? 'Én mail om ugen.' : 'Peptider.'} <span className="it" style={{ color: 'var(--yellow)' }}>{open ? 'Nul hype.' : 'Uden hype.'}</span></h2>
        {open ? (
          <form action={site.newsletterAction} method="post">
            <label htmlFor="mail">Din mailadresse</label>
            <div className="f">
              <input id="mail" name="email" type="email" required placeholder="navn@eksempel.dk" />
              <button type="submit">Jeg er med</button>
            </div>
          </form>
        ) : (
          <div className="stack" style={{ flex: '1 1 380px', gap: 16, alignItems: 'flex-start' }}>
            <p style={{ fontSize: 20 }}>Er du i tvivl om, hvor du skal starte? Begynd med det helt grundlæggende.</p>
            <Link href="/hvad-er-peptider" className="btn big light">Hvad er peptider?</Link>
          </div>
        )}
      </div>
      <div className="wrap foot">
        <span className="logo">{site.wordmark}</span>
        <nav aria-label="Bundmenu">
          <Link href="/hvad-er-peptider">Hvad er peptider?</Link>
          <Link href="/peptider">Peptider A–Å</Link>
          <Link href="/nyheder">Nyheder</Link>
          <Link href="/bivirkninger-wegovy-ozempic">Bivirkninger ved Wegovy og Ozempic</Link>
          <Link href="/haartab">Hårtab</Link>
          <Link href="/minoxidil-finasterid">Minoxidil og finasterid</Link>
          <Link href="/lovlighed">Lovlighed</Link>
          {allVideos().length > 0 && <Link href="/videoer">Videoer</Link>}
          {allPodcasts().length > 0 && <Link href="/podcasts">Podcasts</Link>}
          <Link href="/om">Om os</Link>
          {site.responsible && <Link href="/privatliv">Privatliv og cookies</Link>}
        </nav>
        <p style={{ maxWidth: 760 }}>
          {site.name} er et uafhængigt medie. Vi sælger ikke peptider og linker heller ikke til dem, der gør. Det,
          du læser her, kan ikke erstatte lægens råd. Tal altid med din læge, før du begynder på en behandling
          eller ændrer den.
        </p>
      </div>
    </footer>
  );
}

export function Chip({ status }) {
  const s = statuses[status] || statuses.ny;
  return <span className={`chip ${s.tone}`}>{s.label}</span>;
}

export function NewsCard({ n }) {
  return (
    <Link href={`/nyheder/${n.slug}`} className="card">
      <img src={n.image} alt={n.imageAlt || ''} loading="lazy" />
      <span className={`tag ${n.tone || 'yellow'}`}>{n.tag}</span>
      <h3>{n.title}</h3>
      <span className="small muted">Kilde: {n.source?.name}</span>
    </Link>
  );
}

export function VideoRow({ v }) {
  return (
    <a href={v.url} className="prow pop" target="_blank" rel="noopener noreferrer">
      <b style={{ flex: '1 1 340px', fontSize: 24, lineHeight: 1.1 }}>{v.title}</b>
      <span className="t">{v.why} <span className="small">Kanal: {v.channel}.</span></span>
      <span className="chip lilac">{v.language || 'Engelsk'}</span>
    </a>
  );
}

export function PodcastRow({ p }) {
  return (
    <a href={p.url} className="prow pop" target="_blank" rel="noopener noreferrer">
      <b style={{ flex: '1 1 340px', fontSize: 24, lineHeight: 1.1 }}>{p.title}</b>
      <span className="t">{p.why} <span className="small">{p.channel}, {formatDate(p.published)}.</span></span>
      <span className="chip lilac">{p.language || 'Engelsk'}</span>
    </a>
  );
}

// Det, peptidfinderen skal bruge i browseren. Ikke hele teksten.
export function finderItems(peptides) {
  return peptides.map(({ slug, name, teaser, status, topic, alsoTopics, evidence, aliases }) => ({
    slug, name, teaser, topics: [topic, ...(alsoTopics || [])], evidence, aliases: aliases || [], status: statuses[status] || statuses.ny,
  }));
}

export { Evidence };

const tones = ['lilac', 'yellow', 'pink'];

// "Hvad oplever folk?" findes kun på profilerne og vises i sand, så risikoen altid er lyserød.
const isExperience = (s) => s.title.startsWith('Hvad oplever');

export const sectionId = (title) =>
  title.startsWith('Hvad påstås') ? 'paastande'
    : title.startsWith('Hvad siger') ? 'forskning'
      : isExperience({ title }) ? 'oplevelser'
        : title.startsWith('Hvad er risikoen') ? 'risiko' : undefined;

// Spørgsmålene som farvede, nummererede blokke.
export function Sections({ sections }) {
  const main = sections.filter((s) => !isExperience(s));
  return sections.map((s, i) => (
    <section key={i} id={sectionId(s.title)} className={`block ${tones[main.indexOf(s)] || 'sand'}`}>
      <div className="qhead">
        {i < 4 && <span className="num">{i + 1}</span>}
        <h2 dangerouslySetInnerHTML={{ __html: s.title }} />
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: s.body }} />
    </section>
  ));
}
