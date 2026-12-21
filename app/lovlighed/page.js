import Link from 'next/link';
import { Header } from '../../lib/ui';

export const metadata = {
  title: 'Er peptider lovlige i Danmark?',
  description: 'Hvilke peptider er godkendt som medicin i Danmark? Hvilke regnes for doping, og hvilke er ikke godkendt til brug hos mennesker?',
};

export default function Lovlighed() {
  return (
    <>
      <Header />
      <main className="wrap narrow stack" style={{ gap: 28, paddingTop: 24 }}>
        <h1 className="h-xl">Er peptider <span className="it">lovlige</span> i Danmark?</h1>
        <p className="muted" style={{ fontSize: 22, lineHeight: 1.5 }}>
          Det kommer an på, hvilket peptid du spørger om. Nogle peptider kan du få på recept. Andre regnes for doping. Mange af dem, der sælges på nettet, er slet ikke godkendt til brug hos mennesker.
        </p>

        <section className="block yellow">
          <div className="qhead"><h2>Godkendt medicin på recept</h2></div>
          <div className="prose">
            <p>Semaglutid er det aktive stof i Wegovy og Ozempic. Begge lægemidler er godkendt og kræver en recept fra lægen. De skal købes på et apotek.</p>
            <p>Det er forbudt at reklamere for receptpligtig medicin over for offentligheden. <a href="https://danskelove.dk/l%C3%A6gemiddelloven/66">Lægemiddelloven § 66</a></p>
          </div>
        </section>

        <section className="block pink">
          <div className="qhead"><h2>Ikke godkendt til mennesker</h2></div>
          <div className="prose">
            <p>BPC-157, AOD-9604, GHK-Cu, SLU-PP-332, MOTS-c og TB-500 er eksempler på stoffer, der ikke er godkendt til brug hos mennesker. <a href="https://www.antidoping.dk/undervisning/dopingstoffer-og-metoder/peptider">Anti Doping Danmark</a></p>
            <p>Nogle produkter på nettet og på sociale medier lover at få dig til at præstere bedre. Lægemiddelstyrelsen fraråder at købe dem. Du kan ikke være sikker på, hvad de indeholder, om indholdet er rent, eller om produkterne er sikre at bruge.</p>
            <p>Det er forbudt at reklamere for lægemidler, der ikke må sælges i Danmark. <a href="https://www.retsinformation.dk/eli/lta/2021/849/pdf">Reklamebekendtgørelsen § 3</a></p>
          </div>
        </section>

        <section className="block lilac">
          <div className="qhead"><h2>Doping</h2></div>
          <div className="prose">
            <p>Ifølge Anti Doping Danmark er ipamorelin/CJC-1295, pralmorelin og sermorelin klassificeret som dopingstoffer.</p>
          </div>
        </section>

        <section className="block sand">
          <div className="qhead"><h2>Hudpleje med peptider</h2></div>
          <div className="prose">
            <p>Du kan lovligt købe cremer og serummer med peptider i almindelige butikker. De hører under reglerne for kosmetik. Producenter og forhandlere må ikke tillægge produkterne egenskaber, de ikke har.</p>
          </div>
        </section>

        <p className="small muted">Her får du et overblik over reglerne. Siden kan ikke erstatte juridisk rådgivning. Er du i tvivl om, hvorvidt et bestemt produkt er et lægemiddel, er det Lægemiddelstyrelsen, der afgør det.</p>
        <Link href="/peptider" className="btn big" style={{ alignSelf: 'flex-start' }}>Se alle peptider</Link>
      </main>
    </>
  );
}
