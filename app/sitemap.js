import { site } from '../site.config.mjs';
import { allNews, allPeptides } from '../lib/content';

export default function sitemap() {
  const fixed = ['', '/nyheder', '/peptider', '/lovlighed', '/om'].map((p) => ({ url: site.url + p }));
  const news = allNews().map((n) => ({ url: `${site.url}/nyheder/${n.slug}`, lastModified: n.date }));
  const peptides = allPeptides().map((p) => ({ url: `${site.url}/peptider/${p.slug}`, lastModified: p.updated }));
  return [...fixed, ...news, ...peptides];
}
