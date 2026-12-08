import fs from 'node:fs';
import path from 'node:path';

// Server component. Mark geometry (viewBox 0 0 303.2 203.2): the two tails leave the right edge at
// y 74.9 to 93.4 and y 108.5 to 127.6. They continue as bars to the edge of the container.
const mark = fs.readFileSync(path.join(process.cwd(), 'src/lib/essor-mark-path.txt'), 'utf8').trim();
const H = 203.2;
const tails = [[74.9, 93.4], [108.5, 127.6]];

export function EssorTail() {
  return (
    <div className="flex h-[clamp(84px,15vw,216px)] w-full items-stretch pl-[calc((100%-min(100%,var(--wrap)+var(--gut)*2))/2+var(--gut))]" aria-hidden="true">
      <svg viewBox="0 0 303.2 203.2" className="h-full w-auto shrink-0 text-white" preserveAspectRatio="xMinYMid meet">
        <path fill="currentColor" d={mark} />
      </svg>
      <div className="relative -ml-px flex-1">
        {tails.map(([a, b]) => (
          <span key={a} className="absolute right-0 left-0 bg-white" style={{ top: `${(a / H) * 100}%`, height: `${((b - a) / H) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
