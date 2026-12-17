import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-line rounded-lg border border-line bg-white">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
            className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 text-left font-semibold text-navy hover:bg-surface-soft">
            {it.q}<ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-ink-muted">{it.a}</p>}
        </div>
      ))}
    </div>
  );
}
