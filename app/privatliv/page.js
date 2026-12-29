import { notFound } from 'next/navigation';
import { site } from '../../site.config.mjs';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Privatliv og cookies',
  description: `Se, hvilke oplysninger ${site.name} får om dig, hvad de bruges til, og hvordan du får dem slettet.`,
};

export default function Privatliv() {
  if (!site.responsible) notFound();
  const mail = <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Dine <span className="it">oplysninger</span></h1>

        <section className="block green">
          <span className="tag yellow" style={{ color: 'var(--ink)' }}>Det korte svar</span>
          <p className="short">Du kan læse alt på {site.name} uden at oprette dig. Vi bruger ikke cookies og følger ikke med i, hvad du læser.</p>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Hvem har ansvaret?</h2></div>
          <div className="prose">
            <p>{site.responsible} er ansvarlig for {site.name} og for de oplysninger, vi får om dig. Skriv til {mail}, hvis du har spørgsmål.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Når du læser med</h2></div>
          <div className="prose">
            <p>Siden ligger hos firmaet Vercel, og skrifttyperne hentes fra Google. For at kunne vise dig siden får begge din IP-adresse og tekniske oplysninger om din browser. Vi bruger dem ikke til at finde ud af, hvem du er. Begge firmaer er amerikanske, så oplysningerne kan blive behandlet i USA.</p>
          </div>
        </section>

        <section id="cookies" className="block sand">
          <div className="qhead"><h2>Cookies</h2></div>
          <div className="prose">
            <p>Vi sætter ingen cookies og gemmer heller ikke andet i din browser. Derfor møder du ikke en boks, hvor du skal sige ja eller nej.</p>
            <p>Vi linker til blandt andre YouTube og Spotify. Klikker du på et link, er det deres regler for cookies, der gælder.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Når du skriver til os</h2></div>
          <div className="prose">
            <p>Vi bruger din mailadresse og det, du skriver, til at svare dig og rette fejl. Vores mail ligger hos det danske firma Simply. Vi sletter mailen, når vi ikke længere har brug for den.</p>
            <p>Lad være med at sende os oplysninger om dit helbred. Vi kan ikke rådgive dig, så spørg din læge.</p>
          </div>
        </section>

        {site.newsletterAction && (
          <section className="block sand">
            <div className="qhead"><h2>Når du får nyhedsbrevet</h2></div>
            <div className="prose">
              <p>Vi gemmer din mailadresse for at kunne sende dig nyhedsbrevet. Det gør vi kun, fordi du har sagt ja. Du kan altid sige nej igen ved at klikke på afmeld nederst i mailen.</p>
              <p>Vi sender nyhedsbrevet med MailerLite, som opbevarer adressen for os. Vi sælger den ikke og giver den ikke videre til andre, der vil sende dig reklamer.</p>
            </div>
          </section>
        )}

        <section className="block sand">
          <div className="qhead"><h2>Dine rettigheder</h2></div>
          <div className="prose">
            <p>Du kan bede om at se de oplysninger, vi har om dig, og få dem rettet eller slettet. Du kan også gøre indsigelse mod, at vi bruger dem. Skriv til {mail}.</p>
            <p>Er du utilfreds med vores svar, kan du klage til <a href="https://www.datatilsynet.dk/">Datatilsynet</a>.</p>
          </div>
        </section>

        <p className="small muted">Sidst opdateret 29. december 2026.</p>
      </main>
    </>
  );
}
