'use client';
import Image from 'next/image';
import { photos } from '@/lib/photos';
import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { pricing, type Cell } from '@/content/site';
import { Glyph } from '@/components/essor/glyph';
import { Cta } from '@/components/essor/cta';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const rows = pricing.groups.flatMap((g) => g.rows);

/** Mobile comparison in the same language as desktop: pick a plan, read a calm two-column list. */
export function CompareMobile() {
  const [i, setI] = useState(1);
  const p = pricing.plans[i];
  const photo = !!p.featured;
  const val = (v: Cell) =>
    v === true ? <Check className={cn('ml-auto size-[18px]', photo ? 'text-white' : 'text-ink')} strokeWidth={1.9} aria-label="Included" />
      : v === false ? <Minus className="ml-auto size-4 text-ink/30" strokeWidth={1.6} aria-label="Not included" />
      : v === 'Add-on' ? <span className={cn('text-[13.5px]', photo ? 'text-white/60' : 'text-mute')}>Add-on</span>
      : <span className={cn('text-[14px] leading-[1.4]', photo ? 'text-white' : 'text-ink-2')}>{v as string}</span>;

  return (
    <div>
      <Tabs value={i} onValueChange={(v) => setI(Number(v))} className="gap-0">
        <TabsList className="!grid !h-[52px] w-full grid-cols-3 items-stretch gap-1 rounded-[14px] bg-stone-2 !p-1" aria-label="Choose a plan">
          {pricing.plans.map((pl, k) => (
            <TabsTrigger key={pl.id} value={k} className="!h-full min-w-0 rounded-[10px] border-0 px-1 py-0 text-[14px] font-normal text-ink/55 after:hidden data-active:!bg-ink data-active:font-medium data-active:!text-white data-active:!shadow-[0_6px_16px_-8px_rgba(18,18,17,.6)]">
              {pl.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className={cn('relative isolate mt-4 overflow-hidden rounded-[24px]', photo ? 'text-white' : 'bg-stone-2/70 text-ink')}>
        {photo && (
          <>
            <Image src={photos.meadow} placeholder="blur" alt="" fill quality={75} sizes="100vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,16,.62)_0%,rgba(18,18,16,.45)_40%,rgba(18,18,16,.75)_100%)]" />
          </>
        )}
        <div className="flex flex-col items-center px-5 pt-7 pb-6 text-center">
          <span className="flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.02em]"><Glyph name={p.icon} className="size-[18px]" />{p.name}</span>
          <span className={cn('mt-1.5 text-[14px]', photo ? 'text-white/70' : 'text-mute')}>{p.price} / month</span>
        </div>
        <ul className="px-5">
          {rows.map(([, label, ...vals]) => (
            <li key={label} className={cn('flex min-h-[56px] items-center justify-between gap-5 py-3 [&+li]:border-t', photo ? 'border-white/10' : 'border-ink/[.06]')}>
              <span className={cn('text-[14.5px] leading-[1.4]', photo ? 'text-white/85' : 'text-ink')}>{label}</span>
              <span className="max-w-[44%] shrink-0 text-right leading-[1.35]">{val(vals[i])}</span>
            </li>
          ))}
        </ul>
        <div className="p-5 pt-4">
          <Cta href="#qualify" invert={photo} className="w-full">Choose {p.name}</Cta>
        </div>
      </div>
    </div>
  );
}
