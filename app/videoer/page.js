import { notFound } from 'next/navigation';
import { allVideos } from '../../lib/content';
import { Header, VideoRow } from '../../lib/ui';

export const metadata = {
  title: 'Videoer om peptider',
  description: 'Videoer, hvor du kan blive klogere på peptider. Vi har set dem igennem og valgt dem, der holder sig til forskningen.',
};

export default function Videos() {
  const videos = allVideos();
  // Siden findes først, når mindst én video er set igennem og godkendt.
  if (videos.length === 0) notFound();
  return (
    <>
      <Header />
      <main className="wrap section">
        <h1 className="h-xl">Bliv klogere på <span className="it">video</span></h1>
        <p className="muted" style={{ maxWidth: 640 }}>Vi har set videoerne igennem og valgt dem, der holder sig til forskningen. Linkene åbner YouTube. Vi har ikke lavet videoerne og står ikke inde for alt, der bliver sagt i dem.</p>
        <div className="plist">{videos.map((v) => <VideoRow key={v.slug} v={v} />)}</div>
      </main>
    </>
  );
}
