import { site } from '../../site.config.mjs';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Om os',
  description: `Sådan arbejder vi på ${site.name}. Læs, hvordan vi tjekker vores artikler, og hvordan vi tjener penge.`,
};

export default function Om() {
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Om <span className="it">{site.name}</span></h1>
        <section className="grid2">
          <div className="block lilac"><h2 className="h-lg">{site.vision}</h2></div>
          <div className="block yellow"><h2 className="h-lg">{site.mission}</h2></div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Sådan arbejder vi</h2></div>
          <div className="prose">
            <p>Du har set påstanden i en video. Nu hører du den igen i omklædningsrummet. Men hvor kommer den egentlig fra? Hos {site.name} undersøger vi sagen ved at stille tre spørgsmål. Hvad påstås? Hvad siger forskningen? Hvad er risikoen? På siderne om de enkelte peptider spørger vi også, hvad folk selv oplever.</p>
            <p>Vi skriver nyhederne med hjælp fra AI. Øverst i hver artikel kan du se, hvilken kilde vi har brugt, og følge linket til den. Inden vi udgiver artiklen, tjekker vi den op mod kilden.</p>
            <p>Vi giver ingen råd om dosering og linker ikke til forhandlere af peptider.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Sådan tjener vi penge</h2></div>
          <div className="prose">
            <p>Vi sælger ikke peptider, og vi får ikke penge for at omtale dem. Bruger vi reklamelinks til lovlige produkter som hudpleje, står der tydeligt »Reklame« på siden.</p>
          </div>
        </section>

        {site.responsible && (
          <section className="block sand">
            <div className="qhead"><h2>Hvem står bag?</h2></div>
            <div className="prose">
              <p>{site.responsible} er ansvarlig for {site.name}. Læs også, <a href="/privatliv">hvordan vi passer på dine oplysninger</a>.</p>
            </div>
          </section>
        )}

        {site.contactEmail && (
        <section className="block sand">
          <div className="qhead"><h2>Fandt du en fejl?</h2></div>
          <div className="prose">
            <p>Skriv til os på <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. Så retter vi fejlen og fortæller, hvad vi har ændret.</p>
          </div>
        </section>
        )}
      </main>
    </>
  );
}
