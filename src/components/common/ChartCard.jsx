import Card from './Card';

export default function ChartCard({ title, subtitle, children, action }) {
  return (
    <Card>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div><h4>{title}</h4>{subtitle && <p className="text-sm text-ink-muted">{subtitle}</p>}</div>{action}
      </div>
      {children}
    </Card>
  );
}
