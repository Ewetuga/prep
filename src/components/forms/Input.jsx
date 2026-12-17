import { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn';

export const fieldBase = 'w-full min-h-[44px] rounded-md border bg-white px-3 text-sm text-ink placeholder:text-slate-400 transition-colors hover:border-slate-300 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400';

const Input = forwardRef(function Input({ label, error, hint, className, id, ...rest }, ref) {
  const auto = useId();
  const fid = id || auto;
  return (
    <div className="w-full">
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <input ref={ref} id={fid} className={cn(fieldBase, error ? 'border-danger' : 'border-line', className)} aria-invalid={!!error} {...rest} />
      {error ? <p className="mt-1 text-xs text-danger">{error}</p> : hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
});
export default Input;
