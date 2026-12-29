import { site } from '../../site.config.mjs';
import { allNews } from '../../lib/content';

export const dynamic = 'force-static';

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

// Nyhederne som RSS. Nyhedsbrevet henter nye artikler herfra. `nyhedsbrev: false` i en artikel holder den ude.
export function GET() {
  const items = allNews().filter((n) => n.nyhedsbrev !== false).slice(0, 20).map((n) => {
    const url = `${site.url}/nyheder/${n.slug}`;
    return `<item><title>${esc(n.title)}</title><link>${esc(url)}</link><guid isPermaLink="true">${esc(url)}</guid><pubDate>${new Date(`${n.date}T06:00:00Z`).toUTCString()}</pubDate><category>${esc(n.tag)}</category><description>${esc(`${n.teaser} Kilde: ${n.source?.name}.`)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.description)}</description><language>da</language><atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
