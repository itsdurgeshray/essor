import Image from 'next/image';
import { nav } from '@/content/site';
import { Cta } from '@/components/essor/cta';

export function Nav() {
  return (
    <header className="nav" data-nav>
      <div className="nav-in">
        <a href="#top" className="nav-logo" aria-label="Essor home">
          <Image src="/brand/essor-h-ink.svg" alt="Essor" width={112} height={26} loading="eager" unoptimized />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <Cta href="#qualify" size="sm">Check eligibility</Cta>
      </div>
    </header>
  );
}
