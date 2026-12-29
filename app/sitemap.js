import { site } from '../site.config.mjs';
import { allNews, allPeptides, allPodcasts, allVideos } from '../lib/content';

export default function sitemap() {
  const fixed = ['', '/hvad-er-peptider', '/bivirkninger-wegovy-ozempic', '/haartab', '/minoxidil-finasterid', '/nyheder', '/peptider', '/lovlighed', '/om'].map((p) => ({ url: site.url + p }));
  const news = allNews().map((n) => ({ url: `${site.url}/nyheder/${n.slug}`, lastModified: n.date }));
  const peptides = allPeptides().map((p) => ({ url: `${site.url}/peptider/${p.slug}`, lastModified: p.updated }));
  const videos = allVideos().length > 0 ? [{ url: `${site.url}/videoer` }] : [];
  const podcasts = allPodcasts().length > 0 ? [{ url: `${site.url}/podcasts` }] : [];
  return [...fixed, ...videos, ...podcasts, ...news, ...peptides];
}
