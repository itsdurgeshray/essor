import Image from 'next/image';
import { photos } from '@/lib/photos';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { footer, tagline, sources } from '@/content/site';
import { Cta } from '@/components/essor/cta';
import { Brand } from '@/components/essor/icons';
import { EssorTail } from '@/components/essor/essor-tail';

export function Footer() {
  return (
    <footer className="px-3 pt-3 pb-3 max-md:px-2 max-md:pb-2">
      <div className="relative isolate overflow-hidden rounded-[26px] bg-ink text-white max-md:rounded-[20px]">
        <Image src={photos.lake} placeholder="blur" alt="" fill quality={75} sizes="100vw" className="-z-10 object-cover opacity-90" data-parallax />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,16,.35)_0%,rgba(18,18,16,.72)_42%,rgba(12,12,11,.96)_100%)]" />

        <div className="wrap">
          {/* CTA */}
          <div className="flex items-end justify-between gap-10 pt-[140px] pb-20 max-md:flex-col max-md:items-start max-md:gap-7 max-md:pt-24 max-md:pb-14">
            <div data-in>
              <span className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/85 ring-1 ring-white/15 backdrop-blur-md"><span className="live" />{tagline}</span>
              <h2 className="h2 max-w-[17ch] font-normal text-white">{footer.title}</h2>
              <p className="mt-4 text-[17px] text-white/70 max-md:text-[15px]">{footer.sub}</p>
            </div>
            <div data-in className="shrink-0 max-md:w-full"><Cta href="#qualify" size="lg" glyph="dots" invert className="max-md:w-full">{footer.cta}</Cta></div>
          </div>

          {/* links */}
          <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr] gap-10 border-t border-white/12 pt-12 pb-16 max-lg:grid-cols-2 max-md:grid-cols-2 max-md:gap-x-6 max-md:gap-y-10 max-md:pt-10 max-md:pb-12">
            <div className="max-lg:col-span-2">
              <p className="max-w-[30ch] text-[15px] leading-[1.6] text-white/70">Growth partner for architecture, interior design and real estate firms.</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {sources.items.map((s) => (
                  <span key={s.label} title={s.label} className="grid size-9 place-items-center rounded-[10px] bg-white/[.92]"><Brand name={s.icon} className="size-[17px]" /></span>
                ))}
              </div>
            </div>
            {footer.cols.map((c, ci) => (
              <nav key={c.k} aria-label={c.k} className={ci === 1 ? 'max-md:order-last max-md:col-span-2' : undefined}>
                <span className="font-mono text-[12px] text-white/45">{c.k}</span>
                <ul className="mt-4 grid gap-2.5">
                  {c.links.map(([h, l]) => (
                    <li key={l}><a href={h} className="group/fl inline-flex items-center gap-1.5 text-[15px] text-white/80 transition-colors hover:text-white">{l}<ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover/fl:translate-x-0 group-hover/fl:opacity-100" strokeWidth={1.8} /></a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* the mark, its two tails running out to the right edge */}
        <EssorTail />

        <div className="wrap">
          <div className="mt-10 flex items-center justify-between gap-6 border-t border-white/12 py-6 text-[13px] text-white/50 max-md:mt-7 max-md:flex-col max-md:items-start max-md:gap-3">
            <span>{footer.legal}</span>
            <span className="text-white/70">{tagline}</span>
            <a href="#top" className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">Back to top<span className="grid size-7 place-items-center rounded-full ring-1 ring-white/25"><ArrowUp className="size-3.5" strokeWidth={1.8} /></span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Dock() {
  return (
    <a href="#qualify" className="dock group/button" data-dock>
      <span className="live" />
      <span>Check if your firm qualifies</span>
      <span className="btn-sq grid place-items-center rounded-[8px]">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </span>
    </a>
  );
}
