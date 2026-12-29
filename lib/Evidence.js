import { evidenceLevels } from '../site.config.mjs';

export default function Evidence({ level }) {
  const e = evidenceLevels[level];
  if (!e) return null;
  return (
    <span className="ev">
      <span className="ev-bars" aria-hidden="true">
        {[1, 2, 3].map((n) => <i key={n} className={n <= level ? 'on' : undefined} />)}
      </span>
      <span>{e.label}</span>
    </span>
  );
}
