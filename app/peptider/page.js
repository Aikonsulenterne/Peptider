import { allPeptides } from '../../lib/content';
import { Header, PeptideRow } from '../../lib/ui';

export const metadata = {
  title: 'Peptider A–Å',
  description: 'Få overblik over de peptider, Sekvens følger. Se, hvad forskningen viser, hvilke risici der er, og hvilke regler der gælder i Danmark.',
};

export default function PeptideIndex() {
  const peptides = allPeptides();
  return (
    <>
      <Header />
      <main className="wrap section">
        <h1 className="h-xl">Peptider <span className="it">A–Å</span></h1>
        <p className="muted" style={{ maxWidth: 640 }}>Slå et peptid op, og se, hvad det bliver omtalt for, hvad forskerne har undersøgt, og hvilke risici vi kender til.</p>
        <div className="plist">{peptides.map((p) => <PeptideRow key={p.slug} p={p} />)}</div>
      </main>
    </>
  );
}
