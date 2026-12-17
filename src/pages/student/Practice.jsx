import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Zap } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Select from '../../components/forms/Select';
import Button from '../../components/common/Button';
import useSubjects from '../../hooks/useSubjects';
import useQuestionBank from '../../hooks/useQuestionBank';
import useExaminations from '../../hooks/useExaminations';
import { cn } from '../../utils/cn';

export default function Practice() {
  const navigate = useNavigate();
  const { items: subjects } = useSubjects();
const { items: questionBank } = useQuestionBank();
const { items: examinations } = useExaminations();
  const [exam, setExam] = useState('JAMB');
  const [picked, setPicked] = useState(['Mathematics']);
 const [minutes, setMinutes] = useState('15');
const [year, setYear] = useState('all');

const availableYears = [...new Set(
  questionBank
    .filter((x) => x.exam === exam && picked.includes(x.subject) && x.year)
    .map((x) => String(x.year))
)].sort((a, b) => Number(b) - Number(a));
  const toggle = (s) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
const available = questionBank.filter(
  (x) =>
    x.exam === exam &&
    picked.includes(x.subject) &&
    (year === 'all' ||
      year === 'random' ||
      String(x.year) === year)
).length;
const start = () => {
  const selectedExam = examinations.find((x) => x.code === exam);
  const examName = selectedExam?.name || exam;

  navigate(
    `/cbt/practice?exam=${exam}&title=${encodeURIComponent(`${examName} Practice`)}&subjects=${picked.join(',')}&minutes=${minutes}&year=${year}`
  );
};
  return (
    <div className="container-page">
      <PageHeader title="Practice" subtitle="Build a custom practice session. Show answers as you go." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h4>1. Choose subjects</h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {subjects.map((s) => (
              <button key={s.name} onClick={() => toggle(s.name)} aria-pressed={picked.includes(s.name)}
                className={cn('min-h-[64px] rounded-lg border-2 p-4 text-left transition-colors', picked.includes(s.name) ? 'border-brand bg-brand-light' : 'border-line hover:bg-surface-soft')}>
                <p className="font-semibold text-navy">{s.name}</p><p className="text-xs text-ink-muted">{s.topics.slice(0, 3).join(' • ')}</p>
              </button>
            ))}
          </div>
          <h4 className="mt-6">2. Session settings</h4>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
         <Select
  label="Examination"
  value={exam}
  onChange={(e) => setExam(e.target.value)}
  options={examinations.map((x) => ({
    value: x.code,
    label: x.name,
  }))}
/>
<Select
  label="Question year"
  value={year}
  onChange={(e) => setYear(e.target.value)}
  options={[
    { value: 'all', label: 'All years' },
    { value: 'random', label: 'Random years' },
    ...availableYears.map((y) => ({
      value: y,
      label: y,
    })),
  ]}
/>
            <Select label="Time limit" value={minutes} onChange={(e) => setMinutes(e.target.value)} options={[['10', '10 minutes'], ['15', '15 minutes'], ['30', '30 minutes'], ['60', '60 minutes']].map(([v, l]) => ({ value: v, label: l }))} />
          </div>
        </Card>
        <Card className="h-fit">
          <Zap className="h-7 w-7 text-brand" /><h4 className="mt-2">Session summary</h4>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ink-muted">Exam</dt>
            <dd className="font-semibold">{exam}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Subjects</dt><dd className="font-semibold">{picked.length}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Questions (sample)</dt><dd className="font-semibold">{available}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Time</dt><dd className="font-semibold">{minutes} min</dd></div>
          </dl>
          <Button className="mt-5 w-full" size="lg" disabled={picked.length === 0} onClick={start}><Play className="h-4 w-4" />Start practice</Button>
          {picked.length === 0 && <p className="mt-2 text-xs text-danger">Select at least one subject.</p>}
        </Card>
      </div>
    </div>
  );
}
