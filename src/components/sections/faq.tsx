'use client';
import { Plus } from 'lucide-react';
import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { faq } from '@/content/site';
import { Accordion, AccordionItem, AccordionContent } from '@/components/ui/accordion';
import { ScrollTrigger } from '@/lib/motion';

export function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-grid">
        <h2 className="h2" data-in>{faq.title}<br /><span className="mute">{faq.mute}</span></h2>
        <Accordion className="faq-list" defaultValue={[0]} onValueChange={() => setTimeout(() => ScrollTrigger.refresh(), 450)}>
          {faq.items.map((f, i) => (
            <AccordionItem key={f.q} value={i} className="qa not-last:border-b-0 group/qa">
              <AccordionPrimitive.Header className="flex">
                <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-center justify-between gap-6 py-[22px] text-left text-[18px] font-normal tracking-[-0.02em] text-ink/60 transition-[color,padding] duration-500 ease-essor outline-none hover:text-ink data-[panel-open]:pb-2 data-[panel-open]:font-medium data-[panel-open]:text-ink max-md:gap-4 max-md:py-[18px] max-md:text-[16px] max-md:data-[panel-open]:pb-1.5">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full ring-1 ring-ink/15 transition-colors duration-300 group-data-[open]/qa:bg-ink group-data-[open]/qa:text-white group-data-[open]/qa:ring-ink"><Plus className="size-4 transition-transform duration-500 ease-essor group-data-[open]/qa:rotate-45" strokeWidth={1.8} /></span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionContent className="pb-6 text-[15px] leading-[1.65] text-mute max-md:pb-5"><p className="max-w-[56ch] pr-10">{f.a}</p></AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
