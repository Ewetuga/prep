import { useState } from 'react';
import { Link } from 'react-router-dom';
import Tabs from '../../components/common/Tabs';
import ExamCard from '../../components/cards/ExamCard';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import { examTypes, subjects } from '../../data/mock';

export default function Examinations() {
  const [tab, setTab] = useState('all');
  const list = tab === 'all' ? examTypes : examTypes.filter((e) => e.key === tab);
  return (
    <>
      <section className="bg-gradient-to-b from-surface-soft to-white py-16 text-center">
        <div className="container-page max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-brand">Examinations</p><h1 className="mt-2">Choose your examination</h1><p className="mt-4 text-lg text-ink-muted">Practise past questions and take mocks for the exams that matter most.</p></div>
      </section>
      <section className="container-page py-12">
        <Tabs value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'All exams' }, ...examTypes.map((e) => ({ value: e.key, label: e.name }))]} />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((e) => <ExamCard key={e.key} exam={e} action={e.status === 'Available' && <Button as={Link} to="/register" size="sm" variant="secondary" className="w-full">Start practising</Button>} />)}
        </div>
      </section>
      <section className="bg-surface-soft py-14">
        <div className="container-page">
          <SectionHeading title="Subjects covered" subtitle="Core subjects available now, with more being added." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {subjects.map((s) => (
              <div key={s.name} className="rounded-lg border border-line bg-white p-5 shadow-card">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.color}`}>{s.name}</span>
                <ul className="mt-3 space-y-1 text-sm text-ink-muted">{s.topics.map((t) => <li key={t}>• {t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
