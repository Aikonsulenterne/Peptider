import Link from 'next/link';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Minoxidil, finasterid og peptider mod hårtab',
  description: 'Høje tindinger eller skaldethed? Se, hvad forsøgene viser om minoxidil, finasterid og peptider, og hvilke bivirkninger finasterid kan give.',
};

const src = {
  cochrane: 'https://pubmed.ncbi.nlm.nih.gov/27225981/',
  meta: 'https://pubmed.ncbi.nlm.nih.gov/28396101/',
  minox: 'https://pubmed.ncbi.nlm.nih.gov/12196747/',
  fin: 'https://pubmed.ncbi.nlm.nih.gov/9777765/',
  finWomen: 'https://pubmed.ncbi.nlm.nih.gov/11050579/',
  male: 'https://pubmed.ncbi.nlm.nih.gov/25905192/',
  dkma: 'https://laegemiddelstyrelsen.dk/da/nyheder/2025/oeget-information-om-risikoen-for-selvmordstanker-ved-laegemidler-mod-haartab-og-forstoerret-prostata/',
  dhpc: 'https://laegemiddelstyrelsen.dk/da/nyheder/2025/finasterid-og-dutasterid-nye-tiltag-skal-minimere-risikoen-for-selvmordstanker/',
  obs: 'https://pubmed.ncbi.nlm.nih.gov/42890027/',
  preg: 'https://pubmed.ncbi.nlm.nih.gov/20442354/',
  report: 'https://pubmed.ncbi.nlm.nih.gov/25830296/',
  infants: 'https://pubmed.ncbi.nlm.nih.gov/32844481/',
  baby: 'https://pubmed.ncbi.nlm.nih.gov/24915767/',
  scalp: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11992372/',
  penta: 'https://pubmed.ncbi.nlm.nih.gov/27030543/',
};
const h3 = { marginTop: 28 };

