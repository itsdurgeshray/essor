import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Glyph = 'arrow' | 'dots' | 'right';

export function DotsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="6" r="1.7" /><circle cx="6" cy="12" r="1.7" /><circle cx="18" cy="12" r="1.7" /><circle cx="12" cy="18" r="1.7" /><circle cx="12" cy="12" r="1.7" />
    </svg>
  );
}

export function Square({ glyph = 'arrow', size = 'md', invert = false }: { glyph?: Glyph; size?: 'sm' | 'md' | 'lg'; invert?: boolean }) {
  const box = size === 'sm' ? 'size-8 rounded-[7px]' : size === 'lg' ? 'size-10 rounded-[8px]' : 'size-9 rounded-[8px]';
  return (
    <span className={cn('btn-sq grid shrink-0 place-items-center transition-transform duration-500 ease-essor group-hover/button:rotate-90', invert ? 'bg-ink text-white' : 'bg-white text-ink', box)}>
      {glyph === 'dots' ? <DotsIcon className="size-4" /> : glyph === 'right' ? <ArrowRight className="size-4" strokeWidth={1.6} /> : <ArrowUpRight className="size-4" strokeWidth={1.6} />}
    </span>
  );
}

/** Essor CTA: shadcn buttonVariants on an anchor, dark with a white icon square. */
export function Cta({ href, children, glyph = 'arrow', size = 'md', invert = false, className }: { href: string; children: React.ReactNode; glyph?: Glyph; size?: 'sm' | 'md' | 'lg'; invert?: boolean; className?: string }) {
  return (
    <a href={href} className={cn('group/button', buttonVariants({ variant: 'dark', size: size === 'sm' ? 'e-sm' : size === 'lg' ? 'e-lg' : 'e-md' }), invert && 'bg-white text-ink shadow-none hover:bg-white/90', className)}>
      <span>{children}</span>
      <Square glyph={glyph} size={size} invert={invert} />
    </a>
  );
}

export function GlassLink({ href, children, size = 'md', className }: { href: string; children: React.ReactNode; size?: 'md' | 'lg'; className?: string }) {
  return (
    <a href={href} className={cn(buttonVariants({ variant: 'glass', size: size === 'lg' ? 'e-pill-lg' : 'e-pill' }), className)}>
      {children}
    </a>
  );
}

