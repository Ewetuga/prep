import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Wallet, Clock, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import StatCard from '../../components/cards/StatCard';
import ChartCard from '../../components/common/ChartCard';
import Table from '../../components/common/Table';
import { partnerEarnings, partnerReferrals } from '../../data/mock';
import { naira } from '../../utils/validators';

export default function Earnings() {
  const paid = partnerEarnings.reduce((s, e) => s + e.amount, 0);
  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader title="Earnings" subtitle="Your commission history (sample data)." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={Wallet} label="Lifetime earnings" value={naira(paid)} />
        <StatCard icon={CheckCircle2} label="Available balance" value={naira(11400)} />
        <StatCard icon={Clock} label="Pending" value={naira(1500)} hint="Awaiting trial conversion" />
      </div>
      <div className="mt-6"><ChartCard title="Earnings trend">
        <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={partnerEarnings} margin={{ left: 0, right: 8 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" /><XAxis dataKey="month" fontSize={12} stroke="#64748B" /><YAxis fontSize={12} stroke="#64748B" tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => naira(v)} /><Line dataKey="amount" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} /></LineChart></ResponsiveContainer></div>
      </ChartCard></div>
      <h4 className="mb-3 mt-6">Commission breakdown</h4>
      <Table rows={partnerReferrals.filter((r) => r.commission > 0)} columns={[{ key: 'name', header: 'Student' }, { key: 'date', header: 'Date' }, { key: 'plan', header: 'Plan' }, { key: 'commission', header: 'Commission', render: (r) => <span className="font-semibold text-success">{naira(r.commission)}</span> }]} />
    </div>
  );
}
