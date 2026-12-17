import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import PageHeader from '../common/PageHeader';
import Card from '../common/Card';
import Table from '../common/Table';
import Pagination from '../common/Pagination';
import EmptyState from '../common/EmptyState';
import Input from '../forms/Input';
import Select from '../forms/Select';
import DemoBanner from '../common/DemoBanner';

// Generic searchable / filterable / paginated list used by several admin & partner pages.
export default function DataListPage({ title, subtitle, actions, stats, rows, columns, searchKeys, statusKey, statusOptions, pageSize = 8, extra }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const list = useMemo(() => rows.filter((r) =>
    (!status || r[statusKey] === status) &&
    (!q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q.toLowerCase())))), [rows, q, status, statusKey, searchKeys]);
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  const shown = list.slice((page - 1) * pageSize, page * pageSize);
  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      {stats}
      <Card className="mb-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative sm:col-span-2"><Search className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-ink-muted" /><Input label="Search" className="pl-9" placeholder="Search…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} /></div>
          {statusOptions && <Select label="Status" placeholder="All statuses" options={statusOptions.map((s) => ({ value: s, label: s }))} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} />}
        </div>
      </Card>
      {shown.length === 0 ? <EmptyState title="Nothing found" description="Try a different search or filter." /> : <Table rows={shown} columns={columns} />}
      {list.length > pageSize && <div className="mt-5"><Pagination page={page} totalPages={pages} onChange={setPage} /></div>}
      {extra}
    </div>
  );
}
