import { NavLink } from 'react-router-dom';
import { cn } from '../../utils/cn';

export default function NavItems({ items, onNavigate, variant = 'sidebar' }) {
  return (
    <nav className={variant === 'sidebar' ? 'flex flex-col gap-1' : 'flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-1'}>
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} onClick={onNavigate}
          className={({ isActive }) => cn(
            'flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors',
            variant === 'sidebar'
              ? isActive ? 'bg-brand text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              : isActive ? 'bg-brand-light text-brand' : 'text-ink hover:bg-surface-blue'
          )}>
          {Icon && <Icon className="h-5 w-5 shrink-0" />}
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
