import Card from '../common/Card';

export default function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <Card className="flex items-start gap-4">
      {Icon && <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-light text-brand"><Icon className="h-5 w-5" /></span>}
      <div className="min-w-0">
        <p className="text-sm text-ink-muted">{label}</p>
        <p className="text-2xl font-bold text-navy">{value}</p>
        {hint && <p className="text-xs text-ink-muted">{hint}</p>}
      </div>
    </Card>
  );
}
