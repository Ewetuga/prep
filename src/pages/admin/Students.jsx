import DataListPage from '../../components/dashboard/DataListPage';
import StatusBadge from '../../components/common/StatusBadge';
import Badge from '../../components/common/Badge';
import { adminStudents } from '../../data/mock';

export default function Students() {
  return <DataListPage title="Students" subtitle="Sample student records for layout demonstration." rows={adminStudents} searchKeys={['name', 'email']} statusKey="status" statusOptions={['Active', 'Trial', 'Expired', 'Suspended']}
    columns={[
      { key: 'name', header: 'Student', render: (r) => <div><p className="font-medium text-navy">{r.name}</p><p className="text-xs text-ink-muted">{r.email}</p></div> },
      { key: 'exam', header: 'Exam', render: (r) => <Badge tone="brand">{r.exam}</Badge> },
      { key: 'plan', header: 'Plan' },
      { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      { key: 'joined', header: 'Joined' },
    ]} />;
}
