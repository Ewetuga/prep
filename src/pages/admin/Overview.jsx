import { Link } from 'react-router-dom';
import { Users, Wallet, HelpCircle, CreditCard, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import StatCard from '../../components/cards/StatCard';
import ChartCard from '../../components/common/ChartCard';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/common/StatusBadge';
import { revenueData, adminStudents, questionBank } from '../../data/mock';
import { naira } from '../../utils/validators';

export default function Overview() {
  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader title="Admin overview" subtitle="Platform health at a glance (sample data)." actions={<Button as={Link} to="/admin/questions"><HelpCircle className="h-4 w-4" />Manage questions</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Students" value="453" hint="+140 this month" />
        <StatCard icon={CreditCard} label="Active subscriptions" value="198" />
        <StatCard icon={Wallet} label="Revenue (Nov)" value={naira(189000)} hint="+21% vs Oct" />
        <StatCard icon={HelpCircle} label="Questions in bank" value={questionBank.length} hint="Sample set" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><ChartCard title="Revenue" subtitle="Last 6 months (₦)">
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" /><XAxis dataKey="month" fontSize={12} stroke="#64748B" /><YAxis fontSize={12} stroke="#64748B" tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => naira(v)} />
            <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="#EAF1FF" strokeWidth={3} /></AreaChart></ResponsiveContainer></div>
        </ChartCard></div>
        <Card>
          <div className="flex items-center justify-between"><h4>Recent students</h4><Link to="/admin/students" className="flex items-center gap-1 text-sm font-semibold text-brand">View all<ArrowRight className="h-4 w-4" /></Link></div>
          <ul className="mt-4 space-y-3">{adminStudents.slice(0, 5).map((s) => <li key={s.id} className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="truncate text-sm font-medium text-navy">{s.name}</p><p className="text-xs text-ink-muted">{s.exam} • {s.joined}</p></div><StatusBadge status={s.status} /></li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
