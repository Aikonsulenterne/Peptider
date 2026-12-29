import Link from 'next/link';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Bivirkninger ved Wegovy og Ozempic',
  description: 'Hvor mange får kvalme af Wegovy og Ozempic, hvor længe varer det, og hvornår skal du søge læge? Se tallene for både medicin og placebo.',
};

const src = {
  wegovy: 'https://www.ema.europa.eu/da/documents/product-information/wegovy-epar-product-information_da.pdf',
  ozempic: 'https://www.ema.europa.eu/da/documents/product-information/ozempic-epar-product-information_da.pdf',
  naion: 'https://laegemiddelstyrelsen.dk/da/nyheder/2025/prac-vurderer,-at-naion-kan-vaere-en-meget-sjaelden-bivirkning-ved-ozempic,-wegovy-og-rybelsus/',
  prac: 'https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-8-11-april-2024',
  select: 'https://pubmed.ncbi.nlm.nih.gov/37952131/',
  lean: 'https://pubmed.ncbi.nlm.nih.gov/41877354/',
  qa: 'https://laegemiddelstyrelsen.dk/da/nyheder/2023/spoergsmaal-og-svar-om-slankemedicin-og-diabetesmedicin/',
};

// Procent af deltagerne i fire forsøg med Wegovy (STEP 1-4), 68 uger. Produktresuméet, pkt. 4.8.
const rows = [
  ['Kvalme', 43.9, 16.1],
  ['Diarré', 29.7, 15.9],
  ['Opkast', 24.5, 6.3],
  ['Forstoppelse', 24.2, 11.1],
  ['Mavesmerter', 19.7, 10],
];
const pct = (n) => `${String(n).replace('.', ',')} %`;

const jump = [
  ['laege', 'Søg læge'],
  ['almindelige', 'De almindelige'],
  ['varighed', 'Hvor længe?'],
  ['alvorlige', 'De alvorlige'],
  ['spoergsmaal', 'Hår, muskler, humør'],
  ['kilder', 'Kilder'],
];

