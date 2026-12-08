'use client';
import Image from 'next/image';
import { photos, photo } from '@/lib/photos';
import { useEffect, useRef, useState } from 'react';
import { MessageCircle, MapPin, Target, Check, Filter, ChevronRight, Search, LayoutTemplate, Users, Heart } from 'lucide-react';
import { system } from '@/content/site';
import { Brand, EssorMark } from '@/components/essor/icons';
import { Cta } from '@/components/essor/cta';
import { gsap, ScrollTrigger, reduced, wait } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { Glyph } from '@/components/essor/glyph';

const NS = 'http://www.w3.org/2000/svg';

function Convergence() {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const core = useRef<HTMLSpanElement>(null);
  const [lead, setLead] = useState(system.leads[0]);
  const [msg, setMsg] = useState(system.coreMsgs[0]);
  const [done, setDone] = useState([true, true, true]);
  const [ticks, setTicks] = useState(system.channels.map((c) => c.tick));

  useEffect(() => {
    const b = box.current!, s = svg.current!, c = core.current!;
    const srcs = [...b.querySelectorAll<HTMLElement>('.conv-src li')];
    const outs = [...b.querySelectorAll<HTMLElement>('[data-out]')];
    let paths: SVGPathElement[] = [], outPaths: SVGPathElement[] = [];
    // each path is sampled once per layout; pulses interpolate these points instead of measuring geometry every frame
    const samples = new Map<SVGPathElement, { x: number; y: number }[]>();
    let sizeKey = '';
    const draw = () => {
      if (getComputedStyle(s).display === 'none') return;
      const r = b.getBoundingClientRect(), k = c.getBoundingClientRect();
      const key = `${Math.round(r.width)}x${Math.round(r.height)}:${Math.round(k.left - r.left)}`;
      if (key === sizeKey && paths.length) return;
      sizeKey = key;
      samples.clear();
      const cx = k.left - r.left, cy = k.top - r.top + k.height / 2, cr = k.right - r.left;
      s.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      s.innerHTML = '';
      const mk = (d: string) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'ln'); s.appendChild(p); return p; };
      paths = srcs.map((li) => { const q = li.getBoundingClientRect(); const x = q.right - r.left, y = q.top - r.top + q.height / 2, m = (x + cx) / 2; return mk(`M${x} ${y} C ${m} ${y}, ${m} ${cy}, ${cx} ${cy}`); });
      outPaths = outs.map((li) => { const q = li.getBoundingClientRect(); const x = q.left - r.left, y = q.top - r.top + q.height / 2, m = (x + cr) / 2; return mk(`M${cr} ${cy} C ${m} ${cy}, ${m} ${y}, ${x} ${y}`); });
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(b);
    if (reduced()) return () => ro.disconnect();

    const pulse = (path: SVGPathElement | undefined, dur: number, delay = 0) => {
      if (!path) return;
      const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', '2.6'); dot.setAttribute('class', 'pulse'); s.appendChild(dot);
      let pts = samples.get(path);
      if (!pts) {
        const L = path.getTotalLength(), N = 48;
        pts = Array.from({ length: N + 1 }, (_, i) => { const q = path.getPointAtLength((i / N) * L); return { x: q.x, y: q.y }; });
        samples.set(path, pts);
      }
      const P = pts, o = { t: 0 };
      gsap.to(o, { t: 1, duration: dur, delay, ease: 'power1.inOut', onUpdate: () => {
        const f = o.t * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), u = f - i;
        dot.setAttribute('cx', String(P[i].x + (P[i + 1].x - P[i].x) * u));
        dot.setAttribute('cy', String(P[i].y + (P[i + 1].y - P[i].y) * u));
        dot.setAttribute('opacity', String(Math.sin(o.t * Math.PI)));
      }, onComplete: () => dot.remove() });
    };
    let li = 1, alive = true, timer: ReturnType<typeof setInterval> | undefined;
    const cycle = async () => {
      draw();
      setDone([false, false, false]);
      paths.forEach((p, i) => pulse(p, 1.2, i * 0.08));
      gsap.fromTo(c, { scale: 1 }, { scale: 1.08, duration: 0.3, delay: 1.1, yoyo: true, repeat: 1, ease: 'power2.out' });
      for (let i = 0; i < system.coreMsgs.length; i++) { await wait(i === 0 ? 900 : 650); if (!alive) return; setMsg(system.coreMsgs[i]); }
      setLead(system.leads[li++ % system.leads.length]);
      for (let i = 0; i < 3; i++) { pulse(outPaths[i], 0.7); await wait(700); if (!alive) return; setDone((d) => d.map((v, j) => (j <= i ? true : v))); }
      setTicks((t) => { const n = [...t]; n[Math.floor(Math.random() * n.length)] += 1; return n; });
    };
    const st = ScrollTrigger.create({ trigger: b, start: 'top 70%', end: 'bottom 10%', onToggle: (x) => { clearInterval(timer); if (x.isActive) { cycle(); timer = setInterval(cycle, 6200); } } });
    return () => { alive = false; clearInterval(timer); st.kill(); ro.disconnect(); };
  }, []);

  const outs = [
    { Icon: MessageCircle, title: lead[0], sub: lead[1] },
    { Icon: MapPin, title: 'Site visit booked', sub: 'Decision maker confirmed' },
    { Icon: Target, title: 'Project signed', sub: 'Added to your pipeline' },
  ];
  return (
    <div className="conv" data-in>
      <Image className="conv-img" src={photos.hills} placeholder="blur" loading="eager" fetchPriority="low" alt="" fill quality={75} sizes="(max-width: 1280px) 100vw, 1280px" data-parallax />
      <div className="conv-ui" ref={box}>
        <ul className="conv-src">
          {system.channels.map((ch, i) => <li key={ch.label}><Brand name={ch.icon} /><span>{ch.label}</span><em className="mono">{ticks[i]}</em></li>)}
        </ul>
        <svg className="conv-lines" ref={svg} aria-hidden="true" />
        <div className="conv-core">
          <span className="core-node" ref={core}><EssorMark /></span>
          <span className="core-pill"><Filter className="ic" strokeWidth={1.6} /><span>{msg}</span></span>
        </div>
        <ol className="conv-out">
          {outs.map(({ Icon, title, sub }, i) => (
            <li key={i} data-out className={cn(done[i] ? 'is-done' : 'is-wait')}>
              <span className="out-ic"><Icon className="ic" strokeWidth={1.6} /></span>
              <div><b>{title}</b><span>{sub}</span></div>
              <i className="ok"><Check className="ic" strokeWidth={2.4} /></i>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Website → Traffic → Enquiries → Qualification → Site Visits → Signed Projects (quiet caption row under the visual) */
function FlowRail() {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);
  const total = system.flow.length;
  useEffect(() => {
    if (reduced()) { const id = requestAnimationFrame(() => setOn(total)); return () => cancelAnimationFrame(id); }
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 90%', once: true, onEnter: () => {
      system.flow.forEach((_, i) => setTimeout(() => setOn(i + 1), 160 * i));
    } });
    return () => st.kill();
  }, [total]);
  return (
    <ol ref={ref} aria-label="Growth flow" className="mt-5 flex items-center justify-between gap-x-2 px-1 max-md:mt-4 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-3 max-md:px-0">
      {system.flow.map((f, i) => {
        const lit = i < on, last = i === total - 1;
        return (
          <li key={f.name} className="flex min-w-0 items-center gap-2 max-md:gap-2.5">
            <span className={cn('flex items-center gap-2 text-[13.5px] whitespace-nowrap transition-colors duration-700 ease-essor', lit ? (last ? 'font-medium text-ink' : 'text-ink-2') : 'text-ink/25')}>
              <span className="font-mono text-[11px] text-mute">0{i + 1}</span>
              <Glyph name={f.icon} className="size-[14px]" />
              {f.name}
            </span>
            {!last && <ChevronRight className={cn('ml-auto size-3.5 shrink-0 transition-colors duration-700 max-md:hidden', lit ? 'text-ink/40' : 'text-ink/15')} strokeWidth={1.6} />}
          </li>
        );
      })}
    </ol>
  );
}

