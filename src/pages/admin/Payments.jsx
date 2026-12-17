import { Wallet } from 'lucide-react';
import DataListPage from '../../components/dashboard/DataListPage';
import StatusBadge from '../../components/common/StatusBadge';
import StatCard from '../../components/cards/StatCard';
import { adminPayments } from '../../data/mock';
import { naira } from '../../utils/validators';

export default function Payments() {
  const total = adminPayments.filter((p) => p.status === 'Successful').reduce((s, p) => s + p.amount, 0);
  return <DataListPage title="Payments" subtitle="Sample transactions. No payment gateway is connected." rows={adminPayments} searchKeys={['id', 'student']} statusKey="status" statusOptions={['Successful', 'Pending', 'Failed']}
    stats={<div className="mb-5 grid gap-4 sm:grid-cols-3"><StatCard icon={Wallet} label="Successful volume" value={naira(total)} /><StatCard icon={Wallet} label="Pending" value={adminPayments.filter((p) => p.status === 'Pending').length} /><StatCard icon={Wallet} label="Failed" value={adminPayments.filter((p) => p.status === 'Failed').length} /></div>}
    columns={[{ key: 'id', header: 'Reference' }, { key: 'student', header: 'Student' }, { key: 'amount', header: 'Amount', render: (r) => <span className="font-semibold">{naira(r.amount)}</span> }, { key: 'method', header: 'Method' }, { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }, { key: 'date', header: 'Date' }]} />;
}
