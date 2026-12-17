import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../utils/cn';
import { fieldBase } from './Input';

export default function PasswordInput({ label, error, hint, id, className, ...rest }) {
  const auto = useId(); const fid = id || auto;
  const [show, setShow] = useState(false);
  return (
    <div className="w-full">
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <div className="relative">
        <input id={fid} type={show ? 'text' : 'password'} className={cn(fieldBase, 'pr-12', error ? 'border-danger' : 'border-line', className)} aria-invalid={!!error} {...rest} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:text-navy">
          {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>
      {error ? <p className="mt-1 text-xs text-danger">{error}</p> : hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