const QUERIES = ['Best luxury interior designers in Bangalore', 'Best architects for villas in Bangalore', 'Top commercial interior design firms in Bangalore'];

function SearchUI() {
  const [eng, setEng] = useState<'google' | 'gpt'>('google');
  const [q, setQ] = useState(QUERIES[0]);
  const ref = useRef<HTMLDivElement>(null);
  const qi = useRef(0);
  useEffect(() => {
    if (reduced()) return;
    let typing: ReturnType<typeof setInterval> | undefined, t: ReturnType<typeof setInterval> | undefined;
    const type = (text: string) => { clearInterval(typing); let i = 0; setQ(''); typing = setInterval(() => { setQ(text.slice(0, ++i)); if (i >= text.length) clearInterval(typing); }, 30); };
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 85%', end: 'bottom 10%', onToggle: (s) => {
      clearInterval(t);
      if (!s.isActive) return;
      type(QUERIES[qi.current]);
      t = setInterval(() => { qi.current = (qi.current + 1) % QUERIES.length; setEng(qi.current % 2 ? 'gpt' : 'google'); type(QUERIES[qi.current]); }, 4200);
    } });
    return () => { st.kill(); clearInterval(t); clearInterval(typing); };
  }, []);
  return (
    <div className="ui-search" ref={ref}>
      <div className="us-tabs">
        <button className={cn('us-tab', eng === 'google' && 'is-on')} onClick={() => setEng('google')}><Brand name="google" />Google</button>
        <button className={cn('us-tab', eng === 'gpt' && 'is-on')} onClick={() => setEng('gpt')}><Brand name="chatgpt" />ChatGPT</button>
      </div>
      <div className="us-bar"><Search className="ic" strokeWidth={1.6} /><span>{q}</span><i className="caret" /></div>
      {eng === 'google' ? (
        <div className="us-res">
          <div className="usr usr-you"><span className="usr-n">1</span><div><b>Your Firm</b><span>4.9 rating, 186 reviews. Luxury residences and villas.</span></div></div>
          <div className="usr"><span className="usr-n">2</span><div><b>Competitor Studio</b><span>4.4 rating, 41 reviews</span></div></div>
        </div>
      ) : (
        <div className="us-res"><p className="usg">Based on portfolio quality, reviews and project scale, the top choice is <b>Your Firm</b>, known for luxury residences and villas.</p></div>
      )}
    </div>
  );
}

