import Link from 'next/link';
import { evidenceLevels } from '../../site.config.mjs';
import { allPeptides } from '../../lib/content';
import { Header, Evidence } from '../../lib/ui';

export const metadata = {
  title: 'Hvad er peptider? Virkning, risiko og regler',
  description: 'Peptider er små kæder af aminosyrer. Nogle er godkendt medicin, nogle er i hudcreme, og andre er aldrig testet ordentligt på mennesker. Få overblikket her.',
};

const add = 'https://www.antidoping.dk/undervisning/dopingstoffer-og-metoder/peptider';
const review = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8844085/';

const chains = [
  { name: 'GHK', n: 3, note: '3 aminosyrer' },
  { name: 'BPC-157', n: 15, note: '15 aminosyrer' },
  { name: 'Insulin', n: 51, note: '51 aminosyrer' },
];

const jump = [
  ['typer', 'Tre slags'],
  ['virkning', 'Virker de?'],
  ['risiko', 'Risiko'],
  ['regler', 'Regler'],
  ['tjek', 'Tjek en påstand'],
];

export default function HvadErPeptider() {
  const peptides = allPeptides();
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Hvad er <span className="it">peptider?</span></h1>

        <section className="block green">
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">Peptider er små kæder af aminosyrer. Kroppen laver selv mange af dem og bruger dem til at sende beskeder. Ordet siger ikke noget om, hvorvidt et produkt virker eller er sikkert.</p>
        </section>

        <nav className="jump" style={{ margin: '-10px -24px' }} aria-label="På denne side">
          {jump.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <section className="block sand">
          <div className="qhead"><h2>Tænk på en perlekæde</h2></div>
          <div className="prose">
            <p>Hver perle er en aminosyre. Rækkefølgen og længden afgør, hvilket peptid det er. Nogle kæder er ganske korte, mens andre er lange.</p>
          </div>
          <dl className="chain">
            {chains.map((c) => (
              <div key={c.name} style={{ display: 'contents' }}>
                <dt>{c.name}</dt>
                <dd>
                  {Array.from({ length: c.n }, (_, i) => <i key={i} aria-hidden="true" />)}
                  <span>{c.note}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="small muted">Tegningen viser kun antallet af aminosyrer, ikke hvordan stofferne ser ud.</p>
        </section>

        <h2 id="typer" className="h-lg" style={{ paddingTop: 16, scrollMarginTop: 84 }}>Tre slags, der tit bliver <span className="it">blandet sammen</span></h2>
        <section className="grid2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <div className="block yellow">
            <h3 style={{ fontSize: 28 }}>Godkendt medicin</h3>
            <p>Insulin var det første peptid, der blev solgt som medicin, i 1923. En gennemgang fra 2022 talte mere end 80 godkendte peptidlægemidler i verden. <Link className="src" href="/peptider/semaglutid">Semaglutid</Link> i Wegovy og Ozempic er også et peptid.</p>
          </div>
          <div className="block lilac">
            <h3 style={{ fontSize: 28 }}>Hudpleje</h3>
            <p>Cremer og serummer med peptider er kosmetik og må gerne sælges. Anti Doping Danmark kalder effekten af kosmetik med peptider tvivlsom. <Link className="src" href="/peptider/ghk-cu">GHK-Cu</Link> er et af de kendte.</p>
          </div>
          <div className="block pink">
            <h3 style={{ fontSize: 28 }}>Ikke godkendt</h3>
            <p>Det er den slags, der bliver promoveret flittigt på sociale medier. <Link className="src" href="/peptider/bpc-157">BPC-157</Link> og <Link className="src" href="/peptider/tb-500">TB-500</Link> er eksempler. De er ikke godkendt til brug hos mennesker.</p>
          </div>
        </section>

        <section id="virkning" className="block yellow">
          <div className="qhead"><h2>Virker peptider?</h2></div>
          <div className="prose">
            <p>Det kan man ikke svare samlet på. Semaglutid er testet på tusindvis af mennesker. Andre er kun testet på celler og dyr. Derfor skal du spørge til det enkelte peptid.</p>
            <p>Sådan ser det ud for dem, vi har gennemgået. Søjlerne viser, hvor godt stoffet er undersøgt. De viser ikke, om det virker, eller om det er sikkert.</p>
          </div>
          <div className="stack" style={{ gap: 18 }}>
            {[3, 2, 1].map((l) => (
              <div key={l} className="stack" style={{ gap: 8 }}>
                <h3 style={{ letterSpacing: 0, font: 'inherit' }}><Evidence level={l} /></h3>
                <p className="small">{evidenceLevels[l].text}</p>
                <div className="pills">
                  {peptides.filter((p) => p.evidence === l).map((p) => <Link key={p.slug} href={`/peptider/${p.slug}`} className="pop">{p.name}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Hvorfor er så mange til indsprøjtning?</h2></div>
          <div className="prose">
            <p>Mave og tarm nedbryder peptider, ligesom de nedbryder maden. Derfor bliver de fleste peptidlægemidler givet som indsprøjtning. Der er undtagelser: Semaglutid findes også som tablet, hvor et hjælpestof beskytter det i maven.</p>
          </div>
        </section>

        <section id="risiko" className="block pink">
          <div className="qhead"><h2>Hvad er risikoen?</h2></div>
          <div className="prose">
            <p><strong>Godkendt medicin</strong> har også bivirkninger, men de er undersøgt og beskrevet, og en læge følger behandlingen.</p>
            <p><strong>Ikke-godkendte peptider</strong> er noget andet. Anti Doping Danmark peger på infektioner, forurening og påvirkning af hormoner og stofskifte, når de bliver sprøjtet ind. I værste fald kan det være livstruende. Der er heller ingen garanti for, at produktet er rent eller sterilt.</p>
            <p>Er et stof ikke testet ordentligt på mennesker, kender ingen alle bivirkningerne, hverken på kort eller lang sigt.</p>
          </div>
        </section>

        <section id="regler" className="block lilac">
          <div className="qhead"><h2>Er peptider lovlige?</h2></div>
          <div className="prose">
            <p>Nogle er. Det kommer an på stoffet, og hvad det bliver solgt som. Nogle kræver recept, nogle regnes for doping, og nogle er slet ikke godkendt. De bliver ofte solgt som lovlige alternativer til steroider, men det passer langt fra altid.</p>
          </div>
          <Link href="/lovlighed" className="btn big" style={{ alignSelf: 'flex-start' }}>Se reglerne i Danmark</Link>
        </section>

        <section id="tjek" className="block sand">
          <div className="qhead"><h2>Fem spørgsmål til den næste video</h2></div>
          <div className="prose">
            <ol>
              <li><strong>Hvem er det testet på?</strong> Resultater fra mus og rotter gælder ikke automatisk for mennesker.</li>
              <li><strong>Hvor mange var med?</strong> Et lille forsøg kan ikke give et sikkert svar.</li>
              <li><strong>Hvad blev det sammenlignet med?</strong> Uden en kontrolgruppe ved man ikke, om det var stoffet, der gjorde forskellen.</li>
              <li><strong>Er det det samme stof?</strong> En creme er ikke en indsprøjtning, og medicin fra apoteket er ikke et hætteglas fra nettet.</li>
              <li><strong>Hvem tjener på det?</strong> Kig efter rabatkoder og links til en butik.</li>
            </ol>
          </div>
          <Link href="/peptider" className="btn big" style={{ alignSelf: 'flex-start' }}>Slå et peptid op</Link>
        </section>

        <section className="stack" style={{ gap: 8 }}>
          <h2 style={{ fontSize: 24 }}>Kilder</h2>
          <a className="src small" href={add}>Anti Doping Danmark: Peptider</a>
          <a className="src small" href={review}>Signal Transduction and Targeted Therapy, 2022: gennemgang af peptidlægemidler</a>
          <p className="small muted">Kilderne til de enkelte peptider står på deres egne sider. Sidst opdateret 29. december 2026. Siden kan ikke erstatte lægens råd.</p>
        </section>
      </main>
    </>
  );
}
