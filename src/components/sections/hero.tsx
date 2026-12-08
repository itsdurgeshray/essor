import Image from 'next/image';
import { photos } from '@/lib/photos';
import { Clock } from 'lucide-react';
import { hero } from '@/content/site';
import { Brand } from '@/components/essor/icons';
import { Cta, GlassLink } from '@/components/essor/cta';
import { HeroCanvas } from './hero-canvas';

export function Hero() {
  const p = hero.panel;
  return (
    <section className="hero" data-hero>
      <div className="hero-frame">
        <Image className="hero-img" src={photos.hero} placeholder="blur" alt="Modern stone villa in misty green hills" fill preload fetchPriority="high" quality={90} sizes="100vw" />
        <HeroCanvas />
        <div className="hero-shade" />

        <div className="hero-copy">
          <p className="chip chip-glass" data-in><span className="live" />{hero.chip}</p>
          <h1 className="h1" data-in>{hero.title}</h1>
          <p className="hero-sub" data-in>{hero.sub}</p>
          <div className="hero-cta" data-in>
            <Cta href="#qualify" size="lg" glyph="dots">{hero.primary}</Cta>
            <GlassLink href="#results" size="lg" className="max-md:hidden">{hero.secondary}</GlassLink>
          </div>
          <p className="hero-note" data-in><Clock className="ic" strokeWidth={1.6} />{hero.note}</p>
        </div>

        <aside className="hero-panel" data-in aria-label="Featured case study">
          <div className="hp-main">
            <div className="hp-head"><span className="mono">{p.label}</span><span>{p.firm}</span></div>
            <div className="hp-stats">
              {p.stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
            </div>
          </div>
          <div className="hp-ranks">
            <span className="mono hp-k">Ranked</span>
            {p.ranks.map((r, i) => (
              <div className="rk" key={i}><Brand name={r.icon} /><span><b>{r.rank}</b> {r.text}</span></div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
