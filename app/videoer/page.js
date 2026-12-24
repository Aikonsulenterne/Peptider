import { notFound } from 'next/navigation';
import { allVideos } from '../../lib/content';
import { Header, VideoRow } from '../../lib/ui';

export const metadata = {
  title: 'Videoer om peptider',
  description: 'Videoer, hvor du kan blive klogere på peptider. Vi vælger dem fra kanaler, der ikke sælger peptider, og lægger en ny på hver uge.',
};

export default function Videos() {
  const videos = allVideos();
  // Siden findes først, når der ligger mindst én video i content/videoer.
  if (videos.length === 0) notFound();
  return (
    <>
      <Header />
      <main className="wrap section">
        <h1 className="h-xl">Bliv klogere på <span className="it">video</span></h1>
        <p className="muted" style={{ maxWidth: 640 }}>Hver uge lægger vi en ny video på. Vi vælger dem ud fra titel og kanal, og vi tager ikke kanaler med, der sælger peptider. Vi har ikke lavet videoerne og har ikke set dem alle igennem, så vi står ikke inde for, hvad der bliver sagt. Det er ikke rådgivning. Linkene åbner YouTube.</p>
        <div className="plist">{videos.map((v) => <VideoRow key={v.slug} v={v} />)}</div>
      </main>
    </>
  );
}
