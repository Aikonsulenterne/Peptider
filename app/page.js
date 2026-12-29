import Link from 'next/link';
import { site } from '../site.config.mjs';
import { allNews, allPeptides } from '../lib/content';
import { Header, NewsCard, finderItems } from '../lib/ui';
import Finder from '../lib/Finder';

export default function Home() {
  const news = allNews();
  const peptides = allPeptides();
  const cover = news.find((n) => n.cover) || news[0];
  const latest = news.filter((n) => n.slug !== cover.slug).slice(0, 3);
  const fresh = peptides.filter((p) => p.fresh).slice(0, 4);

  return (
    <>
      <Header home ticker={news.slice(0, 3).map((n) => n.title)} />
      <div className="wrap mast">
        <h1>{site.wordmark}</h1>
        <span className="sticker">{site.tagline}</span>
      </div>

      <main className="wrap">
        <section className="section grid2" style={{ display: 'grid', gap: 20 }}>
          <div className="block lilac">
            <h2 className="h-lg">{site.vision}</h2>
            <Link href="/hvad-er-peptider" className="btn big" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>Ny her? Hvad er peptider?</Link>
          </div>
          <div className="block yellow">
            <h2 className="h-lg">{site.mission}</h2>
            <p>Vi sælger ikke peptider og linker heller ikke til dem, der gør. Vi viser dig, hvad forskerne ved, og hvor de stadig mangler svar.</p>
          </div>
        </section>

        <section className="section" id="find-peptid">
          <h2 className="h-xl">Slå et <span className="it">peptid</span> op</h2>
          <Finder items={finderItems(peptides)} />
          <Link href="/bivirkninger-wegovy-ozempic" className="linkrow pop">Tager du Wegovy eller Ozempic? Se bivirkningerne, og hvornår du skal søge læge</Link>
        </section>

        <section className="section">
          <Link href={`/nyheder/${cover.slug}`} className="cover pop">
            <span className="pic">
              <img src={cover.image} alt={cover.imageAlt || ''} />
              <span className="sticker">Forsidehistorien</span>
            </span>
            <span className="txt">
              <h2>{cover.title}</h2>
              <span className="muted" style={{ fontSize: 19 }}>{cover.teaser}</span>
              <span className="btn big">Læs historien</span>
            </span>
          </Link>
        </section>

        <section className="section">
          <div className="row-head">
            <h2 className="h-xl">Sidste <span className="it">nyt</span></h2>
            <Link href="/nyheder" className="btn-line">Alle nyheder</Link>
          </div>
          <div className="grid3">{latest.map((n) => <NewsCard key={n.slug} n={n} />)}</div>
        </section>

        <section id="nye" className="fresh pink">
          <div className="fresh-top">
            <div>
              <span className="sticker" style={{ background: 'var(--yellow)', transform: 'rotate(-4deg)', fontSize: 18 }}>på radaren</span>
              <h2>Nye <span className="it">peptider</span></h2>
              <p style={{ maxWidth: 460 }}>Hørt om et nyt peptid? Her samler vi det seneste fra forskningen, myndighederne og de sociale medier.</p>
            </div>
            <img src="/img/kolber-hylde.jpg" alt="Rundbundede kolber på en hylde" loading="lazy" />
          </div>
          <div className="grid4">
            {fresh.map((p) => (
              <Link key={p.slug} href={`/peptider/${p.slug}`} className="fresh-card pop">
                <span className="tag green">{p.area}</span>
                <h3>{p.name}</h3>
                <span className="muted" style={{ fontSize: 16, lineHeight: 1.5 }}>{p.teaser}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="h-xl">Fire spørgsmål. <span className="it">Nul hype.</span></h2>
          <div className="grid2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div className="block lilac q"><span className="num">1</span><h3>Hvad påstås?</h3><p>Vi tager fat i det, du hører på sociale medier eller i omklædningsrummet efter træning.</p></div>
            <div className="block yellow q"><span className="num">2</span><h3>Hvad siger forskningen?</h3><p>Et rotteforsøg kan lyde ret overbevisende, især hvis man glemmer at nævne rotterne. Vi viser, om forsøgene er lavet med celler, dyr eller mennesker.</p></div>
            <div className="block sand q"><span className="num">3</span><h3>Hvad oplever folk?</h3><p>På peptidernes egne sider samler vi, hvad deltagere og brugere selv har fortalt. En oplevelse er ikke et bevis, og det skriver vi også.</p></div>
            <div className="block pink q"><span className="num">4</span><h3>Hvad er risikoen?</h3><p>Vi gennemgår kendte bivirkninger og konkrete tilfælde. Du kan også se, hvilke regler der gælder.</p></div>
          </div>
        </section>
      </main>
    </>
  );
}
