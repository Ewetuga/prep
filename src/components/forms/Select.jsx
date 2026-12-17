import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { fieldBase } from './Input';

const Select = forwardRef(function Select({ label, error, options = [], placeholder, className, id, ...rest }, ref) {
  const auto = useId();
  const fid = id || auto;
  return (
    <div className="w-full">
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <div className="relative">
        <select ref={ref} id={fid} className={cn(fieldBase, 'appearance-none pr-9', error ? 'border-danger' : 'border-line', className)} {...rest}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
      </div>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
});
export default Select;
