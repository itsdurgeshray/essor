'use client';
import Image from 'next/image';
import { photo } from '@/lib/photos';
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { firms } from '@/content/site';
import { Brand } from '@/components/essor/icons';
import { Cta } from '@/components/essor/cta';
import { Accordion, AccordionItem, AccordionContent } from '@/components/ui/accordion';
import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ScrollTrigger, reduced } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Firms() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(firms.items[0].q);
  const it = firms.items[i];

  useEffect(() => {
    const text = firms.items[i].q;
    const still = reduced();
    let n = still ? text.length - 1 : -1;
    const t = setInterval(() => { setTyped(text.slice(0, ++n)); if (n >= text.length) clearInterval(t); }, still ? 0 : 26);
    const r = setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => { clearInterval(t); clearTimeout(r); };
  }, [i]);

  return (
    <section className="firms" id="firms">
      <div className="wrap firms-grid max-md:flex max-md:flex-col max-md:gap-0">
        <div className="firms-left max-md:contents">
          <h2 className="h2" data-in>{firms.title}</h2>
          <p className="lead" data-in>{firms.lead}</p>
          <div className="firms-cta" data-in><Cta href="#qualify">{firms.cta}</Cta></div>

          <Accordion className="acc max-md:order-5" value={[i]} onValueChange={(v) => { const n = (v as number[])[0]; if (n !== undefined) setI(n); }}>
            {firms.items.map((f, k) => (
              <AccordionItem key={f.title} value={k} className={cn('acc-i not-last:border-b-0', k === i && 'is-on')}>
                <AccordionPrimitive.Header className="flex">
                  <AccordionPrimitive.Trigger className="acc-h text-ink outline-none">
                    <span>{f.title}</span><Plus className="ic" strokeWidth={1.6} />
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="pb-5 text-[15px] leading-[1.6] text-mute"><p className="max-w-[46ch]">{f.text}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="firms-card max-md:order-4 max-md:mt-8" data-in>
          {firms.items.map((f, k) => (
            <Image key={f.img} className={cn('fc-img', k === i && 'is-on')} src={photo(f.img)} placeholder="blur" alt={f.alt} fill quality={90} sizes="(max-width: 1024px) 100vw, 620px" />
          ))}
          <div className="fc-ui">
            <div className="fc-prompt">
              <span className="mono fc-k">What your clients search</span>
              <p>{typed}</p>
              <div className="fc-meta">
                <span className="fc-plus"><Plus className="ic" strokeWidth={1.6} /></span>
                <span className="fc-model"><Brand name={it.engine} />{it.engine === 'chatgpt' ? 'ChatGPT' : 'Google'}</span>
              </div>
            </div>
            <div className="fc-chips">
              <span><Brand name="google" />Google</span>
              <span><Brand name="meta" />Meta Ads</span>
              <span><Brand name="instagram" />Instagram</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
