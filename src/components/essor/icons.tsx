import type { BrandIcon } from '@/content/site';
import { cn } from '@/lib/utils';

export function Brand({ name, className }: { name: BrandIcon; className?: string }) {
  return (
    <svg className={cn('bi', name === 'chatgpt' && 'bi-gpt', className)} aria-hidden="true">
      <use href={`#b-${name}`} />
    </svg>
  );
}

export function EssorMark({ className }: { className?: string }) {
  return (
    <svg className={cn('core-mark', className)} aria-hidden="true">
      <use href="#b-essor" />
    </svg>
  );
}
