import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allPodcasts, allVideos } from '../../lib/content';
import { Header, PodcastRow } from '../../lib/ui';

export const metadata = {
  title: 'Podcasts om peptider',
  description: 'Podcastafsnit om peptider, Wegovy og Ozempic. Vi vælger dem fra redaktioner og fagfolk og springer dem over, der sælger peptider.',
};

export default function Podcasts() {
  const podcasts = allPodcasts();
  // Siden findes først, når der ligger mindst ét afsnit i content/podcasts.
  if (podcasts.length === 0) notFound();
  return (
    <>
      <Header />
      <main className="wrap section">
        <h1 className="h-xl">Noget til <span className="it">ørerne</span></h1>
        <p className="muted" style={{ maxWidth: 640 }}>Her er podcastafsnit om peptider og vægttabsmedicin. Vi vælger dem ud fra titlen, og hvem der står bag. Podcasts fra folk, der sælger peptider, springer vi over. Vi har ikke lavet afsnittene og har ikke hørt dem alle igennem, så vi står ikke inde for, hvad der bliver sagt. Det er ikke rådgivning. Linkene åbner Spotify.</p>
        <div className="plist">{podcasts.map((p) => <PodcastRow key={p.slug} p={p} />)}</div>
        {allVideos().length > 0 && <Link href="/videoer" className="linkrow pop">Vil du hellere se end lytte? Her er videoerne</Link>}
      </main>
    </>
  );
}