export default function Behandling() {
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Minoxidil, finasterid <span className="it">og peptider mod hårtab</span></h1>

        <section className="block green">
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">Minoxidil og finasterid er testet mod arveligt hårtab i store forsøg og virkede bedre end placebo. Finasterid er kun til mænd og kan give alvorlige bivirkninger. Peptider er langt dårligere undersøgt.</p>
        </section>

        <nav className="jump" style={{ margin: '-10px -24px' }} aria-label="På denne side">
          <a href="#paastande">Påstande</a><a href="#forskning">Forskning</a><a href="#risiko">Bivirkninger</a><a href="#kilder">Kilder</a>
        </nav>

        <section id="paastande" className="block lilac">
          <div className="qhead"><h2>Hvad påstås?</h2></div>
          <div className="prose">
            <p>Minoxidil og finasterid omtales som de to midler, der kan bremse hårtab. Peptider som GHK-Cu bliver nævnt som et mildere alternativ. Minoxidil og finasterid er ikke selv peptider. Vi har dem med, så du kan se forskellen på, hvor godt midlerne er undersøgt.</p>
          </div>
        </section>

        <section id="forskning" className="block yellow">
          <div className="qhead"><h2>Hvad siger forskningen?</h2></div>
          <div className="prose">
            <h3 style={{ marginTop: 12 }}>Høje tindinger og skaldethed: hvad er det?</h3>
            <p>Hos mænd skyldes det oftest arveligt hårtab. Det begynder typisk ved tindingerne, på issen eller foran, og 30 til 50 % af alle mænd har det, når de er 50 år. Hårsækkene skrumper lidt efter lidt, så hårene bliver kortere og tyndere. Til sidst kan tabet formentlig ikke vendes.</p>

            <h3 style={h3}>Virker minoxidil?</h3>
            <p>Forsøgene viser, at minoxidil på hovedbunden kan give mere hår ved arveligt hårtab. Det gælder både kvinder og mænd, men langt fra alle får et tydeligt resultat.</p>
            <ul>
              <li><strong>Kvinder:</strong> Cochrane samlede seks forsøg. 26 % af kvinderne oplevede en moderat til tydelig genvækst med minoxidil. Med placebo, altså et middel uden aktivt stof, var det 14 %.</li>
              <li><strong>Mænd:</strong> I et forsøg med 393 mænd gav minoxidil flere hår end placebo efter 48 uger.</li>
            </ul>

            <h3 style={h3}>Virker finasterid?</h3>
            <p><strong>Hos mænd:</strong> Ja, det viser to forsøg med 1.553 mænd mellem 18 og 41 år. Efter to år havde de, der fik finasterid, 138 flere hår end placebogruppen på et område af issen på størrelse med en tyvekrone. Fra start var der i gennemsnit 876 hår på området.</p>
            <p><strong>Hos kvinder efter overgangsalderen:</strong> Nej. I et forsøg med 137 kvinder var der ingen forskel på finasterid og placebo efter et år. I Danmark er finasterid mod hårtab til mænd.</p>
            <p>Flere danske mænd er begyndt at bruge det. I 2020 fik 2.680 personer finasterid i den styrke, der bruges mod hårtab. I 2024 var tallet 6.510.</p>

            <h3 style={h3}>Virker peptider?</h3>
            <p>Det ved man ikke. Vi har ikke fundet et forsøg, der sammenligner GHK-Cu med minoxidil eller finasterid. De forsøg, vi har fundet med peptider i hovedbunden, havde 7 og 22 deltagere. I det mindste af dem fik mændene også minoxidil og et stof, der ligner finasterid, så man kan ikke se, om peptidet gjorde en forskel.</p>
            <p>Se forsøgene på siden om <Link href="/haartab">hårtab og peptider</Link>.</p>
          </div>
        </section>

        <section id="risiko" className="block pink">
          <div className="qhead"><h2>Hvad er risikoen?</h2></div>
          <div className="prose">
            <h3 style={{ marginTop: 12 }}>Bivirkninger ved finasterid</h3>
            <p><strong>Depression og selvmordstanker.</strong> EU&apos;s lægemiddelmyndighed har slået fast, at selvmordstanker er en bivirkning ved finasterid-tabletter. Ingen ved, hvor ofte det sker. Lægemiddelstyrelsen råder til, at man stopper behandlingen og søger læge, hvis man bliver nedtrykt, deprimeret eller får selvmordstanker.</p>
            <p>En samlet analyse fra 2026 fandt ikke en sikker sammenhæng, når man ser på store grupper af patienter. Analysen omfattede både mænd med hårtab og mænd med forstørret prostata. Myndighedernes advarsel gælder stadig.</p>
            <p><strong>Problemer med sexlivet.</strong> Nedsat sexlyst og problemer med at få rejsning er kendte bivirkninger. De kan også påvirke humøret. Kontakt lægen, hvis du får dem.</p>
            <p><strong>Graviditet.</strong> Finasterid må ikke bruges af gravide, fordi det kan skade fosteret.</p>
            <p><strong>Forsøgene fortæller ikke alt.</strong> Forskere gennemgik i 2015 34 forsøg med finasterid mod hårtab. Ingen af dem havde beskrevet bivirkningerne godt nok.</p>

            <h3 style={h3}>Bivirkninger ved minoxidil</h3>
            <p><strong>Kløe og irritation</strong> i hovedbunden forekommer.</p>
            <p><strong>Pas på med små børn.</strong> Der er beskrevet enkelte tilfælde, hvor spædbørn fik kraftig hårvækst på kroppen, efter at de havde haft hudkontakt med en voksen, der brugte minoxidil. Hos et af børnene var hårene væk igen, fire måneder efter at kontakten stoppede. Enkelte tilfælde viser ikke i sig selv årsagen.</p>

            <h3 style={h3}>Hvornår skal du til læge?</h3>
            <p>Tal med lægen, hvis håret falder af pludseligt eller i pletter, eller hvis du ikke ved, hvorfor du taber det. Minoxidil og finasterid er undersøgt mod arveligt hårtab, og der findes flere andre slags.</p>
            <p>Har du selvmordstanker, så søg hjælp med det samme. Ring 112, hvis det er akut.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Læs videre</h2></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link className="btn" href="/haartab">Hårtab og vægttabsmedicin</Link>
            <Link className="btn" href="/peptider/ghk-cu">GHK-Cu</Link>
          </div>
        </section>

        <section id="kilder" className="stack" style={{ gap: 8 }}>
          <h2 style={{ fontSize: 24 }}>Kilder</h2>
          <a className="src small" href={src.cochrane}>Cochrane, 2016: behandling af arveligt hårtab hos kvinder</a>
          <a className="src small" href={src.meta}>Journal of the American Academy of Dermatology, 2017: samlet analyse af behandlinger</a>
          <a className="src small" href={src.minox}>Journal of the American Academy of Dermatology, 2002: minoxidil hos mænd</a>
          <a className="src small" href={src.fin}>Journal of the American Academy of Dermatology, 1998: finasterid hos mænd</a>
          <a className="src small" href={src.finWomen}>Journal of the American Academy of Dermatology, 2000: finasterid hos kvinder</a>
          <a className="src small" href={src.male}>Endotext: arveligt hårtab hos mænd</a>
          <a className="src small" href={src.dkma}>Lægemiddelstyrelsen, 2025: selvmordstanker og forbrug af finasterid</a>
          <a className="src small" href={src.dhpc}>Lægemiddelstyrelsen, 2025: brev til læger om finasterid</a>
          <a className="src small" href={src.obs}>Frontiers in Urology, 2026: finasterid og psykiske bivirkninger</a>
          <a className="src small" href={src.report}>JAMA Dermatology, 2015: bivirkninger i forsøg med finasterid</a>
          <a className="src small" href={src.preg}>Annals of Pharmacotherapy, 2010: finasterid, kvinder og graviditet</a>
          <a className="src small" href={src.infants}>Dermatologic Therapy, 2020: tre spædbørn og minoxidil</a>
          <a className="src small" href={src.baby}>Pediatric Dermatology, 2014: et spædbarn og minoxidil</a>
          <a className="src small" href={src.scalp}>JAAD International, 2025: kobberpeptider og to lægemidler i hovedbunden</a>
          <a className="src small" href={src.penta}>Journal of Cosmetic Dermatology, 2016: peptidet GPIGS</a>
          <p className="small muted">Sidst opdateret 29. december 2026. Siden kan ikke erstatte indlægssedlen eller lægens råd.</p>
        </section>
      </main>
    </>
  );
}
