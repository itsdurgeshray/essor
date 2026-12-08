import {
  LayoutTemplate, Radar, Inbox, Filter, MapPin, BadgeCheck, Globe, Search, Megaphone, MessageCircle,
  CalendarCheck, Plus, ShieldCheck, Clock, Lock, Sparkles, Code2, Palette, TrendingUp, Crown, type LucideIcon,
} from 'lucide-react';
import { Brand } from './icons';
import type { BrandIcon } from '@/content/site';
import { cn } from '@/lib/utils';

const LUCIDE: Record<string, LucideIcon> = {
  layout: LayoutTemplate, radar: Radar, inbox: Inbox, filter: Filter, pin: MapPin, signed: BadgeCheck,
  web: Globe, rank: Search, ads: Megaphone, crm: MessageCircle, calls: CalendarCheck, plus: Plus,
  shield: ShieldCheck, clock: Clock, lock: Lock, sparkles: Sparkles, code: Code2, palette: Palette, search: Search,
  megaphone: Megaphone, badge: BadgeCheck, trending: TrendingUp, crown: Crown,
};
const BRANDS: Record<string, BrandIcon> = { youtube: 'youtube', meta: 'meta', social: 'instagram', google: 'google', chatgpt: 'chatgpt' };

/** One icon vocabulary for the page: lucide line icons, or a real brand mark where it reads better. */
export function Glyph({ name, className, stroke = 1.6 }: { name: string; className?: string; stroke?: number }) {
  if (BRANDS[name]) return <Brand name={BRANDS[name]} className={cn('size-4', className)} />;
  const I = LUCIDE[name] ?? Sparkles;
  return <I className={cn('size-4', className)} strokeWidth={stroke} aria-hidden="true" />;
}