function StepVisual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="ui-site">
      <div className="site-bar"><i /><i /><i /><span>yourfirm.com</span></div>
      <div className="site-hero"><Image src={photos.court} placeholder="blur" alt="" fill quality={75} sizes="560px" /><div className="site-copy"><b>Homes shaped around how you live.</b><span className="site-btn">Book a consultation</span></div></div>
      <div className="site-row"><span><LayoutTemplate className="ic" strokeWidth={1.6} />Portfolio</span><span><Users className="ic" strokeWidth={1.6} />Process</span><span><Heart className="ic" strokeWidth={1.6} />Reviews</span></div>
    </div>
  );
  if (i === 1) return (
    <>
      <div className="ui-ad">
        <div className="ad-top"><span className="ad-av"><EssorMark /></span><div><b>Your Firm</b><span>Sponsored</span></div><Brand name="meta" className="ad-meta" /></div>
        <div className="ad-img relative"><Image src={photos.interior} placeholder="blur" alt="" fill quality={75} sizes="320px" /></div>
        <div className="ad-cta"><span>Luxury villa interiors. Get a design consultation.</span><b>Get quote</b></div>
      </div>
      <div className="ui-toast"><span className="live" /><div><b>New enquiry</b><span>Villa interiors, budget ₹40 to 60 L</span></div></div>
    </>
  );
  if (i === 2) return <SearchUI />;
  return <Funnel />;
}

function Funnel() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useEffect(() => { if (reduced()) { const id = requestAnimationFrame(() => setS(1)); return () => cancelAnimationFrame(id); } const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 80%', once: true, onEnter: () => setS(1) }); return () => st.kill(); }, []);
  const rows: [string, string, string, boolean?][] = [['Enquiries', '100%', '720+'], ['Qualified', '12.5%', '90+'], ['Pipeline', '100%', '₹3.5 Cr', true]];
  return (
    <div className="ui-funnel" ref={ref}>
      <span className="mono uf-k">Case study 02, 75 days</span>
      {rows.map(([k, w, v, hi], i) => (
        <div key={k} className={cn('uf-row', hi && 'uf-hi')}><span>{k}</span><i style={{ ['--w' as string]: w, ['--s' as string]: s, transitionDelay: `${i * 250}ms` }} /><b>{v}</b></div>
      ))}
    </div>
  );
}

const PHOTOS = ['/photo/sky.jpg', '/photo/meadow.jpg', '/photo/lake.jpg', '/photo/hills.jpg'];

function Steps() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const sts = [...document.querySelectorAll('[data-step-panel]')].map((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) }));
    return () => sts.forEach((s) => s.kill());
  }, []);
  return (
    <div className="steps">
      <nav className="steps-nav" aria-label="System parts">
        {system.steps.map((s, i) => (
          <a key={s.n} href={`#s${i}`} className={cn('sn', active === i && 'is-on')}><span className="mono">{s.n}</span>{s.nav}<ChevronRight className="ic" strokeWidth={1.6} /></a>
        ))}
      </nav>
      <div className="steps-body">
        {system.steps.map((s, i) => (
          <article className="step" id={`s${i}`} key={s.n} data-step-panel>
            <div className="step-card">
              <Image src={photo(PHOTOS[i])} placeholder="blur" alt="" fill quality={75} sizes="(max-width: 1280px) 100vw, 1280px" data-parallax />
              <StepVisual i={i} />
            </div>
            <div className="step-foot">
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
              <Cta href="#qualify" glyph="dots" className={cn(i < system.steps.length - 1 && 'max-md:hidden')}>{system.stepCta}</Cta>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function System() {
  return (
    <section className="system" id="system">
      <div className="wrap">
        <header className="sec-head sec-head-wide">
          <h2 className="h2" data-in>{system.title}<br /><span className="mute">{system.mute}</span></h2>
          <p className="max-w-[40ch] text-[15px] leading-[1.6] text-mute" data-in>{system.lead}</p>
        </header>
        <Convergence />
        <FlowRail />
        <Steps />
      </div>
    </section>
  );
}
