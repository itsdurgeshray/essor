import Image from 'next/image';
import { Check, ArrowUpRight } from 'lucide-react';
import { services, type BrandIcon } from '@/content/site';
import { Brand } from '@/components/essor/icons';
import { Glyph } from '@/components/essor/glyph';
import { Card } from '@/components/ui/card';

// Every card follows one recipe: icon + index, a compact "proof widget", then title and copy.
const card = 'group/svc relative gap-7 overflow-hidden rounded-[22px] bg-paper p-6 py-6 text-[15px] shadow-none ring-1 ring-ink/[.08] transition-[transform,box-shadow] duration-500 ease-essor hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-30px_rgba(18,18,17,.28)] max-md:w-[82vw] max-md:shrink-0 max-md:snap-start max-md:hover:translate-y-0';
const widget = 'flex min-h-[86px] flex-col justify-center rounded-[14px] bg-white p-3.5 ring-1 ring-ink/[.06]';
const label = 'block font-mono text-[11px] text-mute';

function Tile({ name }: { name: BrandIcon }) {
  return <span className="grid size-9 place-items-center rounded-[10px] bg-white ring-1 ring-ink/[.08]"><Brand name={name} className="size-[17px]" /></span>;
}

function Widget({ i }: { i: number }) {
  switch (i) {
    case 0: // Website
      return (
        <div className={widget}>
          <div className="flex items-center gap-2">
            <span className="flex gap-1">{[0, 1, 2].map((k) => <i key={k} className="size-1.5 rounded-full bg-ink/15" />)}</span>
            <span className="ml-1 rounded-[6px] bg-stone-2 px-2 py-0.5 text-[11px] text-mute">yourfirm.com</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-[9px]"><Image src="/photo/court.jpg" alt="" fill quality={75} sizes="48px" className="object-cover" /></div>
            <div className="min-w-0 flex-1">
              <b className="block truncate text-[14px] font-medium tracking-[-0.01em]">Homes shaped around you</b>
              <span className="block truncate text-[12px] text-mute">Portfolio, process, reviews</span>
            </div>
            <span className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[8px] bg-ink px-2.5 text-[12px] text-white">Enquire<ArrowUpRight className="size-3" strokeWidth={2} /></span>
          </div>
        </div>
      );
    case 1: // Technology
      return (
        <div className={widget}>
          <span className={label}>Connected to your workflow</span>
          <div className="mt-2.5 flex items-center gap-1.5">
            <Tile name="whatsapp" /><Tile name="hubspot" /><Tile name="analytics" /><Tile name="meta" />
            <span className="ml-auto inline-flex h-6 items-center gap-1.5 rounded-full bg-ok/10 px-2.5 text-[11px] text-ok"><span className="size-1.5 rounded-full bg-ok" />Synced</span>
          </div>
        </div>
      );
    case 2: // Performance marketing
      return (
        <div className={`${widget} !flex-row items-center justify-between`}>
          <div><span className={label}>₹85K ad spend</span><b className="text-[20px] font-medium tracking-[-0.03em]">720+ enquiries</b></div>
          <div className="flex gap-1.5"><Tile name="meta" /><Tile name="googleads" /></div>
        </div>
      );
    case 3: // SEO & AI search
      return (
        <div className={widget}>
          <span className={label}>Ranked across</span>
          <div className="mt-2.5 flex gap-1.5"><Tile name="google" /><Tile name="chatgpt" /><Tile name="gemini" /><Tile name="perplexity" /><Tile name="claude" /></div>
        </div>
      );
    case 4: // Creative & brand
      return (
        <div className={`${widget} !flex-row !justify-start items-center gap-3`}>
          <div className="flex -space-x-3">
            {['/photo/interior.jpg', '/photo/house.jpg', '/photo/tower.jpg'].map((src) => (
              <div key={src} className="relative size-12 overflow-hidden rounded-[10px] ring-2 ring-white"><Image src={src} alt="" fill quality={75} sizes="48px" className="object-cover" /></div>
            ))}
          </div>
          <div className="min-w-0">
            <span className={label}>This month</span>
            <b className="block text-[14px] font-medium tracking-[-0.01em]">Ads, reels and landing pages</b>
          </div>
        </div>
      );
    default: // Lead qualification
      return (
        <div className={widget}>
          <div className="flex items-center justify-between">
            <span className={label}>New enquiry, villa interiors</span>
            <span className="inline-flex h-6 items-center gap-1 rounded-full bg-ink px-2.5 text-[11px] text-white"><Check className="size-3" strokeWidth={2.4} />Qualified</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Budget', 'Location', 'Timeline', 'Authority'].map((t) => (
              <span key={t} className="inline-flex h-7 items-center gap-1.5 rounded-[8px] bg-stone-2 px-2 text-[12px] text-ink-2"><Check className="size-3 text-ok" strokeWidth={2.4} />{t}</span>
            ))}
          </div>
        </div>
      );
  }
}

export function Services() {
  return (
    <section className="py-[120px] max-md:py-[72px]" id="services">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="h2" data-in>{services.title}<br /><span className="mute">{services.mute}</span></h2>
          <p className="max-w-[46ch] text-[15px] leading-[1.6] text-mute max-md:text-[14.5px]" data-in>{services.lead}</p>
        </header>

        <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-2 max-md:-mx-[var(--gut)] max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-[var(--gut)] max-md:overflow-x-auto max-md:px-[var(--gut)] max-md:pb-2 max-md:[scrollbar-width:none]" data-in>
          {services.items.map((s, i) => (
            <Card key={s.title} className={card}>
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-[12px] bg-ink text-white"><Glyph name={s.icon} className="size-[18px]" /></span>
                <span className="font-mono text-[12px] text-mute">0{i + 1}</span>
              </div>
              <Widget i={i} />
              <div>
                <h3 className="text-[20px] font-medium leading-tight tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="mt-2 leading-[1.55] text-mute">{s.text}</p>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-4 hidden items-center gap-2 font-mono text-[11px] text-mute max-md:flex"><span className="h-px w-6 bg-ink/30" />Swipe through all six</p>
      </div>
    </section>
  );
}
