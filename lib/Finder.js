'use client';
import { useState } from 'react';
import Link from 'next/link';
import Evidence from './Evidence';

const plain = (s) => s.toLowerCase().replace(/[\s-]/g, '');

export default function Finder({ items }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('');
  const topics = [...new Set(items.map((p) => p.topic))].sort((a, b) => a.localeCompare(b, 'da'));
  const needle = plain(q);
  const hits = items.filter(
    (p) => (!topic || p.topic === topic) && (!needle || [p.name, p.topic, ...p.aliases].some((s) => plain(s).includes(needle))),
  );
  const reset = () => { setQ(''); setTopic(''); };
  return (
    <div className="finder">
      <div className="finder-top" role="search">
        <label htmlFor="find">Søg på et peptid eller et navn, du har hørt</label>
        <input id="find" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Fx Ozempic eller BPC-157" autoComplete="off" />
        <div className="filters" role="group" aria-label="Omtales for">
          <span className="small">Omtales for:</span>
          <button type="button" aria-pressed={!topic} onClick={() => setTopic('')}>Alle</button>
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? '' : t)}>{t}</button>
          ))}
        </div>
      </div>
      <p className="small muted" role="status">
        {hits.length === 1 ? '1 peptid' : `${hits.length} peptider`}. Søjlerne viser, hvor godt stoffet er undersøgt. De viser ikke, om det virker eller er sikkert.
      </p>
      {hits.length > 0 ? (
        <ul className="pgrid">
          {hits.map((p) => (
            <li key={p.slug}>
              <Link href={`/peptider/${p.slug}`} className="pcard pop">
                <span className="pcard-top"><b>{p.name}</b><span className={`chip ${p.status.tone}`}>{p.status.label}</span></span>
                <span className="t">{p.teaser}</span>
                <Evidence level={p.evidence} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="block sand">
          <h3>Det har vi ikke skrevet om endnu</h3>
          <p>Prøv en anden stavemåde, eller se alle de peptider, vi har gennemgået.</p>
          <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={reset}>Vis alle</button>
        </div>
      )}
    </div>
  );
}
