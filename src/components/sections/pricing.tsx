import Image from 'next/image';
import { CompareMobile } from './compare-mobile';
import { Compare } from './compare';
import { Target } from 'lucide-react';
import { pricing } from '@/content/site';
import { Cta } from '@/components/essor/cta';
import { Glyph } from '@/components/essor/glyph';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function Pricing() {
  const plans = pricing.plans;
  return (
    <section className="py-[120px] max-md:py-[80px]" id="pricing">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="h2" data-in>{pricing.title}<br /><span className="mute">{pricing.mute}</span></h2>
          <p className="max-w-[34ch] text-[15px] leading-[1.6] text-mute" data-in>{pricing.note}</p>
        </header>

        {/* plan cards */}
        <div className="grid grid-cols-3 items-stretch gap-3 max-lg:grid-cols-1 max-md:-mx-[var(--gut)] max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-[var(--gut)] max-md:overflow-x-auto max-md:px-[var(--gut)] max-md:pt-1 max-md:pb-2 max-md:[scrollbar-width:none]" data-in>
          {plans.map((p) => {
            const dark = !!p.featured;
            return (
              <Card key={p.id} className={cn('relative isolate gap-0 overflow-hidden rounded-[24px] p-0 py-0 text-[15px] shadow-none max-md:w-[86vw] max-md:shrink-0 max-md:snap-start', dark ? 'text-white ring-0 lg:-my-3' : 'bg-paper text-ink ring-1 ring-ink/[.08]')}>
                {dark && (
                  <>
                    <Image src="/photo/lake.jpg" alt="" fill quality={90} sizes="(max-width: 1024px) 100vw, 440px" className="-z-10 object-cover" />
                    <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,16,.55)_0%,rgba(18,18,16,.82)_45%,rgba(18,18,16,.92)_100%)]" />
                  </>
                )}
                <div className={cn('p-8 max-md:p-6', dark && 'lg:pt-11')}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={cn('grid size-10 place-items-center rounded-[11px]', dark ? 'bg-white text-ink' : 'bg-ink text-white')}><Glyph name={p.icon} className="size-[18px]" /></span>
                      <h3 className="text-[22px] font-medium tracking-[-0.03em]">{p.name}</h3>
                    </div>
                    {dark && <Badge className="h-7 rounded-full bg-white px-3 text-[12px] font-medium text-ink">Built to scale</Badge>}
                  </div>
                  <p className={cn('mt-2 text-[14px]', dark ? 'text-white/65' : 'text-mute')}>{p.for}</p>

                  <div className="mt-8 flex items-baseline gap-2">
                    <span className="text-[52px] font-normal leading-none tracking-[-0.05em] max-md:text-[44px]">{p.price}</span>
                    <span className={cn('text-[14px]', dark ? 'text-white/60' : 'text-mute')}>/ month</span>
                  </div>

                  <div className={cn('mt-6 flex gap-3 rounded-[14px] p-4', dark ? 'bg-white/[.08] ring-1 ring-white/10 backdrop-blur-md' : 'bg-white ring-1 ring-ink/[.06]')}>
                    <Target className={cn('mt-0.5 size-4 shrink-0', dark ? 'text-mint' : 'text-ok')} strokeWidth={1.8} />
                    <p className={cn('text-[14px] leading-[1.5]', dark ? 'text-white/90' : 'text-ink-2')}>{p.outcome}</p>
                  </div>

                  <Cta href="#qualify" invert={dark} className="mt-6 w-full">Check if your firm qualifies</Cta>
                </div>

                <ul className={cn('grid gap-3.5 border-t px-8 pt-7 pb-8 max-md:px-6', dark ? 'border-white/10' : 'border-ink/[.07]')}>
                  {p.highlights.map(([icon, text]) => (
                    <li key={text} className="flex items-center gap-3 text-[14px] leading-[1.4]">
                      <span className={cn('grid size-7 shrink-0 place-items-center rounded-[8px]', dark ? 'bg-white/10 text-white' : 'bg-white text-ink ring-1 ring-ink/[.07]')}><Glyph name={icon} className="size-[15px]" /></span>
                      <span className={dark ? 'text-white/90' : 'text-ink-2'}>{text}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        <p className="mt-4 hidden items-center gap-2 font-mono text-[11px] text-mute max-md:flex"><span className="h-px w-6 bg-ink/30" />Swipe to see all three plans</p>

        <Compare />
        <div className="md:hidden">
          <CompareMobile />
        </div>
      </div>
    </section>
  );
}
