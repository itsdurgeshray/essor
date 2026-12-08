'use client';
import Image from 'next/image';
import { photos } from '@/lib/photos';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { qualify } from '@/content/site';
import { Button } from '@/components/ui/button';
import { Square } from '@/components/essor/cta';
import { Glyph } from '@/components/essor/glyph';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { gsap, ScrollTrigger, reduced, goTo } from '@/lib/motion';
import { cn } from '@/lib/utils';

const N = qualify.questions.length;
const STEP_ICONS = ['sparkles', 'search', 'signed'];

export function Qualify() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<'ok' | 'no' | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const first = useRef(true);
  const advance = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const go = (to: number) => { clearTimeout(advance.current); setStep(to); };
  useEffect(() => () => clearTimeout(advance.current), []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!reduced() && body.current) gsap.fromTo(body.current, { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.55, ease: 'power3.out' });
    // on small screens keep the question in view after each step
    if (card.current && window.innerWidth < 768) {
      const r = card.current.getBoundingClientRect();
      if (r.top < 60 || r.top > window.innerHeight * 0.4) goTo(card.current.getBoundingClientRect().top + window.scrollY - 76);
    }
  }, [step, result]);

  // one pending advance at a time, always to an explicit target, so quick re-picks never skip a question
  const pick = (name: string, idx: number) => {
    setAnswers((a) => ({ ...a, [name]: idx }));
    const at = qualify.questions.findIndex((x) => x.name === name);
    clearTimeout(advance.current);
    advance.current = setTimeout(() => setStep(Math.min(at + 1, N)), 320);
  };

  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: card.current, start: 'top 75%', end: 'bottom 25%', onToggle: (s) => { inView.current = s.isActive; } });
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (!inView.current || step >= N || (el && el.tagName === 'INPUT')) return;
      const n = parseInt(e.key, 10), q = qualify.questions[step];
      if (n >= 1 && n <= q.opts.length) pick(q.name, n - 1);
    };
    addEventListener('keydown', onKey);
    return () => { st.kill(); removeEventListener('keydown', onKey); };
  }, [step]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < N) { if (answers[qualify.questions[step].name] !== undefined) go(step + 1); return; }
    if (sending) return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, boolean> = {};
    qualify.contact.fields.forEach((f) => {
      const v = (data[f.name] || '').trim();
      errs[f.name] = !v || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (f.type === 'tel' && v.replace(/\D/g, '').length < 10);
    });
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      const firstBad = qualify.contact.fields.find((f) => errs[f.name]);
      if (firstBad) document.getElementById(`q-${firstBad.name}`)?.focus();
      return;
    }
    const firstMissing = qualify.questions.findIndex((q) => answers[q.name] === undefined);
    if (firstMissing >= 0) { go(firstMissing); return; }
    const ok = qualify.questions.every((q) => q.opts[answers[q.name]]?.[1] === 1);
    const picked = Object.fromEntries(qualify.questions.map((q) => [q.name, q.opts[answers[q.name]][0]]));
    setSending(true); setSendError(false);
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, answers: picked, qualified: ok }) });
      if (!res.ok) throw new Error(String(res.status));
      setResult(ok ? 'ok' : 'no');
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  const q = qualify.questions[step];
  const answered = q ? answers[q.name] !== undefined : true;
  const segments = [...qualify.questions.map((x) => x.name), 'contact'];

  return (
    <section className="px-3 max-md:px-2" id="qualify">
      <div className="relative isolate overflow-hidden rounded-[26px] px-[var(--gut)] py-[110px] max-md:rounded-[20px] max-md:py-16">
        <Image src={photos.hills} placeholder="blur" alt="" fill quality={75} sizes="100vw" className="-z-10 object-cover" data-parallax />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(243,241,236,.82)_0%,rgba(243,241,236,.35)_32%,rgba(18,18,16,.25)_100%)]" />

        <div className="mx-auto max-w-[var(--wrap)]">
          <header className="mx-auto mb-12 max-w-[640px] text-center max-md:mb-8">
            <h2 className="h2 mx-auto" data-in>{qualify.title}<br /><span className="mute">{qualify.mute}</span></h2>
          </header>

          <div className="grid grid-cols-[.78fr_1fr] gap-3 rounded-[28px] bg-white/30 p-3 shadow-[0_40px_100px_-60px_rgba(18,18,17,.6)] ring-1 ring-white/50 backdrop-blur-xl max-lg:grid-cols-1 max-md:rounded-[22px] max-md:p-2" data-in>
            {/* what happens next */}
            <aside className="flex flex-col justify-between gap-10 rounded-[20px] bg-[rgba(18,18,16,.72)] p-8 text-white ring-1 ring-white/10 backdrop-blur-xl max-lg:order-2 max-md:gap-8 max-md:p-6">
              <div>
                <span className="font-mono text-[12px] text-white/50">What happens next</span>
                <ol className="relative mt-6 grid gap-6">
                  <span aria-hidden="true" className="absolute top-5 bottom-5 left-[19px] w-px bg-white/15" />
                  {qualify.steps.map((s, i) => (
                    <li key={s.title} className="relative grid grid-cols-[40px_1fr] items-center gap-4">
                      <span className={cn('relative grid size-10 place-items-center rounded-[12px] ring-1', i === 0 ? 'bg-white text-ink ring-white' : 'bg-white/[.06] text-white ring-white/15')}><Glyph name={STEP_ICONS[i]} className="size-[17px]" /></span>
                      <div>
                        <b className="block text-[16px] font-medium tracking-[-0.02em]">{s.title}</b>
                        <span className="text-[14px] text-white/60">{s.text}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-8 border-t border-white/10 pt-6 text-[14px] leading-[1.6] text-white/70">{qualify.next}</p>
              </div>
              <ul className="grid gap-2.5">
                {qualify.trust.map((t) => (
                  <li key={t.text} className="flex items-center gap-3 text-[13px] text-white/80"><Glyph name={t.icon} className="size-[15px] text-mint" />{t.text}</li>
                ))}
              </ul>
            </aside>

            {/* quiz */}
            <div ref={card} className="flex flex-col rounded-[20px] bg-paper p-9 ring-1 ring-ink/[.06] max-lg:order-1 max-md:p-5">
              {!result && (
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] text-mute">{step < N ? 'Question' : 'Last step'}</span>
                    <span className="font-mono text-[13px] text-ink">{String(Math.min(step + 1, N + 1)).padStart(2, '0')}<span className="text-mute"> / {String(N + 1).padStart(2, '0')}</span></span>
                  </div>
                  <div className="mt-3 grid grid-cols-7 gap-1.5" role="list" aria-label="Progress">
                    {segments.map((name, i) => {
                      const done = i < step, current = i === step;
                      return (
                        <button key={name} type="button" role="listitem" aria-label={`Step ${i + 1}${done ? ', answered' : ''}`} disabled={!done}
                          onClick={() => done && go(i)}
                          className={cn('h-1.5 rounded-full transition-all duration-500 ease-essor', done ? 'cursor-pointer bg-ink hover:bg-ink/70' : current ? 'bg-ink/35' : 'bg-ink/10')} />
                      );
                    })}
                  </div>
                </div>
              )}

              <form className="mt-8 flex flex-col max-md:mt-6" onSubmit={submit} noValidate>
                <div ref={body}>
                  {result ? (
                    <div className="flex h-full flex-col justify-center py-10">
                      <span className={cn('grid size-14 place-items-center rounded-[16px]', result === 'ok' ? 'bg-ink text-white' : 'bg-stone-2 text-ink')}><Check className="size-6" strokeWidth={2} /></span>
                      <h3 className="mt-6 text-[34px] font-normal leading-[1.08] tracking-[-0.04em] max-md:text-[28px]">{qualify[result].title}</h3>
                      <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.6] text-mute">{qualify[result].text}</p>
                    </div>
                  ) : q ? (
                    <fieldset className="m-0 min-w-0 border-0 p-0" key={q.name}>
                      <legend className="mb-7 max-w-[22ch] p-0 text-[32px] font-normal leading-[1.12] tracking-[-0.035em] text-ink max-md:mb-5 max-md:text-[24px]">{q.q}</legend>
                      <RadioGroup className="grid grid-cols-2 gap-2.5 max-md:gap-2" value={answers[q.name] ?? null} onValueChange={(v) => pick(q.name, Number(v))} aria-label={q.q}>
                        {q.opts.map(([label], i) => {
                          const sel = answers[q.name] === i;
                          return (
                            <label key={label} className={cn('group/opt relative flex min-h-[58px] cursor-pointer items-center gap-3.5 rounded-[14px] py-2.5 pr-3.5 pl-3 text-[15px] leading-[1.3] ring-1 transition-all duration-300 ease-essor has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink max-md:min-h-[56px] max-md:gap-2.5 max-md:pl-2.5 max-md:text-[14px]',
                              q.opts.length % 2 === 1 && i === q.opts.length - 1 && 'col-span-2',
                              sel ? 'bg-ink text-white ring-ink shadow-[0_12px_24px_-16px_rgba(18,18,17,.7)]' : 'bg-white text-ink ring-ink/[.12] hover:-translate-y-px hover:ring-ink/45 active:scale-[.99]')}>
                              <span className="absolute inset-0 overflow-hidden opacity-0"><RadioGroupItem value={i} className="size-full rounded-[14px]" /></span>
                              <span className={cn('grid size-7 shrink-0 place-items-center rounded-[8px] font-mono text-[12px] transition-colors', sel ? 'bg-white text-ink' : 'bg-stone-2 text-mute group-hover/opt:text-ink')}>{sel ? <Check className="size-3.5" strokeWidth={2.6} /> : i + 1}</span>
                              <span className="min-w-0 flex-1">{label}</span>
                            </label>
                          );
                        })}
                      </RadioGroup>
                    </fieldset>
                  ) : (
                    <fieldset className="m-0 min-w-0 border-0 p-0" key="contact">
                      <legend className="mb-7 max-w-[22ch] p-0 text-[32px] font-normal leading-[1.12] tracking-[-0.035em] text-ink max-md:mb-5 max-md:text-[24px]">{qualify.contact.legend}</legend>
                      <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
                        {qualify.contact.fields.map((f) => (
                          <div key={f.name} className={cn('grid gap-1.5', f.wide && 'col-span-2 max-md:col-span-1')}>
                            <Label htmlFor={`q-${f.name}`} className="text-[13px] font-normal text-mute">{f.label}</Label>
                            <Input id={`q-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto} placeholder={f.placeholder} inputMode={f.type === 'tel' ? 'tel' : f.type === 'email' ? 'email' : undefined} aria-invalid={errors[f.name] || undefined}
                              className="h-[52px] rounded-[12px] border-0 bg-white px-4 text-[16px] shadow-[0_0_0_1px_rgba(18,18,17,.14)] transition-shadow focus-visible:shadow-[0_0_0_2px_#121211] focus-visible:ring-0 aria-invalid:shadow-[0_0_0_1.5px_#B4442B] aria-invalid:ring-0 md:text-[15px]" />
                            {errors[f.name] && <span className="text-[12px] text-destructive">Please check this field</span>}
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  )}
                </div>

                {sendError && !result && <p role="alert" className="mt-5 text-[14px] text-destructive">We couldn&apos;t send your details. Please check your connection and try again.</p>}
                {!result && (
                  <div className="mt-8 flex items-center gap-3 border-t border-ink/[.07] pt-5 max-md:mt-6">
                    {step > 0 && (
                      <Button type="button" variant="subtle" size="e-ghost-sm" onClick={() => go(Math.max(0, step - 1))}>
                        <ArrowLeft className="ic" strokeWidth={1.6} /><span>Back</span>
                      </Button>
                    )}
                    <span className="font-mono text-[11px] text-mute max-md:hidden">{q ? `Tip: press 1 to ${q.opts.length}` : 'Press Enter to submit'}</span>
                    <Button type="submit" variant="dark" size="e-md" className={cn('group/button ml-auto transition-opacity', !answered && 'pointer-events-none opacity-0')}>
                      <span>{step === N ? (sending ? 'Sending…' : 'See if we are a fit') : 'Continue'}</span><Square glyph="right" />
                    </Button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
