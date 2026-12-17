import { cn } from '../../utils/cn';

export default function Card({ className, padded = true, children, ...rest }) {
  return (
    <div className={cn('rounded-lg border border-line bg-white shadow-card', padded && 'p-5 sm:p-6', className)} {...rest}>
      {children}
    </div>
  );
}
