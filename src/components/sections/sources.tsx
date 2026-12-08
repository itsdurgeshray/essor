import { sources } from '@/content/site';
import { Brand } from '@/components/essor/icons';

export function Sources() {
  return (
    <section className="sources">
      <p className="sources-k">{sources.line}</p>
      <ul className="sources-row" aria-label="Channels">
        {sources.items.map((s) => <li key={s.label}><Brand name={s.icon} />{s.label}</li>)}
      </ul>
    </section>
  );
}
