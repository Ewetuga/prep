export default function Switch({ checked, onChange, label, description }) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 py-2">
      <span><span className="block text-sm font-medium text-ink">{label}</span>{description && <span className="block text-xs text-ink-muted">{description}</span>}</span>
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand' : 'bg-slate-300'}`}>
        <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </label>
  );
}
