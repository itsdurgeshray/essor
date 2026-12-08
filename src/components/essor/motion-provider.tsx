'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, setLenis, goTo, reduced } from '@/lib/motion';

/** Smooth scroll (Lenis) + GSAP reveals, parallax, anchor links, nav and dock states. */
export function MotionProvider() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    document.documentElement.classList.add('motion');
    const still = reduced();
    // phones and tablets: native scrolling and lighter reveals (no smooth-scroll hijack, no blur filters)
    const touch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!still && !touch) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
      if (process.env.NODE_ENV === 'development') (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!;
      if (id.length < 2 || !document.querySelector(id)) return;
      e.preventDefault();
      goTo(id, id === '#qualify' ? -10 : -40);
    };
    document.addEventListener('click', onClick);

    const ctx = gsap.context(() => {
      // nav + dock
      const nav = document.querySelector('[data-nav]')!;
      const dock = document.querySelector('[data-dock]')!;
      let last = 0;
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
        const y = s.scroll();
        nav.classList.toggle('is-solid', y > 30);
        if (y > last + 2 && y > innerHeight) nav.classList.add('is-hidden');
        if (y < last - 2) nav.classList.remove('is-hidden');
        // on phones the floating CTA steps aside while reading down, returns on scroll up
        if (y > last + 4) dock.classList.add('is-tucked');
        else if (y < last - 4) dock.classList.remove('is-tucked');
        last = y;
      } });
      const st = { past: false, inQ: false };
      const upd = () => dock.classList.toggle('is-on', st.past && !st.inQ);
      ScrollTrigger.create({ trigger: '[data-hero]', start: 'bottom 50%', end: 'max', onToggle: (s) => { st.past = s.isActive; upd(); } });
      ScrollTrigger.create({ trigger: '#qualify', start: 'top 90%', end: 'max', onToggle: (s) => { st.inQ = s.isActive; upd(); } });

      // scrollspy for the nav
      document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((a) => {
        const id = a.getAttribute('href')!;
        if (!document.querySelector(id)) return;
        ScrollTrigger.create({ trigger: id, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => a.classList.toggle('is-active', s.isActive) });
      });

      if (still) { gsap.set('[data-in]', { autoAlpha: 1 }); return; }
      // hero entrance
      // the headline (LCP) stays painted and only settles into place; the rest fades in around it
      gsap.from('[data-hero] .h1[data-in]', { y: 18, duration: 1.1, ease: 'expo.out' });
      const heroIn = gsap.utils.toArray<HTMLElement>('[data-hero] [data-in]:not(.h1)');
      gsap.fromTo(heroIn, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
      if (!touch) gsap.from('.hero-frame', { clipPath: 'inset(4% 3% 4% 3% round 40px)', duration: 1.6, ease: 'expo.out' });
    });

    let ctx2: gsap.Context | null = null;
    let disposed = false;
    document.fonts.ready.then(() => {
      if (disposed) return;
      if (!still) ctx2 = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-in]').forEach((el) => {
          if (el.closest('[data-hero]')) return;
          gsap.set(el, { autoAlpha: 0, y: touch ? 18 : 28 });
          const show = () => gsap.to(el, { autoAlpha: 1, y: 0, duration: touch ? 0.8 : 1.1, ease: 'expo.out', overwrite: true });
          ScrollTrigger.create({ trigger: el, start: 'top 90%', end: 'bottom top', once: true, onEnter: show, onEnterBack: show, onLeave: show });
        });
        if (!touch) gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
          gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    // keep trigger positions true when layout height changes (images, accordions, fonts)
    let t: ReturnType<typeof setTimeout> | undefined, lastH = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h; clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);

    return () => {
      disposed = true;
      ro.disconnect(); clearTimeout(t);
      document.removeEventListener('click', onClick);
      ctx.revert(); ctx2?.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy(); setLenis(null);
    };
  }, []);
  return null;
}
