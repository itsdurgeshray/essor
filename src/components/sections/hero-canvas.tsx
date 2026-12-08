'use client';
import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '@/lib/motion';
import { heroGL } from '@/lib/hero-gl';

/** Living hero photo. Loads the full-resolution master straight into a WebGL2 texture. */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    // phones keep the sharp still photo: WebGL there costs battery and can stutter scrolling
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768) return;
    let fx: ReturnType<typeof heroGL> = null;
    let st: ScrollTrigger | null = null;
    let cancelled = false;
    const img = new window.Image();
    img.decoding = 'async';
    img.src = '/photo/hero.webp';
    img.onload = () => {
      if (cancelled) return;
      try {
        fx = heroGL(canvas, img);
        if (fx) st = ScrollTrigger.create({ trigger: '[data-hero]', start: 'top top', end: 'bottom top', onUpdate: (s) => fx!.setScroll(s.progress), onToggle: (s) => fx!.setRunning(s.isActive) });
      } catch (err) { console.warn('[essor] webgl off', err); }
    };
    return () => { cancelled = true; img.onload = null; st?.kill(); fx?.destroy(); };
  }, []);
  return <canvas ref={ref} className="hero-gl" aria-hidden="true" />;
}
