import { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowDownToLine } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/forms/Input';
import StatusBadge from '../../components/common/StatusBadge';
import { partnerWithdrawals } from '../../data/mock';
import { naira } from '../../utils/validators';

const BALANCE = 11400;
const MIN = 5000;

export default function Withdrawals() {
  const [rows, setRows] = useState(partnerWithdrawals);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [err, setErr] = useState('');
  const [balance, setBalance] = useState(BALANCE);
  const submit = () => {
    const n = Number(amount);
    if (!n || n < MIN) return setErr(`Minimum withdrawal is ${naira(MIN)}`);
    if (n > balance) return setErr('Amount is more than your available balance');
    setRows((p) => [{ id: `WD-${300 + p.length}`, amount: n, bank: 'GTBank ••••4821', status: 'Pending', date: 'Today' }, ...p]);
    setBalance((b) => b - n); setOpen(false); setAmount(''); setErr(''); toast.success('Withdrawal requested (demo — no money moves).');
  };
  return (
    <div className="container-page">
      <DemoBanner>Demo only — no real withdrawals are processed.</DemoBanner>
      <PageHeader title="Withdrawals" subtitle="Request payouts to your bank account." />
      <Card className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-sm text-ink-muted">Available balance</p><p className="text-3xl font-extrabold text-navy">{naira(balance)}</p></div>
        <Button onClick={() => setOpen(true)} disabled={balance < MIN}><ArrowDownToLine className="h-4 w-4" />Request withdrawal</Button>
      </Card>
      <Table rows={rows} columns={[{ key: 'id', header: 'Reference' }, { key: 'date', header: 'Date' }, { key: 'bank', header: 'Bank' }, { key: 'amount', header: 'Amount', render: (r) => naira(r.amount) }, { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }]} />
      <Modal open={open} onClose={() => setOpen(false)} title="Request withdrawal" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit}>Request</Button></>}>
        <Input label="Amount (₦)" type="number" inputMode="numeric" value={amount} onChange={(e) => { setAmount(e.target.value); setErr(''); }} error={err} hint={`Available: ${naira(balance)} • Minimum: ${naira(MIN)}`} />
      </Modal>
    </div>
  );
}
