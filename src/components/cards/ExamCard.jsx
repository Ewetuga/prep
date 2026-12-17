import { Clock, CalendarRange } from 'lucide-react';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';

export default function ExamCard({ exam, action }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-2">
        <div><h3 className="text-lg">{exam.name}</h3><p className="text-xs text-ink-muted">{exam.full}</p></div>
        <StatusBadge status={exam.status} />
      </div>
      <p className="mt-3 flex-1 text-sm text-ink-muted">{exam.desc}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{exam.subjects.map((s) => <span key={s} className="rounded-full bg-surface-blue px-2.5 py-0.5 text-xs font-medium text-brand">{s}</span>)}</div>
      <div className="mt-4 flex items-center gap-4 text-xs text-ink-muted">
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{exam.duration} min</span>
        <span className="flex items-center gap-1"><CalendarRange className="h-3.5 w-3.5" />{exam.years}</span>
      </div>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}
