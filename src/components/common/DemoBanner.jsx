import { Info } from 'lucide-react';

export default function DemoBanner({ children = 'No Panic, Just PrepUp!' }) {
  return (
    <div className="mb-6 flex items-start gap-2 rounded-md border border-brand/20 bg-brand-light px-4 py-3 text-sm text-navy">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span>{children}</span>
    </div>
  );
}
