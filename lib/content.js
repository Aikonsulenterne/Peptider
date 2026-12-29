import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const root = path.join(process.cwd(), 'content');

function load(dir) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), 'utf8'));
      return { slug: f.replace(/\.md$/, ''), ...data, html: marked.parse(content) };
    });
}

// Nyeste først. Datoer skrives som "ÅÅÅÅ-MM-DD" i anførselstegn.
export function allNews() {
  return load('nyheder').sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function allPeptides() {
  return load('peptider').sort((a, b) => a.name.localeCompare(b.name, 'da'));
}

// Videoer til siden /videoer. Nyeste først.
export function allVideos() {
  return load('videoer').sort((a, b) => String(b.added).localeCompare(String(a.added)));
}

// Podcastafsnit til siden /podcasts. Danske først, derefter nyeste.
export function allPodcasts() {
  const da = (p) => (p.language === 'Dansk' ? 0 : 1);
  return load('podcasts').sort((a, b) => da(a) - da(b) || String(b.published).localeCompare(String(a.published)));
}

export function newsFor(slug) {
  return allNews().filter((n) => (n.peptides || []).includes(slug));
}

// Deler en profil eller artikel op ved hver H2, så hvert spørgsmål får sin egen farvede blok.
export function splitSections(html) {
  return html
    .split(/(?=<h2)/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const m = s.match(/^<h2[^>]*>(.*?)<\/h2>/s);
      return { title: m ? m[1] : '', body: m ? s.slice(m[0].length) : s };
    });
}

export function formatDate(d) {
  return new Date(d + 'T12:00:00').toLocaleDateString('da-DK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
