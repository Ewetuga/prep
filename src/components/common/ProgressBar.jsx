import { cn } from '../../utils/cn';

export default function ProgressBar({ value, tone = 'brand', className }) {
  const colors = { brand: 'bg-brand', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger' };
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-surface-blue', className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn('h-full rounded-full transition-all', colors[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
