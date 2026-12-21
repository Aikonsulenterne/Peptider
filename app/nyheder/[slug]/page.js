import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '../../../site.config.mjs';
import { allNews, allPeptides, splitSections, formatDate } from '../../../lib/content';
import { Header, Sections } from '../../../lib/ui';

export function generateStaticParams() {
  return allNews().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const n = allNews().find((x) => x.slug === slug);
  if (!n) return {};
  return { title: n.title, description: n.teaser, openGraph: { images: [n.image], type: 'article' } };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const n = allNews().find((x) => x.slug === slug);
  if (!n) notFound();
  const peptides = allPeptides().filter((p) => (n.peptides || []).includes(p.slug));
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: n.title,
    datePublished: n.date,
    image: site.url + n.image,
    publisher: { '@type': 'Organization', name: site.name },
  };
  return (
    <>
      <Header />
      <main className="wrap narrow stack art" style={{ gap: 36, paddingTop: 24 }}>
        <div className="stack" style={{ gap: 22 }}>
          <div className="pills" style={{ gap: 10 }}>
            <span className={`tag ${n.tone || 'pink'}`}>{n.tag}</span>
            <span className="tag yellow">Sammenholdt med kilden</span>
          </div>
          <h1>{n.title}</h1>
          <p className="muted" style={{ fontSize: 22, lineHeight: 1.5 }}>{n.teaser}</p>
          <p className="small muted">{formatDate(n.date)} · {site.name}</p>
        </div>
        <img className="art-img" src={n.image} alt={n.imageAlt || ''} />
        <div className="linkrow" style={{ fontSize: 18, display: 'flex', flexWrap: 'wrap', gap: '6px 16px', alignItems: 'baseline' }}>
          <span className="eyebrow muted" style={{ fontSize: 12 }}>Kilde</span>
          <a className="src" href={n.source.url}>{n.source.name}</a>
        </div>
        <Sections sections={splitSections(n.html)} />
        {peptides.length > 0 && (
          <section className="stack" style={{ gap: 14 }}>
            <h2 style={{ fontSize: 36 }}>Peptider i <span className="it">artiklen</span></h2>
            <div className="pills">{peptides.map((p) => <Link key={p.slug} href={`/peptider/${p.slug}`} className="pop">{p.name}</Link>)}</div>
          </section>
        )}
        <p className="small muted">Artiklen kan ikke erstatte lægens råd.</p>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </main>
    </>
  );
}
