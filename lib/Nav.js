'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// På mobil ligger menuen bag én knap. På større skærme er den altid åben.
export default function Nav({ items }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="hovedmenu" onClick={() => setOpen(!open)}>
        {open ? 'Luk' : 'Menu'}
      </button>
      <nav id="hovedmenu" className={open ? 'nav open' : 'nav'} aria-label="Hovedmenu" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            className={i.hot ? 'hot' : undefined}
            aria-current={path === i.href ? 'page' : path.startsWith(i.href + '/') ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {i.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
