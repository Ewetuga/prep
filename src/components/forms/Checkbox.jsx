export default function Checkbox({ label, error, ...rest }) {
  return (
    <div>
      <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2 text-sm text-ink">
        <input type="checkbox" className="mt-0.5 h-5 w-5 rounded border-line text-brand focus:ring-brand" {...rest} />
        <span>{label}</span>
      </label>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
