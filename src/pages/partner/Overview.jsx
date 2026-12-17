import { useState } from 'react';
import toast from 'react-hot-toast';
import { Users, Wallet, TrendingUp, Percent, Copy, Check } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import StatCard from '../../components/cards/StatCard';
import ChartCard from '../../components/common/ChartCard';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { partnerEarnings, partnerReferrals } from '../../data/mock';
import { naira } from '../../utils/validators';

export default function Overview() {
  const [copied, setCopied] = useState(false);
  const link = 'https://prepup.com.ng/register?ref=BRIGHT10';
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); toast.success('Referral link copied'); setTimeout(() => setCopied(false), 2000); }
    catch { toast.error('Could not copy. Select the link and copy it manually.'); }
  };
  const converted = partnerReferrals.filter((r) => r.status === 'Converted').length;
  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader title="Partner overview" subtitle="Track referrals and commissions (sample data)." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total referrals" value={partnerReferrals.length} />
        <StatCard icon={TrendingUp} label="Converted" value={converted} hint={`${Math.round((converted / partnerReferrals.length) * 100)}% conversion`} />
        <StatCard icon={Wallet} label="Total earned" value={naira(26400)} />
        <StatCard icon={Percent} label="Commission rate" value="10%" hint="Sample rate" />
      </div>
      <Card className="mt-6">
        <h4>Your referral link</h4>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row"><div className="flex min-h-[44px] flex-1 items-center overflow-x-auto rounded-md border border-line bg-surface-soft px-3 text-sm">{link}</div><Button onClick={copy} variant="secondary">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Copied' : 'Copy link'}</Button></div>
      </Card>
      <div className="mt-6"><ChartCard title="Monthly earnings" subtitle="Commission in ₦">
        <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={partnerEarnings} margin={{ left: 0, right: 8 }}><CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" /><XAxis dataKey="month" fontSize={12} stroke="#64748B" /><YAxis fontSize={12} stroke="#64748B" tickFormatter={(v) => `${v / 1000}k`} /><Tooltip formatter={(v) => naira(v)} /><Bar dataKey="amount" fill="#2563EB" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
      </ChartCard></div>
    </div>
  );
}
