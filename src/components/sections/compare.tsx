import Image from 'next/image';
import { photos } from '@/lib/photos';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { pricing, type Cell } from '@/content/site';
import { Glyph } from '@/components/essor/glyph';
import { DotsIcon } from '@/components/essor/cta';
import { cn } from '@/lib/utils';

const rows = pricing.groups.flatMap((g) => g.rows);
const plans = pricing.plans;
const featured = plans.findIndex((p) => p.featured);

function Mark({ v, onPhoto }: { v: Cell; onPhoto?: boolean }) {
  if (v === true) return <Check className={cn('mx-auto size-[18px]', onPhoto ? 'text-white' : 'text-ink')} strokeWidth={1.9} aria-label="Included" />;
  if (v === false) return <Minus className={cn('mx-auto size-4', onPhoto ? 'text-white/40' : 'text-ink/30')} strokeWidth={1.6} aria-label="Not included" />;
  if (v === 'Add-on') return <span className={cn('text-[13.5px]', onPhoto ? 'text-white/60' : 'text-mute')}>Add-on</span>;
  return <span className={cn('text-[14.5px] leading-[1.4]', onPhoto ? 'text-white' : 'text-ink-2')}>{v as string}</span>;
}

/**
 * Desktop comparison: plain labels on the left, a soft panel behind the plan columns,
 * and the recommended plan lifted onto a photographic glass card. CSS grid with table roles.
 */
export function Compare() {
  const cols = 'grid-cols-[minmax(0,1.15fr)_repeat(3,minmax(0,1fr))]';
  return (
    <div className="mt-28 max-md:mt-20" data-in>
      <header className="mx-auto mb-14 max-w-[620px] text-center max-md:mb-8">
        <span className="inline-flex items-center gap-2.5 font-mono text-[12px] tracking-[.14em] text-mute uppercase"><DotsIcon className="size-3.5 text-ink/70" />Compare plans</span>
        <h3 className="mt-4 text-[44px] font-normal leading-[1.05] tracking-[-0.045em] text-ink max-md:text-[30px]">Side by side,<br />line by line.</h3>
        <p className="mx-auto mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-mute max-md:text-[15px]">Every plan runs the full Essor system. Higher plans add depth, speed and a closer team. {pricing.footnote}</p>
      </header>

      <div role="table" aria-label="Plan comparison" className={cn('relative grid max-md:hidden', cols)}>
        {/* soft panel behind the plan columns */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 left-[calc(100%*1.15/4.15)] rounded-[24px] bg-stone-2/70" />
        {/* the recommended column, lifted onto a photo card */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-[-14px] overflow-hidden rounded-[24px] ring-1 ring-white/20"
          style={{ left: `calc(100% * (1.15 + ${featured}) / 4.15)`, width: 'calc(100% / 4.15)' }}>
          <Image src={photos.meadow} placeholder="blur" alt="" fill quality={75} sizes="320px" className="object-cover object-[60%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,16,.62)_0%,rgba(18,18,16,.38)_45%,rgba(18,18,16,.7)_100%)] backdrop-blur-[1px]" />
        </div>

        {/* header */}
        <div role="row" className="contents">
          <div role="columnheader" className="relative px-2 pt-8 pb-10" />
          {plans.map((p, i) => {
            const on = i === featured;
            return (
              <div role="columnheader" key={p.id} className="relative flex flex-col items-center px-4 pt-8 pb-10 text-center">
                <span className={cn('flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.02em]', on ? 'text-white' : 'text-ink')}>
                  <Glyph name={p.icon} className={cn('size-[18px]', on ? 'text-white' : 'text-ink')} />{p.name}
                </span>
                <span className={cn('mt-1.5 text-[14px]', on ? 'text-white/70' : 'text-mute')}>{p.price} / month</span>
              </div>
            );
          })}
        </div>

        {/* rows */}
        {rows.map(([, label, ...vals]) => (
          <div role="row" key={label} className="contents">
            <div role="rowheader" className="relative flex min-h-[64px] items-center pr-6 text-[16px] leading-[1.4] tracking-[-0.01em] text-ink">{label}</div>
            {vals.map((v, i) => (
              <div role="cell" key={i} className="relative flex min-h-[64px] items-center justify-center px-5 text-center">
                <Mark v={v} onPhoto={i === featured} />
              </div>
            ))}
          </div>
        ))}

        {/* actions */}
        <div role="row" className="contents">
          <div role="cell" className="relative" />
          {plans.map((p, i) => {
            const on = i === featured;
            return (
              <div role="cell" key={p.id} className="relative flex justify-center px-4 pt-6 pb-8">
                <a href="#qualify" className={cn('group/c inline-flex h-11 items-center gap-2 rounded-[11px] px-4 text-[14px] transition-colors',
                  on ? 'bg-white font-medium text-ink hover:bg-white/90' : 'text-ink ring-1 ring-ink/15 hover:bg-white hover:ring-ink/30')}>
                  Choose {p.name}<ArrowRight className="size-3.5 transition-transform group-hover/c:translate-x-0.5" strokeWidth={1.8} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
