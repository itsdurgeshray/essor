'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { pricing, type Cell } from '@/content/site';
import { Glyph } from '@/components/essor/glyph';
import { Cta } from '@/components/essor/cta';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

/** Mobile comparison: pick a plan with a segmented control, read its deliverables as a clean list. */
export function CompareMobile() {
  const [i, setI] = useState(1);
  const p = pricing.plans[i];
  const val = (v: Cell) =>
    v === true ? <span className="ml-auto inline-grid size-[24px] place-items-center rounded-full bg-ink text-white"><Check className="size-3.5" strokeWidth={2.6} aria-label="Included" /></span>
      : v === 'Add-on' ? <span className="inline-flex h-6 items-center rounded-full px-2.5 text-[12px] text-mute ring-1 ring-ink/15">Add-on</span>
      : <span className="text-[14.5px] font-medium leading-[1.4] text-ink">{v as string}</span>;
  return (
    <div className="md:hidden">
      <Tabs value={i} onValueChange={(v) => setI(Number(v))} className="gap-0">
        <TabsList className="grid h-auto w-full grid-cols-3 rounded-[14px] bg-stone-2 p-1" aria-label="Choose a plan">
          {pricing.plans.map((pl, k) => (
            <TabsTrigger key={pl.id} value={k} className="h-11 rounded-[10px] border-0 text-[14px] font-normal text-ink/55 after:hidden data-active:!bg-ink data-active:font-medium data-active:!text-white data-active:!shadow-[0_6px_16px_-8px_rgba(18,18,17,.6)]">
              {pl.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="mt-3 overflow-hidden rounded-[22px] bg-paper ring-1 ring-ink/[.08]">
        <div className="m-2 rounded-[16px] bg-ink p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-[11px] bg-white text-ink"><Glyph name={p.icon} className="size-[18px]" /></span>
            {p.featured && <span className="rounded-full bg-white/12 px-2.5 py-1 text-[11px] ring-1 ring-white/20">Recommended</span>}
          </div>
          <b className="mt-4 block text-[19px] font-medium tracking-[-0.02em]">{p.name}</b>
          <span className="mt-1 flex items-baseline gap-1.5"><span className="text-[28px] leading-none tracking-[-0.045em]">{p.price}</span><span className="text-[12px] text-white/55">/ month</span></span>
        </div>
        {pricing.groups.map((g) => (
          <div key={g.name} className="px-4 pt-5 pb-1">
            <span className="flex items-center gap-2 px-1 font-mono text-[11px] tracking-[.08em] text-mute uppercase"><Glyph name={g.icon} className="size-3.5 text-ink" />{g.name}</span>
            <ul className="mt-1 pb-1">
              {g.rows.map(([icon, label, ...vals]) => (
                <li key={label} className="mt-2 flex items-center justify-between gap-4 rounded-[14px] bg-white px-3 py-3 ring-1 ring-ink/[.06]">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-stone-2"><Glyph name={icon} className="size-[15px] text-ink" /></span>
                    <span className="text-[14px] font-medium leading-[1.35] text-ink">{label}</span>
                  </span>
                  <span className="max-w-[46%] shrink-0 text-right">{val(vals[i])}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="p-4 pt-5"><Cta href="#qualify" className="w-full">Choose {p.name}</Cta></div>
      </div>
    </div>
  );
}