export default function Bivirkninger() {
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Bivirkninger ved <span className="it">Wegovy og Ozempic</span></h1>

        <section className="block green">
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">De fleste bivirkninger mærkes i maven, og de kommer især i begyndelsen. Oftest er de milde til moderate. De alvorlige er mindre almindelige, men du skal kende tegnene.</p>
        </section>

        <nav className="jump" style={{ margin: '-10px -24px' }} aria-label="På denne side">
          {jump.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <section id="laege" className="block pink">
          <div className="qhead"><h2>Søg læge med det samme</h2></div>
          <div className="prose">
            <p>Får du et af disse tegn, mens du tager medicinen, så vent ikke:</p>
            <ul>
              <li><strong>Pludseligt synstab,</strong> eller at synet hurtigt bliver dårligere.</li>
              <li><strong>Stærke mavesmerter, der ikke går over,</strong> måske med smerter om i ryggen. Det kan være betændelse i bugspytkirtlen.</li>
              <li><strong>Besvær med at trække vejret eller hævelse i ansigt og hals.</strong> Det kan være en livstruende allergisk reaktion. Ring 112.</li>
              <li><strong>Svær forstoppelse sammen med mavesmerter, oppustethed og opkast.</strong> Tarmen kan være blokeret.</li>
            </ul>
          </div>
        </section>

        <section id="almindelige" className="block sand">
          <div className="qhead"><h2>Hvor mange får det?</h2></div>
          <div className="prose">
            <p>I fire forsøg med Wegovy fik nogle deltagere medicinen, mens andre fik placebo, altså en indsprøjtning uden aktivt stof. Så mange meldte om gener i løbet af 68 uger:</p>
          </div>
          <table className="bars">
            <caption className="small muted">Andel af deltagerne, voksne</caption>
            <thead>
              <tr><th scope="col">Bivirkning</th><th scope="col"><i className="med" aria-hidden="true" />Wegovy</th><th scope="col"><i aria-hidden="true" />Placebo</th></tr>
            </thead>
            <tbody>
              {rows.map(([name, med, pla]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td><span className="bar med" style={{ '--v': med / 50 }} />{pct(med)}</td>
                  <td><span className="bar" style={{ '--v': pla / 50 }} />{pct(pla)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="prose">
            <p>Læg mærke til placebo. Omkring hver sjette fik kvalme uden at få medicinen. Det er forskellen mellem de to tal, der siger noget om selve stoffet.</p>
            <p><strong>Andre meget almindelige bivirkninger</strong> er hovedpine og træthed. Mere end 1 ud af 10 kan få dem.</p>
            <p><strong>Op til 1 ud af 10</strong> kan blandt andet få svimmelhed, halsbrand, oppustet mave, luft i maven, galdesten, hårtab, ændret smag eller ændret følelse i huden.</p>
          </div>
        </section>

        <section id="varighed" className="block yellow">
          <div className="qhead"><h2>Hvor længe varer det?</h2></div>
          <div className="prose">
            <p>Mavegenerne kom især i den første tid, hvor kroppen skulle vænne sig til medicinen. Så længe varede en typisk periode i forsøgene med Wegovy:</p>
          </div>
          <dl className="days">
            {[['Opkast', 2], ['Diarré', 3], ['Kvalme', 8], ['Forstoppelse', 47]].map(([k, d]) => (
              <div key={k}><dt>{k}</dt><dd>{d} <span>dage</span></dd></div>
            ))}
          </dl>
          <div className="prose">
            <p>Tallene er medianer. Det betyder, at halvdelen af perioderne var kortere og halvdelen længere. Forstoppelse skiller sig altså ud ved at trække ud.</p>
            <p>4,3 % stoppede helt med Wegovy på grund af maven. I et større og længere forsøg med hjertepatienter stoppede 16,6 % på grund af en eller anden bivirkning mod 8,2 % med placebo.</p>
            <p>Du kan miste meget væske, når du kaster op eller har diarré, og det kan gå ud over nyrerne. Tal med lægen, hvis du ikke kan holde på væske.</p>
          </div>
        </section>

        <section className="block lilac">
          <div className="qhead"><h2>Er der forskel på de to?</h2></div>
          <div className="prose">
            <p>Det aktive stof er det samme, semaglutid. Ozempic er godkendt til type 2-diabetes og Wegovy til svær overvægt og til overvægt med helbredsproblemer. Styrken er ikke den samme.</p>
            <p>I forsøgene med Ozempic fik 17 til 20 % kvalme, 12 til 13 % diarré og 6 til 8 % opkast. Det er lavere end for Wegovy, men deltagerne havde diabetes, og styrkerne var andre. Tallene kan derfor ikke sammenlignes direkte.</p>
          </div>
        </section>

        <section id="alvorlige" className="block pink">
          <div className="qhead"><h2>De alvorlige bivirkninger</h2></div>
          <div className="prose">
            <p><strong>Galdesten.</strong> 1,6 % fik galdesten i forsøgene med Wegovy mod 1,1 % med placebo. Nogle af dem fik betændelse i galdeblæren.</p>
            <p><strong>Betændelse i bugspytkirtlen.</strong> Op til 1 ud af 100 kan få det ifølge indlægssedlen. I det store forsøg med hjertepatienter var der ikke flere tilfælde med medicinen (0,2 %) end med placebo (0,3 %).</p>
            <p><strong>Øjensygdommen NAION.</strong> Den rammer synsnerven og kan give varigt synstab. Den er vurderet som en meget sjælden bivirkning. Store studier af voksne med type 2-diabetes tyder på, at risikoen er omtrent dobbelt så høj med semaglutid. Det svarer til cirka ét ekstra tilfælde, når 10.000 mennesker får medicinen i et år.</p>
            <p>Den 28. juni 2026 havde Lægemiddelstyrelsen modtaget 77 danske indberetninger om NAION, heraf 48 om Wegovy og 20 om Ozempic. En indberetning viser ikke i sig selv, at medicinen var årsagen.</p>
            <p><strong>Blokeret tarm.</strong> Det er indberettet, efter at medicinen kom på markedet. Ingen ved præcis, hvor ofte det sker.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Sig det til lægen, hvis du …</h2></div>
          <div className="prose">
            <ul>
              <li><strong>har diabetes.</strong> Sammen med insulin eller visse diabetespiller kan blodsukkeret blive for lavt. Har du øjensygdom på grund af diabetes, kan den blive værre.</li>
              <li><strong>er gravid, ammer eller gerne vil være gravid.</strong> Medicinen må ikke bruges, og den skal stoppes i god tid før en graviditet.</li>
              <li><strong>skal bedøves.</strong> Mavesækken tømmes langsommere, så der kan være mad tilbage, når du bliver bedøvet. Der er indberettet tilfælde, hvor maveindhold er kommet ned i lungerne.</li>
              <li><strong>har haft betændelse i bugspytkirtlen,</strong> eller din mavesæk tømmes meget langsomt.</li>
            </ul>
          </div>
        </section>

        <h2 id="spoergsmaal" className="h-lg" style={{ paddingTop: 16, scrollMarginTop: 84 }}>Det spørger <span className="it">mange om</span></h2>

        <section className="block sand">
          <h3 style={{ fontSize: 28 }}>Taber man håret?</h3>
          <div className="prose">
            <p>Nogle gør. I forsøgene med Wegovy var det 2,5 % mod 1,0 % med placebo. Med en nyere og højere styrke var det 5,3 %. Det skete oftere for dem, der tabte sig mest, og de fleste kom sig, mens de fortsatte behandlingen. <Link href="/haartab">Læs mere om hårtab og vægttabsmedicin</Link>.</p>
          </div>
        </section>

        <section className="block sand">
          <h3 style={{ fontSize: 28 }}>Mister man muskler?</h3>
          <div className="prose">
            <p>Når man taber sig, forsvinder der ikke kun fedt. En gennemgang fra 2026 samlede 20 forsøg med medicin af denne type. Med semaglutid var omkring en tredjedel af vægttabet fedtfri masse, som blandt andet er muskler og væske.</p>
            <p>Set over al medicinen var andelen nogenlunde den samme som ved vægttab med kost og motion. Den var mindst hos dem, der også styrketrænede.</p>
          </div>
        </section>

        <section className="block sand">
          <h3 style={{ fontSize: 28 }}>Giver det selvmordstanker?</h3>
          <div className="prose">
            <p>EMA&apos;s bivirkningsudvalg undersøgte spørgsmålet, efter at enkelte patienter havde meldt om det. I april 2024 konkluderede udvalget, at de tilgængelige data ikke peger på, at medicinen er årsagen.</p>
            <p>Får du det psykisk dårligt, skal du tale med din læge, uanset hvad årsagen er. Har du akut brug for hjælp, så ring 112.</p>
          </div>
        </section>

        <section className="block green">
          <div className="qhead"><h2>Har du fået en bivirkning?</h2></div>
          <div className="prose">
            <p>Tal med lægen eller apoteket, før du ændrer noget i behandlingen. Du kan også selv <a href="https://laegemiddelstyrelsen.dk/da/bivirkninger/bivirkninger-ved-medicin/meld-en-bivirkning/mennesker/">melde bivirkningen til Lægemiddelstyrelsen</a>. Det må pårørende også.</p>
            <p>Tallene her gælder den godkendte medicin. Køber du semaglutid uden om apoteket, ved du ikke, hvad produktet indeholder, og så kan ingen fortælle dig, hvilke bivirkninger du kan få.</p>
          </div>
          <Link href="/peptider/semaglutid" className="btn big light" style={{ alignSelf: 'flex-start' }}>Læs alt om semaglutid</Link>
        </section>

        <section id="kilder" className="stack" style={{ gap: 8 }}>
          <h2 style={{ fontSize: 24 }}>Kilder</h2>
          <a className="src small" href={src.wegovy}>EMA: produktresumé og indlægsseddel for Wegovy (PDF)</a>
          <a className="src small" href={src.ozempic}>EMA: produktresumé og indlægsseddel for Ozempic (PDF)</a>
          <a className="src small" href={src.naion}>Lægemiddelstyrelsen: NAION og semaglutid</a>
          <a className="src small" href={src.qa}>Lægemiddelstyrelsen: spørgsmål og svar om vægttabsmedicin og diabetesmedicin</a>
          <a className="src small" href={src.prac}>EMA, april 2024: ingen påvist sammenhæng med selvmordstanker</a>
          <a className="src small" href={src.select}>New England Journal of Medicine, 2023: SELECT</a>
          <a className="src small" href={src.lean}>Diabetes, Obesity and Metabolism, 2026: vægttab og fedtfri masse</a>
          <p className="small muted">Forsøgene STEP 1-4 og SELECT er betalt af producenten Novo Nordisk. Sidst opdateret 29. december 2026. Siden kan ikke erstatte indlægssedlen eller lægens råd.</p>
        </section>
      </main>
    </>
  );
}
