import { allNews } from '../../lib/content';
import { Header, NewsCard } from '../../lib/ui';

export const metadata = {
  title: 'Nyheder om peptider',
  description: 'Følg med i nye studier, godkendelser, advarsler og regler om peptider. Hver artikel har et link til kilden.',
};

export default function NewsIndex() {
  const news = allNews();
  return (
    <>
      <Header />
      <main className="wrap section">
        <h1 className="h-xl">Alle <span className="it">nyheder</span></h1>
        <div className="grid3">{news.map((n) => <NewsCard key={n.slug} n={n} />)}</div>
      </main>
    </>
  );
}
