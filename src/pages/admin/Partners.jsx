import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';
import DataListPage from '../../components/dashboard/DataListPage';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/forms/Input';
import useForm from '../../hooks/useForm';
import { adminPartners } from '../../data/mock';
import { required, email, compose } from '../../utils/validators';
import { naira } from '../../utils/validators';

export default function Partners() {
  const [rows, setRows] = useState(adminPartners);
  const [open, setOpen] = useState(false);
  const { values, errors, handleChange, handleBlur, handleSubmit, reset } = useForm({ name: '', email: '', location: '' }, { name: required, email: compose(required, email), location: required });
  const add = (v) => { setRows((p) => [{ id: p.length + 1, name: v.name, location: v.location, code: v.name.split(' ')[0].toUpperCase().slice(0, 8) + '10', referrals: 0, earned: 0, status: 'Pending' }, ...p]); toast.success('Partner added (sample)'); setOpen(false); reset(); };
  return <DataListPage title="Partners" subtitle="Referral partners, tutors and campus representatives (sample)." rows={rows} searchKeys={['name', 'code', 'location']} statusKey="status" statusOptions={['Active', 'Pending']}
    actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" />Add partner</Button>}
    columns={[{ key: 'name', header: 'Partner', render: (r) => <div><p className="font-medium text-navy">{r.name}</p><p className="text-xs text-ink-muted">{r.location}</p></div> }, { key: 'code', header: 'Code' }, { key: 'referrals', header: 'Referrals' }, { key: 'earned', header: 'Earned', render: (r) => naira(r.earned) }, { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    extra={<Modal open={open} onClose={() => setOpen(false)} title="Add partner" footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSubmit(add)}>Add partner</Button></>}>
      <form className="space-y-4" onSubmit={handleSubmit(add)} noValidate>
        <Input label="Name" name="name" value={values.name} error={errors.name} onChange={handleChange} onBlur={handleBlur} />
        <Input label="Email" name="email" value={values.email} error={errors.email} onChange={handleChange} onBlur={handleBlur} />
        <Input label="Location" name="location" value={values.location} error={errors.location} onChange={handleChange} onBlur={handleBlur} />
      </form></Modal>} />;
}
