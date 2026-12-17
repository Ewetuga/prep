import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Pagination({ page, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const btn = 'flex h-10 min-w-[40px] items-center justify-center rounded-md border px-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <nav className="flex flex-wrap items-center justify-center gap-1" aria-label="Pagination">
      <button className={cn(btn, 'border-line hover:bg-surface-soft')} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></button>
      {pages.map((p) => (
        <button key={p} onClick={() => onChange(p)} aria-current={p === page ? 'page' : undefined}
          className={cn(btn, p === page ? 'border-brand bg-brand text-white' : 'border-line hover:bg-surface-soft')}>{p}</button>
      ))}
      <button className={cn(btn, 'border-line hover:bg-surface-soft')} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight className="h-4 w-4" /></button>
    </nav>
  );
}
