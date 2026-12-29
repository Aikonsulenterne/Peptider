import './globals.css';
import { site } from '../site.config.mjs';
import { Footer } from '../lib/ui';

export const metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: './', types: { 'application/rss+xml': '/feed.xml' } },
  title: { default: `${site.name} – ${site.tagline}`, template: `%s – ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: 'da_DK', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Fraunces:ital,opsz,wght@1,9..144,500&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <a href="#indhold-top" className="skip">Gå til indholdet</a>
        <div id="indhold-top">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
