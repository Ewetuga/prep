import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';
import { Download } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import ChartCard from '../../components/common/ChartCard';
import Button from '../../components/common/Button';
import { revenueData, signupData } from '../../data/mock';
import { naira } from '../../utils/validators';

const mix = [{ name: 'Free Trial', value: 140 }, { name: 'Monthly', value: 96 }, { name: 'Quarterly', value: 102 }];
const colors = ['#93C5FD', '#2563EB', '#101D3A'];
const axis = { fontSize: 12, stroke: '#64748B' };

export default function Reports() {
  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader title="Reports" subtitle="Growth and revenue (sample data)." actions={<Button variant="secondary" onClick={() => toast('Export is not connected yet.')}><Download className="h-4 w-4" />Export</Button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly sign-ups"><div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={signupData} margin={{ left: -16, right: 8 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" /><XAxis dataKey="month" {...axis} /><YAxis {...axis} /><Tooltip /><Line dataKey="signups" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} /></LineChart></ResponsiveContainer></div></ChartCard>
        <ChartCard title="Monthly revenue"><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={revenueData} margin={{ left: 0, right: 8 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" /><XAxis dataKey="month" {...axis} /><YAxis {...axis} tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => naira(v)} /><Bar dataKey="revenue" fill="#101D3A" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></ChartCard>
        <ChartCard title="Plan mix"><div className="h-64"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={mix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>{mix.map((m, i) => <Cell key={m.name} fill={colors[i]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></div></ChartCard>
      </div>
    </div>
  );
}
