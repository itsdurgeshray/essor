import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroGL } from './hero-gl.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const QS = new URLSearchParams(location.search);
const FIGMA = QS.has('figma');
// ?figma opens the static, import-safe page; ?figma&capture regenerates it (dev only)
if (import.meta.env.DEV && FIGMA && !QS.has('capture')) location.replace('/figma.html');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const STILL = FIGMA || REDUCED;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
if (FIGMA) root.classList.add('is-figma');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!STILL) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  if (import.meta.env.DEV) window.__lenis = lenis;
}
const goTo = (target, offset = 0) => {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.5, easing: (x) => 1 - Math.pow(1 - x, 4) });
  else if (typeof target === 'number') scrollTo({ top: target, behavior: 'smooth' });
  else $(target)?.scrollIntoView({ behavior: 'smooth' });
};
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href');
  if (id.length < 2 || !$(id)) return;
  e.preventDefault();
  goTo(id, id === '#qualify' ? -10 : -40);
}));

/* ---------- hero ---------- */
function hero() {
  const img = $('.hero-img');
  if (!FIGMA) {
    const start = () => {
      try {
        const fx = heroGL($('[data-hero-gl]'), img);
        if (fx) ScrollTrigger.create({ trigger: '[data-hero]', start: 'top top', end: 'bottom top', onUpdate: (s) => fx.setScroll(s.progress), onToggle: (s) => fx.setRunning(s.isActive) });
      } catch (err) { console.warn('[essor] webgl off', err); }
    };
    img.complete ? start() : img.addEventListener('load', start, { once: true });
  }
  if (STILL) return;
  const items = $$('[data-hero] [data-in]');
  gsap.set(items, { autoAlpha: 0, y: 26, filter: 'blur(8px)' });
  gsap.to(items, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out', stagger: 0.09, delay: 0.15 });
  gsap.from('.hero-frame', { clipPath: 'inset(4% 3% 4% 3% round 40px)', duration: 1.6, ease: 'expo.out' });
}

/* ---------- reveals ---------- */
function reveals() {
  if (STILL) return;
  $$('[data-in]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    gsap.set(el, { autoAlpha: 0, y: 30, filter: 'blur(6px)' });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }) });
  });
  // photo parallax inside framed cards
  $$('.step-card > img, .res-img, .conv-img, .promise-frame > img, .foot-frame > img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- nav + dock ---------- */
function chrome() {
  const nav = $('[data-nav]'), dock = $('[data-dock]');
  let last = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
    const y = s.scroll();
    nav.classList.toggle('is-solid', y > 30);
    nav.classList.toggle('is-hidden', y > last + 2 && y > innerHeight);
    if (y < last - 2) nav.classList.remove('is-hidden');
    last = y;
  } });
  const st = { past: false, inQ: false };
  const upd = () => dock.classList.toggle('is-on', st.past && !st.inQ);
  ScrollTrigger.create({ trigger: '[data-hero]', start: 'bottom 50%', end: 'max', onToggle: (s) => { st.past = s.isActive; upd(); } });
  ScrollTrigger.create({ trigger: '#qualify', start: 'top 90%', end: 'max', onToggle: (s) => { st.inQ = s.isActive; upd(); } });
}

