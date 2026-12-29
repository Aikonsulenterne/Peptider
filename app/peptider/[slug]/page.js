import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site, statuses, evidenceLevels } from '../../../site.config.mjs';
import { allPeptides, newsFor, splitSections, formatDate } from '../../../lib/content';
import { Header, Sections, Evidence, sectionId } from '../../../lib/ui';

export function generateStaticParams() {
  return allPeptides().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = allPeptides().find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: virkning, bivirkninger og lovlighed`,
    description: p.short,
    openGraph: { images: [p.image] },
  };
}

const jumpLabels = { paastande: 'Påstande', forskning: 'Forskning', oplevelser: 'Oplevelser', risiko: 'Risiko' };

export default async function Peptide({ params }) {
  const { slug } = await params;
  const p = allPeptides().find((x) => x.slug === slug);
  if (!p) notFound();
  const news = newsFor(slug);
  const sections = splitSections(p.html);
  const related = allPeptides().filter((x) => x.topic === p.topic && x.slug !== slug);
  const ev = evidenceLevels[p.evidence];
  const st = statuses[p.status] || statuses.ny;
  return (
    <>
      <Header />
      <main className="wrap stack" style={{ gap: 56, paddingTop: 16 }}>
        <section className="hero2">
          <div>
            <p className="small" style={{ fontWeight: 600 }}>
              <Link className="src" href="/">Forside</Link> / <Link className="src" href="/peptider">Peptider A–Å</Link> / {p.name}
            </p>
            <div className="name-row">
              <h1>{p.name}</h1>
              <span className={`sticker ${st.tone}`} style={{ transform: 'rotate(-5deg)', color: 'var(--ink)', background: st.tone === 'green' ? 'var(--yellow)' : undefined }}>
                {st.label.toLowerCase()}
              </span>
            </div>
            <p style={{ fontSize: 22, lineHeight: 1.45 }}>{p.teaser}</p>
            {ev && (
              <div className="ev-box">
                <Evidence level={p.evidence} />
                <span className="small muted">{ev.text}</span>
              </div>
            )}
            <p className="small muted">Sidst opdateret {formatDate(p.updated)}</p>
          </div>
          <img src={p.image} alt={p.imageAlt || ''} />
        </section>

        <section className="block green" style={{ padding: 40 }}>
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">{p.short}</p>
        </section>

        <nav className="jump" aria-label="På denne side">
          {sections.filter((s) => sectionId(s.title)).map((s) => (
            <a key={s.title} href={`#${sectionId(s.title)}`}>{jumpLabels[sectionId(s.title)]}</a>
          ))}
          <a href="#fakta">Fakta og kilder</a>
        </nav>

        <div className="cols">
          <article>
            <Sections sections={sections} />
            {news.length > 0 && (
              <section className="stack" style={{ gap: 12, paddingTop: 16 }}>
                <h2 style={{ fontSize: 44, letterSpacing: '-0.04em' }}>Sidste nyt om <span className="it">{p.name}</span></h2>
                {news.map((n) => <Link key={n.slug} href={`/nyheder/${n.slug}`} className="linkrow pop">{n.title}</Link>)}
              </section>
            )}
            {related.length > 0 && (
              <section className="stack" style={{ gap: 14, paddingTop: 16 }}>
                <h2 style={{ fontSize: 36 }}>Omtales for <span className="it">det samme</span></h2>
                <div className="pills">{related.map((x) => <Link key={x.slug} href={`/peptider/${x.slug}`} className="pop">{x.name}</Link>)}</div>
              </section>
            )}
          </article>
          <aside id="fakta" className="sand">
            <h2 style={{ fontSize: 30 }}>Fakta</h2>
            <dl>
              {(p.facts || []).map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
              <div><dt>Status</dt><dd>{st.label}</dd></div>
            </dl>
            {(p.sources || []).length > 0 && (
              <div className="stack" style={{ gap: 8 }}>
                <dt>Kilder</dt>
                {p.sources.map((s) => <a key={s.url} className="src small" href={s.url}>{s.name}</a>)}
              </div>
            )}
            <p className="small muted">Oplysningerne her kan ikke erstatte lægens råd. {site.name} sælger ikke peptider.</p>
          </aside>
        </div>
      </main>
    </>
  );
}
