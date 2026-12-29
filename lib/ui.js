import Link from 'next/link';
import { site, statuses } from '../site.config.mjs';
import { allVideos } from './content';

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
        <nav className="nav" aria-label="Hovedmenu">
          <Link href="/nyheder">Nyheder</Link>
          <Link href="/#nye" className="hot">Nye peptider</Link>
          <Link href="/peptider">Peptider A–Å</Link>
          <Link href="/lovlighed">Lovlighed</Link>
          {hasVideos && <Link href="/videoer">Videoer</Link>}
          <Link href="/om">Om os</Link>
        </nav>
        <a href="#nyhedsbrev" className="btn">Få nyhedsbrevet</a>
      </header>
    </>
  );
}

export function Footer() {
  const open = Boolean(site.newsletterAction);
  return (
    <section id="nyhedsbrev" className="news">
      <div className="wrap news-in">
        <h2>Én mail om ugen. <span className="it" style={{ color: 'var(--yellow)' }}>Nul hype.</span></h2>
        {open ? (
          <form action={site.newsletterAction} method="post">
            <label htmlFor="mail">Din mailadresse</label>
            <div className="f">
              <input id="mail" name="email" type="email" required placeholder="navn@eksempel.dk" />
              <button type="submit">Jeg er med</button>
            </div>
          </form>
        ) : (
          <p style={{ flex: '1 1 380px', fontSize: 20 }}>Snart kan du tilmelde dig nyhedsbrevet.</p>
        )}
      </div>
      <div className="wrap foot">
        <span className="logo">{site.wordmark}</span>
        <nav aria-label="Bundmenu">
          <Link href="/nyheder">Nyheder</Link>
          <Link href="/peptider">Peptider A–Å</Link>
          <Link href="/lovlighed">Lovlighed</Link>
          <Link href="/om">Om os</Link>
        </nav>
        <p style={{ maxWidth: 760 }}>
          {site.name} er et uafhængigt medie. Vi sælger ikke peptider og linker heller ikke til dem, der gør. Det,
          du læser her, kan ikke erstatte lægens råd. Tal altid med din læge, før du begynder på en behandling
          eller ændrer den.
        </p>
      </div>
    </section>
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

export function PeptideRow({ p }) {
  return (
    <Link href={`/peptider/${p.slug}`} className="prow pop">
      <b>{p.name}</b>
      <span className="t">{p.teaser}</span>
      <Chip status={p.status} />
    </Link>
  );
}

const tones = ['lilac', 'yellow', 'pink'];

// "Hvad oplever folk?" findes kun på profilerne og vises i sand, så risikoen altid er lyserød.
const isExperience = (s) => s.title.startsWith('Hvad oplever');

// Spørgsmålene som farvede, nummererede blokke.
export function Sections({ sections }) {
  const main = sections.filter((s) => !isExperience(s));
  return sections.map((s, i) => (
    <section key={i} className={`block ${tones[main.indexOf(s)] || 'sand'}`}>
      <div className="qhead">
        {i < 4 && <span className="num">{i + 1}</span>}
        <h2 dangerouslySetInnerHTML={{ __html: s.title }} />
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: s.body }} />
    </section>
  ));
}
