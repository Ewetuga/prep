import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, FilterX } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Input from '../../components/forms/Input';
import Select from '../../components/forms/Select';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import QuestionImage from '../../components/common/QuestionImage';
import { subjects } from '../../data/mock';
import useQuestionBank from '../../hooks/useQuestionBank';
import useExamYears from '../../hooks/useExamYears';
import useSubjects from '../../hooks/useSubjects';
import useExaminations from '../../hooks/useExaminations';
const PAGE = 5;
const opts = (arr) => arr.map((v) => ({ value: v, label: v }));

export default function PastQuestions() {
  const { items: questionBank } = useQuestionBank();
  const { items: years } = useExamYears();
const { items: subjects } = useSubjects();
const { items: examinations } = useExaminations();
  const [f, setF] = useState({ q: '', exam: '', subject: '', year: '' });
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const set = (k) => (e) => { setF((p) => ({ ...p, [k]: e.target.value })); setPage(1); };
  const list = useMemo(() => questionBank.filter((x) =>
    (!f.exam || x.exam === f.exam) && (!f.subject || x.subject === f.subject) && (!f.year || String(x.year) === f.year) &&
    (!f.q || x.text.toLowerCase().includes(f.q.toLowerCase()))), [f, questionBank]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((page - 1) * PAGE, page * PAGE);

  return (
    <div className="container-page">
      <PageHeader title="Past questions" subtitle="Browse sample questions with answers and explanations." actions={<Button as={Link} to="/dashboard/practice">Practise instead</Button>} />
      <Card className="mb-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2"><Search className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-ink-muted" /><Input label="Search" placeholder="Search questions…" className="pl-9" value={f.q} onChange={set('q')} /></div>
         <Select
  label="Examination"
  placeholder="All exams"
  options={examinations.map((exam) => ({
    value: exam.code,
    label: exam.name,
  }))}
  value={f.exam}
  onChange={set('exam')}
/>
          <Select label="Subject" placeholder="All subjects" options={opts(subjects.map((s) => s.name))} value={f.subject} onChange={set('subject')} />
          <Select label="Year" placeholder="All years" options={opts(years)} value={f.year} onChange={set('year')} />
        </div>
      </Card>
      {shown.length === 0 ? (
        <EmptyState icon={FilterX} title="No questions match your filters" description="Try removing a filter or searching with different words." action={<Button variant="secondary" onClick={() => { setF({ q: '', exam: '', subject: '', year: '' }); setPage(1); }}>Clear filters</Button>} />
      ) : (
        <div className="space-y-3">
          {shown.map((x) => (
            <Card key={x.id} className="!p-0">
              <button className="flex w-full items-start justify-between gap-4 p-5 text-left" onClick={() => setOpen(open === x.id ? null : x.id)} aria-expanded={open === x.id}>
                <div>
                  <div className="mb-2 flex flex-wrap gap-1.5"><Badge tone="brand">{x.exam} {x.year}</Badge><Badge>{x.subject}</Badge><Badge>{x.topic}</Badge><StatusBadge status={x.difficulty} /></div>
                  <p className="font-medium text-navy">{x.text}</p>
                </div>
                <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-ink-muted transition-transform ${open === x.id ? 'rotate-180' : ''}`} />
              </button>
              {open === x.id && (
                <div className="border-t border-line bg-surface-soft p-5">
                  <QuestionImage src={x.image} imageId={x.imageId} />
                  <ul className="space-y-2">{x.options.map((o, i) => <li key={o} className={`rounded-md border px-3 py-2 text-sm ${i === x.answer ? 'border-success bg-green-50 font-semibold' : 'border-line bg-white'}`}>{'ABCD'[i]}. {o}{i === x.answer && ' ✓'}</li>)}</ul>
                  <p className="mt-3 text-sm text-ink-muted"><strong className="text-navy">Explanation:</strong> {x.explanation}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
      {list.length > PAGE && <div className="mt-6"><Pagination page={page} totalPages={pages} onChange={setPage} /></div>}
    </div>
  );
}