/* ---------- results ---------- */
const G = 'b-google', C = 'b-chatgpt';
const CASES = [
  { pipe: 1.2, enq: 350, qual: 45, spend: '₹45K', spendN: 45e3, days: 60, ranks: [[G, '#1 Google', 'Best Interior Designers in their city'], [C, '#1 ChatGPT', 'Best Interior Designers in their city']] },
  { pipe: 3.5, enq: 720, qual: 90, spend: '₹85K', spendN: 85e3, days: 75, ranks: [[G, '#1 Google', 'Best Interior Designers in their city'], [C, '#1 ChatGPT', 'Interior Designers in their city'], [G, '#2 Google', 'Top Interior Design Firms in their city']] },
  { pipe: 5.2, enq: 480, qual: 65, spend: '₹1.2L', spendN: 1.2e5, days: 90, ranks: [[G, '#1 Google', 'Best Architects in their city'], [C, '#1 ChatGPT', 'Architecture Firms in their city'], [C, '#2 ChatGPT', 'Residential Architects in their city']] },
  { pipe: 10, enq: 1200, qual: 150, spend: '₹2.5L', spendN: 2.5e5, days: 120, ranks: [[G, '#1 Google', 'Best Interior Designers in their city'], [C, '#1 ChatGPT', 'Best Architecture Firms in their city'], [G, '#2 Google', 'Top Design Firms in their city']] },
];
function results() {
  const k = (n) => $(`[data-k="${n}"]`);
  const tabs = $$('.rt');
  const s = { pipe: 1.2, enq: 350, qual: 45, mult: 267, days: 60 };
  const crore = (v) => `₹${v >= 9.95 ? Math.round(v) : v.toFixed(1)} Cr`;
  const paint = () => {
    k('pipe').textContent = crore(s.pipe);
    k('enq').textContent = Math.round(s.enq).toLocaleString('en-IN') + '+';
    k('qual').textContent = Math.round(s.qual) + '+';
    k('mult').textContent = '₹' + Math.round(s.mult);
    k('days').textContent = Math.round(s.days);
  };
  let cur = -1, prog = null;
  function set(i, instant) {
    cur = i;
    const c = CASES[i];
    tabs.forEach((t, j) => { t.classList.toggle('is-on', j === i); t.setAttribute('aria-selected', j === i); t.style.setProperty('--p', 0); });
    k('spend').textContent = c.spend;
    gsap.to(s, { pipe: c.pipe, enq: c.enq, qual: c.qual, days: c.days, mult: (c.pipe * 1e7) / c.spendN, duration: instant ? 0 : 1.1, ease: 'power3.out', onUpdate: paint, overwrite: true });
    const ul = k('ranks');
    ul.innerHTML = c.ranks.map(([ic, a, b]) => `<li><svg class="bi${ic === C ? ' bi-gpt' : ''}"><use href="#${ic}"/></svg><span><b>${a}</b>${b}</span></li>`).join('');
    if (!instant && !STILL) {
      gsap.from(ul.children, { autoAlpha: 0, y: 10, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
      gsap.fromTo('.rp-big', { filter: 'blur(10px)', autoAlpha: 0.3 }, { filter: 'blur(0px)', autoAlpha: 1, duration: 0.9, ease: 'expo.out' });
    }
  }
  set(0, true);
  if (STILL) return;
  const o = { p: 0 };
  const run = () => {
    prog?.kill();
    o.p = 0;
    prog = gsap.to(o, { p: 1, duration: 6, ease: 'none', onUpdate: () => tabs[cur].style.setProperty('--p', o.p), onComplete: () => { set((cur + 1) % CASES.length); run(); } });
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { set(i); run(); }));
  const stage = $('.res-stage');
  stage.addEventListener('pointerenter', () => prog?.pause());
  stage.addEventListener('pointerleave', () => prog?.resume());
  ScrollTrigger.create({ trigger: stage, start: 'top 75%', end: 'bottom 10%', onToggle: (st) => { if (st.isActive) { prog ? prog.resume() : run(); } else prog?.pause(); } });
}

/* ---------- convergence ---------- */
const LEADS = [
  ['Villa interiors, 4BHK', 'Budget ₹40 to 60 L, starts in 30 days'],
  ['Office fit-out, 6,000 sq ft', 'Budget ₹1.2 Cr, owner on call'],
  ['Luxury residence, new build', 'Budget ₹3 Cr, site ready'],
  ['Penthouse interiors', 'Budget ₹75 L, within 2 months'],
];
const CORE = ['Qualifying enquiry', 'Checking budget', 'Confirming timeline'];
function convergence() {
  const box = $('.conv-ui'), svg = $('[data-conv-lines]');
  const srcs = $$('.conv-src li'), outs = $$('[data-out]'), core = $('.core-node');
  const NS = 'http://www.w3.org/2000/svg';
  let paths = [], outPaths = [];
  function draw() {
    if (getComputedStyle(svg).display === 'none') return;
    const b = box.getBoundingClientRect();
    const c = core.getBoundingClientRect();
    const cx = c.left - b.left, cy = c.top - b.top + c.height / 2, cr = c.right - b.left;
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    svg.innerHTML = '';
    const mk = (d) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'ln'); svg.appendChild(p); return p; };
    paths = srcs.map((li) => { const r = li.getBoundingClientRect(); const x = r.right - b.left, y = r.top - b.top + r.height / 2; const m = (x + cx) / 2; return mk(`M${x} ${y} C ${m} ${y}, ${m} ${cy}, ${cx} ${cy}`); });
    outPaths = outs.map((li) => { const r = li.getBoundingClientRect(); const x = r.left - b.left, y = r.top - b.top + r.height / 2; const m = (x + cr) / 2; return mk(`M${cr} ${cy} C ${m} ${cy}, ${m} ${y}, ${x} ${y}`); });
  }
  draw();
  addEventListener('resize', draw);
  document.fonts.ready.then(draw);
  if (STILL) { outs.forEach((o) => o.classList.add('is-done')); return; }

  // pulses
  const dots = [];
  const pulse = (path, dur, delay = 0) => {
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 2.6); c.setAttribute('class', 'pulse'); svg.appendChild(c);
    const L = path.getTotalLength(); const o = { t: 0 };
    gsap.to(o, { t: 1, duration: dur, delay, ease: 'power1.inOut', onUpdate: () => { const p = path.getPointAtLength(o.t * L); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('opacity', Math.sin(o.t * Math.PI)); }, onComplete: () => c.remove() });
    dots.push(c);
  };
  let li = 0, timer = null;
  const ticks = $$('[data-tick]');
  async function cycle() {
    draw();
    const [a, b] = LEADS[li++ % LEADS.length];
    outs.forEach((o) => { o.classList.remove('is-done'); o.classList.add('is-wait'); });
    paths.forEach((p, i) => pulse(p, 1.2, i * 0.08));
    gsap.fromTo(core, { scale: 1 }, { scale: 1.08, duration: 0.3, delay: 1.1, yoyo: true, repeat: 1, ease: 'power2.out' });
    const msg = $('[data-core-msg] span');
    for (let i = 0; i < CORE.length; i++) { await wait(i === 0 ? 900 : 650); msg.textContent = CORE[i]; }
    $('[data-lead]').textContent = a; $('[data-lead-sub]').textContent = b;
    for (let i = 0; i < outs.length; i++) {
      pulse(outPaths[i], 0.7);
      await wait(700);
      outs[i].classList.remove('is-wait'); outs[i].classList.add('is-done');
    }
    const t = ticks[Math.floor(Math.random() * ticks.length)];
    t.textContent = +t.textContent + 1;
  }
  ScrollTrigger.create({ trigger: '[data-conv]', start: 'top 70%', end: 'bottom 10%', onToggle: (s) => {
    clearInterval(timer);
    if (s.isActive) { cycle(); timer = setInterval(cycle, 6200); }
  } });
}

