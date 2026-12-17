import { useState } from 'react';
import toast from 'react-hot-toast';
import { Inbox } from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Tabs from '../components/common/Tabs';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Pagination from '../components/common/Pagination';
import Table from '../components/common/Table';
import Skeleton from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import DropdownMenu from '../components/common/DropdownMenu';
import Input from '../components/forms/Input';
import Select from '../components/forms/Select';
import ScoreChart from '../components/dashboard/ScoreChart';
import { mockExams, mockScores } from '../data/mock';

// Internal showcase of the component library (route: /design-system).
export default function DesignSystem() {
  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [tab, setTab] = useState('a');
  const [page, setPage] = useState(1);
  const Section = ({ title, children }) => <section className="space-y-3"><h4>{title}</h4>{children}</section>;
  return (
    <div className="container-page space-y-8 py-8">
      <h2>PrepUp design system</h2>
      <Section title="Buttons">
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button><Button variant="navy">Navy</Button><Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button><Button disabled>Disabled</Button><Button loading>Loading</Button>
        </div>
      </Section>
      <Section title="Badges">
        <div className="flex flex-wrap gap-2"><Badge>Neutral</Badge><Badge tone="brand">Brand</Badge><Badge tone="success">Success</Badge><Badge tone="warning">Warning</Badge><Badge tone="danger">Danger</Badge></div>
      </Section>
      <Section title="Form controls">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Email" placeholder="you@example.com" hint="We never share your email." />
          <Select label="Examination" placeholder="Select exam" options={mockExams.map((e) => ({ value: e.id, label: e.name }))} />
          <Input label="With error" error="This field is required" />
          <Input label="Disabled" disabled value="Disabled" readOnly />
        </div>
      </Section>
      <Section title="Overlays & feedback">
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setModal(true)}>Open modal</Button>
          <Button variant="secondary" onClick={() => setConfirm(true)}>Confirm dialog</Button>
          <Button variant="secondary" onClick={() => toast.success('Saved successfully')}>Toast</Button>
          <DropdownMenu label="Menu" align="left" items={[{ label: 'Profile' }, { label: 'Settings' }]} />
        </div>
        <Modal open={modal} onClose={() => setModal(false)} title="Example modal" footer={<Button onClick={() => setModal(false)}>Done</Button>}>Modal content.</Modal>
        <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={() => toast('Confirmed')} message="This action cannot be undone." danger confirmLabel="Delete" />
      </Section>
      <Section title="Navigation">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Dashboard', to: '/dashboard' }, { label: 'Results' }]} />
        <Tabs value={tab} onChange={setTab} tabs={[{ value: 'a', label: 'Overview' }, { value: 'b', label: 'Subjects' }, { value: 'c', label: 'History' }]} />
        <Pagination page={page} totalPages={5} onChange={setPage} />
      </Section>
      <Section title="Table">
        <Table rows={mockExams} columns={[
          { key: 'name', header: 'Exam' }, { key: 'subjects', header: 'Subjects' },
          { key: 'status', header: 'Status', render: (r) => <Badge tone={r.status === 'Available' ? 'success' : 'warning'}>{r.status}</Badge> },
        ]} />
      </Section>
      <Section title="Loading & empty states">
        <Card><Skeleton className="h-5 w-1/3" /><Skeleton className="mt-3" /><Skeleton className="mt-2 w-2/3" /></Card>
        <EmptyState icon={Inbox} title="Nothing here yet" description="Items you add will show up here." action={<Button size="sm">Add item</Button>} />
      </Section>
      <Section title="Chart"><Card><ScoreChart data={mockScores} /></Card></Section>
    </div>
  );
}
