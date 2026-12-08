import { team } from '@/content/site';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { EssorMark } from '@/components/essor/icons';

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

export function Team() {
  return (
    <section className="pb-[120px] max-md:pb-[88px]" id="team">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="h2" data-in>{team.title}<br /><span className="mute">{team.mute}</span></h2>
        </header>

        <div className="grid grid-cols-5 gap-3 max-lg:grid-cols-3 max-md:grid-cols-2" data-in>
          {team.members.map((m, i) => (
            <figure key={i} className="m-0">
              <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[22px] max-md:aspect-square bg-[linear-gradient(160deg,#ECE9E2,#DEDAD1)] ring-1 ring-ink/[.06]">
                <Avatar className="size-full rounded-none after:hidden">
                  {m.photo && <AvatarImage src={m.photo} alt={m.name} className="rounded-none object-cover" />}
                  <AvatarFallback className="rounded-none bg-transparent text-[44px] font-light tracking-[-0.04em] text-ink/30">{initials(m.name)}</AvatarFallback>
                </Avatar>
              </div>
              <figcaption className="mt-4">
                <b className="block text-[17px] font-normal tracking-[-0.02em] text-ink">{m.name}</b>
                <span className="text-[14px] text-mute">{m.role}</span>
              </figcaption>
            </figure>
          ))}
          <div className="flex aspect-[4/5] flex-col justify-between rounded-[22px] bg-ink p-6 text-white max-lg:col-span-1 max-md:col-span-2 max-md:aspect-auto max-md:min-h-[150px]">
            <span className="grid size-11 place-items-center rounded-[12px] bg-white/10"><EssorMark className="h-[18px] w-[22px] text-white" /></span>
            <div>
              <b className="block text-[44px] font-normal leading-none tracking-[-0.045em]">{team.extra.value}</b>
              <p className="mt-3 text-[14px] leading-[1.45] text-white/65">{team.extra.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
