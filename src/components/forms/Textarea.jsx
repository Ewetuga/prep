import { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn';
import { fieldBase } from './Input';

const Textarea = forwardRef(function Textarea({ label, error, hint, className, id, rows = 4, ...rest }, ref) {
  const auto = useId(); const fid = id || auto;
  return (
    <div className="w-full">
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <textarea ref={ref} id={fid} rows={rows} className={cn(fieldBase, 'py-2.5', error ? 'border-danger' : 'border-line', className)} {...rest} />
      {error ? <p className="mt-1 text-xs text-danger">{error}</p> : hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
});
export default Textarea;
