import { Link } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import StatCard from '../../components/cards/StatCard';
import { resultsHistory } from '../../data/mock';
import { useAttempts } from '../../context/AttemptContext';

export default function Results() {
  const { attempts } = useAttempts();
  const rows = [...attempts.map((a) => ({ ...a, fresh: true })), ...resultsHistory];
  const best = Math.max(...rows.map((r) => r.score));
  const avg = Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length);
  return (
    <div className="container-page">
      <PageHeader title="Results" subtitle="Your examination and practice history (sample history plus attempts made in this session)." actions={<Button as={Link} to="/dashboard/mock-exams">Take another mock</Button>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={ClipboardCheck} label="Attempts" value={rows.length} />
        <StatCard icon={ClipboardCheck} label="Best score" value={`${best}%`} />
        <StatCard icon={ClipboardCheck} label="Average" value={`${avg}%`} />
      </div>
      {rows.length === 0 ? <EmptyState title="No results yet" description="Complete a practice session or mock exam to see results here." /> : (
        <Card padded={false}>
          <Table rows={rows} columns={[
            { key: 'title', header: 'Examination', render: (r) => <span className="font-medium text-navy">{r.title} {r.fresh && <Badge tone="success" className="ml-1">New</Badge>}</span> },
            { key: 'exam', header: 'Type', render: (r) => <Badge tone="brand">{r.exam}</Badge> },
            { key: 'date', header: 'Date' },
            { key: 'minutes', header: 'Time', render: (r) => `${r.minutes} min` },
            { key: 'score', header: 'Score', render: (r) => <span className={`font-bold ${r.score >= 70 ? 'text-success' : r.score >= 50 ? 'text-amber-600' : 'text-danger'}`}>{r.score}%</span> },
          ]} />
        </Card>
      )}
    </div>
  );
}
