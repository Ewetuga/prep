
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark active:bg-brand-dark',
  navy: 'bg-navy text-white hover:bg-[#1a2c55]',
  secondary: 'bg-white text-navy border border-line hover:bg-surface-soft',
  ghost: 'text-ink hover:bg-surface-blue',
  danger: 'bg-danger text-white hover:bg-red-700',
};

const sizes = {
  sm: 'min-h-[36px] px-3 text-sm',
  md: 'min-h-[44px] px-5 text-sm',
  lg: 'min-h-[48px] px-6 text-base',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  className,
  children,
  as: Tag = 'button',
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <Tag
      disabled={Tag === 'button' ? isDisabled : undefined}
      aria-disabled={Tag !== 'button' ? isDisabled : undefined}
      tabIndex={Tag !== 'button' && isDisabled ? -1 : undefined}
      onClick={(event) => {
        if (isDisabled) {
          event.preventDefault();
          return;
        }

        onClick?.(event);
      }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-50',
        isDisabled && 'cursor-not-allowed opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </Tag>
  );
}
