import Link from 'next/link';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Hårtab hos kvinder og mænd: årsager og peptider',
  description: 'Hvorfor taber kvinder håret? Læs om arv, overgangsalder, Wegovy og Mounjaro, og se, om peptider som GHK-Cu kan få det til at gro igen.',
};

const src = {
  wegovy: 'https://www.ema.europa.eu/da/documents/product-information/wegovy-epar-product-information_da.pdf',
  surmount: 'https://clinicaltrials.gov/study/NCT04184622',
  meta: 'https://pubmed.ncbi.nlm.nih.gov/42155605/',
  review: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13100445/',
  comment: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13280097/',
  ghk: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13610439/',
  scalp: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11992372/',
  cochrane: 'https://pubmed.ncbi.nlm.nih.gov/27225981/',
  meno: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12860752/',
  horm: 'https://pubmed.ncbi.nlm.nih.gov/42755697/',
  te: 'https://pubmed.ncbi.nlm.nih.gov/33541773/',
  areata: 'https://pubmed.ncbi.nlm.nih.gov/37870096/',
  penta: 'https://pubmed.ncbi.nlm.nih.gov/27030543/',
  fda: 'https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks',
};

// Procent af deltagerne. Wegovy: produktresuméet, pkt. 4.8. Mounjaro: SURMOUNT-1, de tre grupper lagt sammen.
const rows = [
  ['Wegovy', 2.5, 1],
  ['Mounjaro', 5.4, 1.1],
];
const pct = (n) => `${n.toFixed(1).replace('.', ',')} %`;

