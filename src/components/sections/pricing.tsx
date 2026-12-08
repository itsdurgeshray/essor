import { Fragment } from 'react';
import Image from 'next/image';
import { CompareMobile } from './compare-mobile';
import { Check, Minus, Target } from 'lucide-react';
import { pricing, type Cell } from '@/content/site';
import { Cta } from '@/components/essor/cta';
import { Glyph } from '@/components/essor/glyph';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

function Value({ v, dark }: { v: Cell; dark?: boolean }) {
  if (v === true) return <span className={cn('inline-grid size-[26px] place-items-center rounded-full', dark ? 'bg-white text-ink' : 'bg-ink text-white')}><Check className="size-3.5" strokeWidth={2.6} aria-label="Included" /></span>;
  if (v === false) return <Minus className={cn('size-4', dark ? 'text-white/30' : 'text-ink/25')} strokeWidth={1.8} aria-label="Not included" />;
  if (v === 'Add-on') return <span className={cn('inline-flex h-7 items-center rounded-full px-3 text-[12.5px] ring-1', dark ? 'text-white/70 ring-white/25' : 'text-mute ring-ink/15')}>Available as add-on</span>;
  return <span className={cn('text-[15px] leading-[1.45]', dark ? 'font-medium text-white' : 'text-ink')}>{v as string}</span>;
}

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

        {/* comparison */}
        <div className="mt-24 max-md:mt-16" data-in>
          <div className="mb-8 flex items-end justify-between gap-6 max-md:mb-6 max-md:flex-col max-md:items-start max-md:gap-2">
            <h3 className="text-[32px] font-normal leading-[1.1] tracking-[-0.04em] max-md:text-[26px]">{pricing.compareTitle}<br /><span className="text-mute">Side by side, line by line.</span></h3>
            <p className="max-w-[34ch] text-[14px] leading-[1.6] text-mute">{pricing.footnote}</p>
          </div>

          <div className="rounded-[28px] bg-paper p-3 ring-1 ring-ink/[.07] shadow-[0_40px_80px_-60px_rgba(18,18,17,.35)] max-md:hidden">
            <Table className="min-w-[860px] table-fixed border-separate border-spacing-0">
              <colgroup><col className="w-[31%]" /><col /><col /><col /></colgroup>
              <TableHeader className="[&_tr]:border-b-0">
                <TableRow className="border-0 hover:bg-transparent">
                  <TableHead className="h-auto px-6 pt-7 pb-7 align-top font-normal whitespace-normal">
                    <span className="block font-mono text-[11px] tracking-[.08em] text-mute uppercase">Plans</span>
                    <span className="mt-3 block max-w-[22ch] text-[20px] leading-[1.25] tracking-[-0.03em] text-ink">Pick the depth your growth needs.</span>
                  </TableHead>
                  {plans.map((p) => {
                    const dark = !!p.featured;
                    return (
                      <TableHead key={p.id} className={cn('relative h-auto px-6 pt-7 pb-7 align-top font-normal whitespace-normal', dark && 'rounded-t-[22px] bg-ink text-white shadow-[0_1px_0_0_#121211]')}>
                        <div className="flex items-center justify-between">
                          <span className={cn('grid size-10 place-items-center rounded-[11px]', dark ? 'bg-white text-ink' : 'bg-white text-ink ring-1 ring-ink/[.1]')}><Glyph name={p.icon} className="size-[18px]" /></span>
                          {dark && <span className="rounded-full bg-white/12 px-2.5 py-1 text-[11px] text-white ring-1 ring-white/20">Recommended</span>}
                        </div>
                        <span className={cn('mt-5 block text-[19px] font-medium tracking-[-0.02em]', dark ? 'text-white' : 'text-ink')}>{p.name}</span>
                        <span className="mt-1 flex items-baseline gap-1.5">
                          <span className={cn('text-[30px] leading-none tracking-[-0.045em]', dark ? 'text-white' : 'text-ink')}>{p.price}</span>
                          <span className={cn('text-[13px]', dark ? 'text-white/55' : 'text-mute')}>/ month</span>
                        </span>
                        <a href="#qualify" className={cn('mt-5 flex h-11 items-center justify-center rounded-[11px] text-[14px] font-medium transition-colors', dark ? 'bg-white text-ink hover:bg-white/90' : 'bg-ink text-white hover:bg-[#262624]')}>Choose {p.name}</a>
                      </TableHead>
                    );
                  })}
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricing.groups.map((g, gi) => (
                  <Fragment key={g.name}>
                    <TableRow className="border-0 hover:bg-transparent">
                      <TableCell className={cn('px-6 pb-3', gi === 0 ? 'pt-4' : 'pt-9')} colSpan={1}>
                        <span className="flex items-center gap-2 font-mono text-[11px] tracking-[.08em] text-mute uppercase"><Glyph name={g.icon} className="size-3.5 text-ink" />{g.name}</span>
                      </TableCell>
                      {plans.map((p) => <TableCell key={p.id} className={cn(p.featured && 'bg-ink shadow-[0_1px_0_0_#121211]')} />)}
                    </TableRow>
                    {g.rows.map(([icon, label, ...vals]) => (
                      <TableRow key={label} className="group/row border-0 hover:bg-transparent">
                        <TableCell className="rounded-l-[14px] px-3 py-2.5 whitespace-normal transition-colors group-hover/row:bg-stone-2/70">
                          <span className="flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 ring-1 ring-ink/[.06]">
                            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-stone-2"><Glyph name={icon} className="size-[15px] text-ink" /></span>
                            <span className="text-[15px] font-medium leading-[1.35] tracking-[-0.01em] text-ink">{label}</span>
                          </span>
                        </TableCell>
                        {vals.map((v, i) => {
                          const dark = !!plans[i].featured;
                          return (
                            <TableCell key={i} className={cn('px-6 py-2.5 align-middle whitespace-normal transition-colors', dark ? 'bg-ink shadow-[0_1px_0_0_#121211] group-hover/row:bg-[#1d1d1b] group-hover/row:shadow-[0_1px_0_0_#1d1d1b]' : 'group-hover/row:bg-stone-2/70', !dark && i === vals.length - 1 && 'rounded-r-[14px]')}>
                              <Value v={v} dark={dark} />
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </Fragment>
                ))}
                <TableRow className="border-0 hover:bg-transparent">
                  <TableCell className="px-6 pt-6 pb-6" />
                  {plans.map((p) => <TableCell key={p.id} className={cn('pb-6', p.featured && 'rounded-b-[22px] bg-ink')} />)}
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <CompareMobile />
        </div>
      </div>
    </section>
  );
}