/* ---------- numbered steps ---------- */
function steps() {
  const links = $$('[data-sn]');
  $$('[data-step-panel]').forEach((p, i) => {
    ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => { if (s.isActive) links.forEach((l, j) => l.classList.toggle('is-on', j === i)); } });
  });
  // funnel bars
  const rows = $$('.uf-row i');
  if (!STILL) {
    rows.forEach((r) => r.style.setProperty('--s', 0));
    ScrollTrigger.create({ trigger: '.ui-funnel', start: 'top 80%', once: true, onEnter: () => rows.forEach((r, i) => setTimeout(() => r.style.setProperty('--s', 1), i * 250)) });
    gsap.from('.ui-toast', { autoAlpha: 0, y: 20, scale: 0.96, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '#s0', start: 'top 50%', once: true } });
    $$('.step-card > div').forEach((ui) => gsap.from(ui, { y: 50, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: ui, start: 'top 85%', once: true } }));
  }
  // search demo
  const box = $('[data-search]'), q = $('[data-q]', box);
  const Q = ['Best luxury interior designers in Bangalore', 'Best architects for villas in Bangalore', 'Top commercial interior design firms in Bangalore'];
  let qi = 0, typing = null;
  const type = (t) => { clearInterval(typing); if (STILL) { q.textContent = t; return; } let i = 0; q.textContent = ''; typing = setInterval(() => { q.textContent = t.slice(0, ++i); if (i >= t.length) clearInterval(typing); }, 30); };
  $$('[data-eng]', box).forEach((b) => b.addEventListener('click', () => {
    $$('[data-eng]', box).forEach((x) => x.classList.toggle('is-on', x === b));
    $$('[data-pane]', box).forEach((p) => (p.hidden = p.dataset.pane !== b.dataset.eng));
    type(Q[qi]);
  }));
  if (STILL) return;
  let t = null;
  ScrollTrigger.create({ trigger: box, start: 'top 85%', end: 'bottom 10%', onToggle: (s) => {
    clearInterval(t);
    if (!s.isActive) return;
    type(Q[qi]);
    t = setInterval(() => {
      qi = (qi + 1) % Q.length;
      const eng = qi % 2 ? 'gpt' : 'google';
      $(`[data-eng="${eng}"]`, box).click();
    }, 4200);
  } });
}

/* ---------- firms ---------- */
const FIRM_Q = [
  ['Best luxury interior designers near me', C, 'ChatGPT'],
  ['Best architects for villas in Bangalore', G, 'Google'],
  ['Premium 3BHK apartments near the city centre', G, 'Google'],
  ['Turnkey villa design and build company', C, 'ChatGPT'],
];
function firms() {
  const items = $$('[data-firm]'), imgs = $$('.fc-img'), p = $('[data-fq]'), model = $('.fc-model');
  let typing = null;
  const show = (i) => {
    items.forEach((it, j) => { it.classList.toggle('is-on', j === i); $('.acc-h', it).setAttribute('aria-expanded', j === i); });
    imgs.forEach((im, j) => im.classList.toggle('is-on', j === i));
    const [text, icon, name] = FIRM_Q[i];
    model.innerHTML = `<svg class="bi${icon === C ? ' bi-gpt' : ''}"><use href="#${icon}"/></svg>${name}`;
    clearInterval(typing);
    if (STILL) { p.textContent = text; return; }
    let n = 0; p.textContent = '';
    typing = setInterval(() => { p.textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typing); }, 26);
  };
  items.forEach((it, i) => $('.acc-h', it).addEventListener('click', () => { show(i); setTimeout(() => ScrollTrigger.refresh(), 650); }));
}

