import { cn } from '../../utils/cn';

export default function Tabs({ tabs, value, onChange }) {
  return (
    <div className="-mx-1 overflow-x-auto" role="tablist">
      <div className="flex min-w-max gap-1 border-b border-line px-1">
        {tabs.map((t) => (
          <button
            key={t.value}
            role="tab"
            aria-selected={value === t.value}
            onClick={() => onChange(t.value)}
            className={cn(
              'min-h-[44px] border-b-2 px-4 text-sm font-semibold transition-colors',
              value === t.value ? 'border-brand text-brand' : 'border-transparent text-ink-muted hover:text-ink'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
