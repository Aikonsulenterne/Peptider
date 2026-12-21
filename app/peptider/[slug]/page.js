import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site, statuses } from '../../../site.config.mjs';
import { allPeptides, newsFor, splitSections, formatDate } from '../../../lib/content';
import { Header, Sections } from '../../../lib/ui';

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

export default async function Peptide({ params }) {
  const { slug } = await params;
  const p = allPeptides().find((x) => x.slug === slug);
  if (!p) notFound();
  const news = newsFor(slug);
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
            <p className="small muted">Sidst opdateret {formatDate(p.updated)}</p>
          </div>
          <img src={p.image} alt={p.imageAlt || ''} />
        </section>

        <section className="block green" style={{ padding: 40 }}>
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">{p.short}</p>
        </section>

        <div className="cols">
          <article>
            <Sections sections={splitSections(p.html)} />
            {news.length > 0 && (
              <section className="stack" style={{ gap: 12, paddingTop: 16 }}>
                <h2 style={{ fontSize: 44, letterSpacing: '-0.04em' }}>Sidste nyt om <span className="it">{p.name}</span></h2>
                {news.map((n) => <Link key={n.slug} href={`/nyheder/${n.slug}`} className="linkrow pop">{n.title}</Link>)}
              </section>
            )}
          </article>
          <aside className="sand">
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