export default function Haartab() {
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Hårtab <span className="it">og peptider</span></h1>

        <section className="block green">
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">Nogle taber hår, når de tager Wegovy eller Mounjaro. Det kan hænge sammen med, at kiloene forsvinder hurtigt. Ingen store forsøg viser, at peptider som GHK-Cu hjælper mod hårtab.</p>
        </section>

        <nav className="jump" style={{ margin: '-10px -24px' }} aria-label="På denne side">
          <a href="#paastande">Påstande</a><a href="#forskning">Forskning</a><a href="#risiko">Risiko</a><a href="#kilder">Kilder</a>
        </nav>

        <section id="paastande" className="block lilac">
          <div className="qhead"><h2>Hvad påstås?</h2></div>
          <div className="prose">
            <p>Hår og peptider bliver nævnt sammen på to måder. Den ene er, at vægttabsmedicin som Wegovy og Mounjaro får håret til at falde af. Den anden er, at peptider som GHK-Cu kan få det til at gro igen.</p>
          </div>
        </section>

        <section id="forskning" className="block yellow">
          <div className="qhead"><h2>Hvad siger forskningen?</h2></div>
          <div className="prose">
            <h3 style={{ marginTop: 12 }}>Kan vægttabsmedicin give hårtab?</h3>
            <p>Hårtab er en kendt bivirkning ved Wegovy, og det blev også set oftere med Mounjaro end med placebo, altså en indsprøjtning uden aktivt stof:</p>
          </div>
          <table className="bars">
            <caption className="small">Andel af de voksne deltagere, der meldte om hårtab</caption>
            <thead>
              <tr><th scope="col">Medicin</th><th scope="col"><i className="med" aria-hidden="true" />Medicin</th><th scope="col"><i aria-hidden="true" />Placebo</th></tr>
            </thead>
            <tbody>
              {rows.map(([name, med, pla]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td><span className="bar med" style={{ '--v': med / 6 }} />{pct(med)}</td>
                  <td><span className="bar" style={{ '--v': pla / 6 }} />{pct(pla)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="prose">
            <p>Tallene kommer fra forskellige forsøg, så de kan ikke bruges til at sammenligne de to. Procenterne for Mounjaro har vi selv regnet ud fra forsøgets registrering.</p>
            <p>En samlet analyse fra 2026 fandt, at hårtab var godt tre gange så hyppigt med medicin af denne type som med placebo.</p>

            <h3 style={{ marginTop: 28 }}>Rammer det især kvinder?</h3>
            <p>Det ser sådan ud. I producentens forsøg med tirzepatid, stoffet i Mounjaro, meldte 7,1 % af kvinderne om hårtab mod 0,5 % af mændene. Tallene er gengivet i en gennemgang fra 2026. Forskerne ved ikke, hvorfor forskellen er så stor.</p>

            <h3 style={{ marginTop: 28 }}>Hvorfor sker det med vægttabsmedicin?</h3>
            <p>Den mest udbredte forklaring er selve vægttabet. Når kiloene forsvinder hurtigt, kan det stresse kroppen, så flere hår end normalt går i hvile og falder af. Det hedder telogent effluvium og ses også efter fedmeoperationer. Mangel på for eksempel jern kan måske også spille ind, når man spiser mindre.</p>
            <p>Det er ikke bevist, at medicinen i sig selv er årsagen. Der mangler forsøg, som er lavet for at undersøge netop det.</p>

            <h3 style={{ marginTop: 28 }}>Vokser håret ud igen?</h3>
            <p>Telogent effluvium er normalt forbigående. I forsøgene med Wegovy kom de fleste sig, mens de fortsatte behandlingen. Har du arveligt hårtab i forvejen, kan det blive mere synligt.</p>

            <h3 style={{ marginTop: 28 }}>Hvad kan ellers give hårtab hos kvinder?</h3>
            <ul>
              <li><strong>Arveligt hårtab</strong> er den mest almindelige type hos kvinder. Hårene bliver lidt efter lidt tyndere og kortere.</li>
              <li><strong>Overgangsalderen</strong> hænger sammen med mere hårtab. I de studier, som en gennemgang fra 2026 samlede, begyndte de fleste tilfælde efter overgangsalderen. Forskerne kan endnu ikke forklare præcis, hvilken rolle hormonerne spiller.</li>
              <li><strong>En fødsel eller et pludseligt vægttab</strong> kan få mange hår til at falde af på én gang. Det går oftest over igen.</li>
              <li><strong>Pletvis hårtab</strong> (alopecia areata) er en sygdom, hvor immunforsvaret angriber hårsækkene. Den rammer både kvinder og mænd.</li>
            </ul>
            <p>Se også, hvad forsøgene viser om <Link href="/minoxidil-finasterid">minoxidil og finasterid</Link>.</p>

            <h3 style={{ marginTop: 28 }}>Kan peptider få håret til at gro?</h3>
            <p>Det ved man ikke nok om. Forsøgene med mennesker er små:</p>
            <ul>
              <li><strong>GHK-Cu i øjenbryn, 2026:</strong> 18 raske personer fik flere og tykkere hår på den side, der fik serum med stoffet. Det siger ikke noget om hårtab på hovedet.</li>
              <li><strong>Kobberpeptider i hovedbunden, 2025:</strong> Fem ud af syv mænd med arveligt hårtab fik mere hår. De fik samtidig to lægemidler mod hårtab, og der var ingen kontrolgruppe. Man kan derfor ikke se, om peptidet gjorde en forskel.</li>
              <li><strong>Et andet peptid, 2016:</strong> 22 japanske mænd med arveligt hårtab deltog. En lotion med peptidet GPIGS gav en større andel tykke hår end en lotion uden. Vi har ikke fundet større forsøg, der bekræfter det.</li>
            </ul>
          </div>
        </section>

        <section id="risiko" className="block pink">
          <div className="qhead"><h2>Hvad er risikoen?</h2></div>
          <div className="prose">
            <p><strong>Taber du hår, mens du tager vægttabsmedicin?</strong> Tal med din læge, før du ændrer noget i behandlingen. Der findes flere slags hårtab, og de skal ikke behandles ens. Lægen kan finde ud af, hvilken slags du har, og om du mangler noget.</p>
            <p><strong>Overvejer du et serum med kobberpeptid?</strong> Cremer og serummer hører under reglerne for kosmetik og må gerne sælges. Det betyder ikke, at det er bevist, at de virker mod hårtab.</p>
            <p><strong>Indsprøjtning er noget andet.</strong> GHK-Cu er ikke godkendt til det. Den amerikanske lægemiddelmyndighed FDA skriver, at stoffet kan udløse en reaktion i immunforsvaret, når det sprøjtes ind, og at der kun er få data om sikkerheden hos mennesker.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Læs videre</h2></div>
          <div className="pillrow" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link className="btn" href="/bivirkninger-wegovy-ozempic">Bivirkninger ved Wegovy og Ozempic</Link>
            <Link className="btn" href="/peptider/tirzepatid">Tirzepatid</Link>
            <Link className="btn" href="/minoxidil-finasterid">Minoxidil og finasterid</Link>
            <Link className="btn" href="/peptider/ghk-cu">GHK-Cu</Link>
          </div>
        </section>

        <section id="kilder" className="stack" style={{ gap: 8 }}>
          <h2 style={{ fontSize: 24 }}>Kilder</h2>
          <a className="src small" href={src.wegovy}>EMA: produktresumé og indlægsseddel for Wegovy (PDF)</a>
          <a className="src small" href={src.surmount}>ClinicalTrials.gov: bivirkninger i SURMOUNT-1 med tirzepatid</a>
          <a className="src small" href={src.meta}>Diabetes Research and Clinical Practice, 2026: samlet analyse af hårtab</a>
          <a className="src small" href={src.review}>Science Progress, 2026: gennemgang af hårtab og vægttabsmedicin</a>
          <a className="src small" href={src.comment}>Dermatology and Therapy, 2026: mulige årsager til hårtabet</a>
          <a className="src small" href={src.ghk}>Pharmaceutics, 2026: gennemgang af GHK-Cu</a>
          <a className="src small" href={src.scalp}>JAAD International, 2025: kobberpeptider og to lægemidler i hovedbunden</a>
          <a className="src small" href={src.penta}>Journal of Cosmetic Dermatology, 2016: peptidet GPIGS</a>
          <a className="src small" href={src.cochrane}>Cochrane, 2016: arveligt hårtab hos kvinder</a>
          <a className="src small" href={src.meno}>American Journal of Clinical Dermatology, 2026: overgangsalder og hud</a>
          <a className="src small" href={src.horm}>Climacteric, 2026: hormoner og hårtab hos kvinder</a>
          <a className="src small" href={src.te}>Journal of Dermatological Science, 2021: telogent effluvium</a>
          <a className="src small" href={src.areata}>Cochrane, 2023: pletvis hårtab</a>
          <a className="src small" href={src.fda}>FDA: stoffer med betydelige sikkerhedsrisici</a>
          <p className="small muted">Forsøgene med Wegovy og Mounjaro er betalt af producenterne. Sidst opdateret 29. december 2026. Siden kan ikke erstatte indlægssedlen eller lægens råd.</p>
        </section>
      </main>
    </>
  );
}
