import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Input from '../../components/forms/Input';
import Switch from '../../components/forms/Switch';
import Button from '../../components/common/Button';

export default function Settings() {
  const [s, setS] = useState({ name: 'PrepUp', email: 'support@prepup.com.ng', trial: '21', registrations: true, maintenance: false });
  return (
    <div className="container-page max-w-3xl">
      <PageHeader title="Platform settings" subtitle="General configuration (not saved anywhere in this preview)." />
      <Card className="space-y-4">
        <Input label="Platform name" value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} />
        <Input label="Support email" value={s.email} onChange={(e) => setS({ ...s, email: e.target.value })} />
        <Input label="Free trial length (days)" type="number" min="0" value={s.trial} onChange={(e) => setS({ ...s, trial: e.target.value })} />
        <div className="divide-y divide-line">
          <Switch label="Allow new registrations" checked={s.registrations} onChange={(v) => setS({ ...s, registrations: v })} />
          <Switch label="Maintenance mode" description="Shows a maintenance notice to students" checked={s.maintenance} onChange={(v) => setS({ ...s, maintenance: v })} />
        </div>
        <Button onClick={() => toast.success('Settings saved (demo).')}>Save settings</Button>
      </Card>
    </div>
  );
}
