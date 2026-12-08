'use client';
import Image from 'next/image';
import { photos } from '@/lib/photos';
import { useEffect, useRef, useState } from 'react';
import { results } from '@/content/site';
import { Brand } from '@/components/essor/icons';
import { Cta } from '@/components/essor/cta';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { gsap, ScrollTrigger, reduced } from '@/lib/motion';

// first-paint values (case 01); later values are written straight to the DOM by the tween
const INIT = { pipe: 1.2, enq: 350, qual: 45, days: 60, mult: 267 };

const crore = (v: number) => `₹${v >= 9.95 ? Math.round(v) : v.toFixed(1)} Cr`;

export function Results() {
  const [cur, setCur] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const ranks = useRef<HTMLUListElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const prog = useRef<gsap.core.Tween | null>(null);
  const hovering = useRef(false);
  const state = useRef({ ...INIT });
  // number nodes written directly by the tween (no React re-render per frame)
  const num = useRef<Record<string, HTMLElement | null>>({});
  const paint = () => {
    const v = state.current, el = num.current;
    if (el.pipe) el.pipe.textContent = crore(v.pipe);
    if (el.enq) el.enq.textContent = Math.round(v.enq).toLocaleString('en-IN') + '+';
    if (el.qual) el.qual.textContent = Math.round(v.qual) + '+';
    if (el.days) el.days.textContent = String(Math.round(v.days));
    if (el.mult) el.mult.textContent = '₹' + Math.round(v.mult);
  };
  const setBar = (k: number, v: number) => { (list.current?.children[k] as HTMLElement | undefined)?.style.setProperty('--p', v.toFixed(3)); };
  const c = results.cases[cur];

  // tween the numbers when the case changes
  useEffect(() => {
    const t = results.cases[cur];
    const target = { pipe: t.pipe, enq: t.enq, qual: t.qual, days: t.days, mult: (t.pipe * 1e7) / t.spendN };
    // keep the active case visible in the mobile swipe row
    const l = list.current, el = l?.children[cur] as HTMLElement | undefined;
    if (l && el && cur > 0 && l.scrollWidth > l.clientWidth + 4) l.scrollTo({ left: l.scrollLeft + el.getBoundingClientRect().left - l.getBoundingClientRect().left, behavior: 'smooth' });
    if (reduced()) { Object.assign(state.current, target); paint(); return; }
    const tw = gsap.to(state.current, { ...target, duration: 1.1, ease: 'power3.out', onUpdate: paint });
    if (ranks.current) gsap.fromTo(ranks.current.children, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
    if (big.current) gsap.fromTo(big.current, { autoAlpha: 0.35, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' });
    return () => { tw.kill(); };
  }, [cur]);

  // auto-advance with a progress bar; pauses on hover and off screen
  useEffect(() => {
    if (reduced()) return;
    const o = { p: 0 };
    results.cases.forEach((_, k) => setBar(k, 0));
    prog.current?.kill();
    prog.current = gsap.to(o, { p: 1, duration: 6, ease: 'none', paused: true, onUpdate: () => setBar(cur, o.p), onComplete: () => setCur((i) => (i + 1) % results.cases.length) });
    const st = ScrollTrigger.create({ trigger: stage.current, start: 'top 75%', end: 'bottom 10%', onToggle: (s) => (s.isActive && !hovering.current ? prog.current?.play() : prog.current?.pause()) });
    if (st.isActive && !hovering.current) prog.current.play();
    return () => { st.kill(); prog.current?.kill(); };
  }, [cur]);

  return (
    <section className="results" id="results">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="h2" data-in>{results.title}<br /><span className="mute">{results.mute}</span></h2>
          <Cta href="#qualify" className="shrink-0" >{results.cta}</Cta>
        </header>

        <div className="res-stage" ref={stage} data-in onPointerEnter={(e) => { if (e.pointerType !== 'mouse') return; hovering.current = true; prog.current?.pause(); }} onPointerLeave={(e) => { if (e.pointerType !== 'mouse') return; hovering.current = false; prog.current?.play(); }}>
          <Image className="res-img" src={photos.meadow} placeholder="blur" loading="eager" fetchPriority="low" alt="" fill quality={75} sizes="(max-width: 1280px) 100vw, 1280px" data-parallax />
          <div className="res-grid">
            <Tabs value={cur} onValueChange={(v) => setCur(Number(v))} orientation="vertical" className="min-w-0 gap-0 self-start max-md:order-2">
              <TabsList ref={list} variant="line" className="res-tabs h-auto w-full gap-2 bg-transparent p-0 max-md:grid max-md:grid-cols-2" aria-label="Case studies">
                {results.cases.map((cs, i) => (
                  <TabsTrigger key={cs.name} value={i} className="rt grid h-auto flex-none grid-cols-[30px_1fr_auto] items-center justify-items-start gap-2 overflow-hidden rounded-[14px] border-0 bg-[rgba(251,250,247,.55)] px-[18px] py-4 text-left text-[14px] font-normal whitespace-normal text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.5)] backdrop-blur-[16px] backdrop-saturate-[1.3] after:hidden hover:bg-[rgba(251,250,247,.75)] hover:text-ink text-ink/65 data-active:bg-[rgba(251,250,247,.97)] data-active:font-medium data-active:text-ink data-active:shadow-[inset_0_0_0_1.5px_#121211,0_10px_24px_-16px_rgba(18,18,17,.5)] max-md:w-full max-md:min-w-0 max-md:grid-cols-[1fr] max-md:gap-0.5 max-md:p-3">
                    <span className="mono">0{i + 1}</span><span className="rt-name">{cs.name}</span><span className="rt-val justify-self-end max-md:justify-self-start max-md:text-[17px]">{crore(cs.pipe)}</span><i className="rt-bar" />
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="res-panel max-md:order-1" role="tabpanel" aria-live="polite">
              <div className="rp-left">
                <span className="mono rp-k">Approx. project sales pipeline</span>
                <div className="rp-big" ref={(e) => { big.current = e; num.current.pipe = e; }}>{crore(INIT.pipe)}</div>
                <div className="rp-row">
                  <div><b ref={(e) => { num.current.enq = e; }}>{INIT.enq.toLocaleString('en-IN')}+</b><span>Design enquiries</span></div>
                  <div><b ref={(e) => { num.current.qual = e; }}>{INIT.qual}+</b><span>Qualified projects</span></div>
                  <div><b>{c.spend}</b><span>Meta ad spend</span></div>
                  <div><b ref={(e) => { num.current.days = e; }}>{INIT.days}</b><span>Days</span></div>
                </div>
                <p className="rp-mult"><b ref={(e) => { num.current.mult = e; }}>₹{INIT.mult}</b> of pipeline for every ₹1 spent on ads</p>
              </div>
              <div className="rp-right">
                <span className="mono rp-k">Rankings won</span>
                <ul className="rp-ranks" ref={ranks}>
                  {c.ranks.map(([ic, a, b]) => <li key={a + b}><Brand name={ic} /><span><b>{a}</b>{b}</span></li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
