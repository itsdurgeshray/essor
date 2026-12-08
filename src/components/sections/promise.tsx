import Image from 'next/image';
import { photos } from '@/lib/photos';
import { ShieldCheck, Users, SlidersHorizontal, Target } from 'lucide-react';
import { promise } from '@/content/site';
import { Cta } from '@/components/essor/cta';

const ICONS = { users: Users, sliders: SlidersHorizontal, target: Target } as const;

export function Promise() {
  return (
    <section className="promise">
      <div className="promise-frame">
        <Image src={photos.sky} placeholder="blur" alt="Open meadow under a wide sky with a small modern house" fill quality={75} sizes="100vw" data-parallax />
        <div className="promise-copy">
          <span className="chip chip-glass" data-in><ShieldCheck className="ic" strokeWidth={1.6} />{promise.chip}</span>
          <h2 className="h2" data-in>{promise.title[0]}<br />{promise.title[1]}</h2>
          <p data-in>{promise.text}</p>
          <div data-in><Cta href="#qualify" glyph="dots">{promise.cta}</Cta></div>
        </div>
        <div className="promise-panel" data-in>
          {promise.facts.map((f) => {
            const Icon = ICONS[f.icon as keyof typeof ICONS];
            return <div key={f.title}><Icon className="ic" strokeWidth={1.6} /><b>{f.title}</b><span>{f.text}</span></div>;
          })}
        </div>
      </div>
    </section>
  );
}