/* ---------- quiz ---------- */
function quiz() {
  const box = $('[data-quiz]'), form = $('[data-quiz-body]');
  const steps = $$('.qs', form), back = $('[data-quiz-back]'), next = $('[data-quiz-next]');
  const count = $('[data-quiz-count]'), pct = $('[data-quiz-pct]'), prog = $('[data-quiz-prog]');
  const N = 6;
  let i = 0;
  const show = (n) => {
    steps[i].classList.remove('is-on');
    steps[n].classList.add('is-on');
    i = n;
    if (!STILL) gsap.fromTo(steps[n].children, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
    back.disabled = n === 0;
    count.textContent = n < N ? `Question ${n + 1} of ${N}` : 'Last step';
    const p = Math.round((n / (N + 1)) * 100);
    pct.textContent = p + '%';
    prog.style.width = p + '%';
    $('span', next).textContent = n === N ? 'See if we are a fit' : 'Continue';
    next.style.visibility = n < N && !steps[n].querySelector('input:checked') ? 'hidden' : '';
  };
  back.disabled = true;
  next.style.visibility = 'hidden';
  form.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    next.style.visibility = '';
    setTimeout(() => { if (i < N) show(i + 1); }, 300);
  });
  back.addEventListener('click', () => i > 0 && show(i - 1));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (i < N) { if (steps[i].querySelector('input:checked')) show(i + 1); return; }
    let ok = true;
    $$('.fld', steps[N]).forEach((f) => {
      const inp = $('input', f), v = inp.value.trim();
      const bad = !v || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (inp.type === 'tel' && v.replace(/\D/g, '').length < 10);
      f.classList.toggle('is-err', bad);
      if (bad) ok = false;
    });
    if (!ok) { gsap.fromTo(steps[N], { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, .3)' }); return; }
    const data = Object.fromEntries(new FormData(form));
    const qualified = ['role', 'projects', 'pipeline', 'spend', 'value', 'soon'].every((key) => data[key] === 'ok');
    console.info('[essor] lead', { ...data, qualified });
    const done = steps.find((s) => s.dataset.step === 'done');
    steps[i].classList.remove('is-on');
    done.classList.add('is-on');
    box.classList.add('is-done');
    if (!qualified) {
      box.classList.add('is-no');
      $('[data-done-title]').textContent = 'Thank you for your interest.';
      $('[data-done-msg]').textContent = 'Based on the information provided, your firm may not currently be the right fit for our growth programme.';
    }
    if (!STILL) gsap.from(done.children, { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.08, ease: 'expo.out' });
  });
  let inView = false;
  ScrollTrigger.create({ trigger: box, start: 'top 75%', end: 'bottom 25%', onToggle: (s) => (inView = s.isActive) });
  addEventListener('keydown', (e) => {
    if (!inView || i >= N || /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'radio') return;
    const n = parseInt(e.key, 10), opts = $$('input', steps[i]);
    if (n >= 1 && n <= opts.length) { opts[n - 1].checked = true; opts[n - 1].dispatchEvent(new Event('change', { bubbles: true })); }
  });
}

/* ---------- faq ---------- */
function faq() {
  $$('.qa').forEach((d) => {
    const body = $('.qa-a', d);
    $('summary', d).addEventListener('click', (e) => {
      if (STILL) return;
      e.preventDefault();
      if (d.open) gsap.to(body, { height: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { d.open = false; body.style.height = ''; ScrollTrigger.refresh(); } });
      else { d.open = true; gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() }); }
    });
  });
}

/* ---------- boot ---------- */
hero();
results();
convergence();
steps();
firms();
quiz();
faq();
chrome();
document.fonts.ready.then(() => { reveals(); ScrollTrigger.sort(); ScrollTrigger.refresh(); });
if (import.meta.env.DEV && FIGMA && QS.has('capture')) {
  document.fonts.ready.then(async () => {
    await wait(1200);
    const { capture } = await import('./figma-capture.js');
    const res = await capture();
    document.title = 'captured ' + res.bytes;
    console.info('[essor] figma.html written', res);
  });
}
