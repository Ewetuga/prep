import DataListPage from '../../components/dashboard/DataListPage';
import StatusBadge from '../../components/common/StatusBadge';
import StatCard from '../../components/cards/StatCard';
import { CreditCard } from 'lucide-react';
import { adminStudents } from '../../data/mock';

const rows = adminStudents.map((s) => ({ id: s.id, name: s.name, plan: s.plan, status: s.status, started: s.joined, ends: s.plan === 'Free Trial' ? '+21 days' : s.plan === 'Quarterly' ? '+3 months' : '+1 month' }));
export default function Subscriptions() {
  const count = (st) => rows.filter((r) => r.status === st).length;
  return <DataListPage title="Subscriptions" subtitle="Plans and renewal status (sample)." rows={rows} searchKeys={['name', 'plan']} statusKey="status" statusOptions={['Active', 'Trial', 'Expired', 'Suspended']}
    stats={<div className="mb-5 grid gap-4 sm:grid-cols-3"><StatCard icon={CreditCard} label="Active" value={count('Active')} /><StatCard icon={CreditCard} label="On trial" value={count('Trial')} /><StatCard icon={CreditCard} label="Expired" value={count('Expired')} /></div>}
    columns={[{ key: 'name', header: 'Student' }, { key: 'plan', header: 'Plan' }, { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }, { key: 'started', header: 'Started' }, { key: 'ends', header: 'Term' }]} />;
}
