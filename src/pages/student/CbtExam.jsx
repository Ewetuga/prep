import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Clock, Flag, ChevronLeft, ChevronRight, Send, CheckCircle2, XCircle, RotateCcw, Menu, X, Eye } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ProgressBar from '../../components/common/ProgressBar';
import QuestionImage from '../../components/common/QuestionImage';
import EmptyState from '../../components/common/EmptyState';
import Logo from '../../components/common/Logo';
import useQuestionBank from '../../hooks/useQuestionBank';
import { formatTime } from '../../utils/validators';
import { useAttempts } from '../../context/AttemptContext';
import { cn } from '../../utils/cn';

const L = ['A', 'B', 'C', 'D'];

function ResultView({ result, onRetake }) {
  const [showReview, setShowReview] = useState(false);
  const pct = Math.round((result.correct / result.total) * 100);
  const tone = pct >= 70 ? 'success' : pct >= 50 ? 'warning' : 'danger';
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Card className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">{result.title}</p>
        <h2 className="mt-2">Examination submitted</h2>
        <div className="mx-auto my-6 flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 border-brand-light bg-white">
          <span className="text-4xl font-extrabold text-navy">{pct}%</span><span className="text-xs text-ink-muted">{result.correct}/{result.total} correct</span>
        </div>
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-3 text-sm">
          <div className="rounded-md bg-green-50 p-3"><p className="text-xl font-bold text-success">{result.correct}</p>Correct</div>
          <div className="rounded-md bg-red-50 p-3"><p className="text-xl font-bold text-danger">{result.wrong}</p>Wrong</div>
          <div className="rounded-md bg-slate-100 p-3"><p className="text-xl font-bold text-ink">{result.skipped}</p>Skipped</div>
        </div>
        <p className="mt-4 text-sm text-ink-muted">Time used: {formatTime(result.secondsUsed)}</p>
      </Card>
      <Card className="mt-5">
        <h4 className="mb-4">Score by subject</h4>
   <div className="space-y-5">
  {result.bySubject.map((s) => (
    <div key={s.subject}>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold">{s.subject}</span>
        <span className="font-bold text-navy">{s.percentage}%</span>
      </div>

      <ProgressBar value={s.percentage} tone={tone} />

      <div className="mt-2 grid grid-cols-4 gap-2 text-center text-xs">
        <div className="rounded-md bg-slate-100 p-2">
          <p className="font-bold">{s.total}</p>
          Total
        </div>
        <div className="rounded-md bg-green-50 p-2">
          <p className="font-bold text-success">{s.correct}</p>
          Correct
        </div>
        <div className="rounded-md bg-red-50 p-2">
          <p className="font-bold text-danger">{s.wrong}</p>
          Wrong
        </div>
        <div className="rounded-md bg-slate-100 p-2">
          <p className="font-bold">{s.skipped}</p>
          Skipped
        </div>
      </div>
    </div>
  ))}
</div>
      </Card>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => setShowReview((v) => !v)} variant="secondary"><Eye className="h-4 w-4" />{showReview ? 'Hide' : 'Review'} answers</Button>
        <Button onClick={onRetake} variant="secondary"><RotateCcw className="h-4 w-4" />Retake</Button>
        <Button as={Link} to="/dashboard/results">View all results</Button>
        <Button as={Link} to="/dashboard" variant="ghost">Back to dashboard</Button>
      </div>
      {showReview && (
        <div className="mt-6 space-y-4">
          {result.items.map((it, i) => (
            <Card key={it.q.id}>
              <div className="flex items-start gap-3">
                {it.selected === it.q.answer ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-ink-muted">Q{i + 1} • {it.q.subject} • {it.q.topic}</p>
                  <p className="font-medium text-navy">{it.q.text}</p>
                  <QuestionImage src={it.q.image} imageId={it.q.imageId}  />
                  <p className="mt-2 text-sm">Your answer: <strong>{it.selected == null ? 'Not answered' : `${L[it.selected]}. ${it.q.options[it.selected]}`}</strong></p>
                  <p className="text-sm">Correct answer: <strong className="text-success">{L[it.q.answer]}. {it.q.options[it.q.answer]}</strong></p>
                  <p className="mt-2 rounded-md bg-surface-soft p-3 text-sm text-ink-muted">{it.q.explanation}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CbtExam() {
  const { items: questionBank } = useQuestionBank();
  const { mode } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { addAttempt } = useAttempts();
  const title = params.get('title') || (mode === 'mock' ? 'Mock Examination' : 'Practice Session');
  const exam = params.get('exam') || 'JAMB';
 const requestedSubjects = [
  ...new Set(
    (params.get('subjects') || 'English,Mathematics')
      .split(',')
      .map((subject) => subject.trim())
      .filter(Boolean)
  ),
];

const validExamSubjects = [
  ...new Set(
    questionBank
      .filter((question) => question.exam === exam)
      .map((question) => question.subject)
  ),
];

const subjectList = requestedSubjects.filter((subject) =>
  validExamSubjects.includes(subject)
);
const validatedSubjects =
  mode === 'mock' && exam === 'JAMB'
    ? subjectList.includes('English')
      ? subjectList.filter((subject) => subject !== 'English').length === 3
        ? subjectList
        : []
      : []
    : subjectList;
const minutes =
  mode === 'mock'
    ? exam === 'JAMB'
      ? 120
      : 90
    : Number(params.get('minutes')) || 20;
const count =
  mode === 'mock'
    ? exam === 'JAMB'
      ? 180
      : subjectList.length * 40
    : Number(params.get('count')) || 0;
const year = params.get('year') || 'all';
const questions = useMemo(() => {
  const isJamb = exam === 'JAMB';

  const requiredPerSubject = (subject) => {
    if (!isJamb) return 40;
    return subject === 'English' ? 60 : 40;
  };

  const selectedQuestions = validatedSubjects.flatMap((subject) => {
    const subjectQuestions = questionBank.filter(
      (question) =>
        question.exam === exam &&
        question.subject === subject &&
        (year === 'all' ||
          year === 'random' ||
          String(question.year) === year)
    );

    const shuffled = [...subjectQuestions].sort(
      () => Math.random() - 0.5
    );

    return shuffled.slice(0, requiredPerSubject(subject));
  });

  return [...selectedQuestions].sort(
    () => Math.random() - 0.5
  );
}, [questionBank, exam, validatedSubjects.join(','), year]);

  const [runKey, setRunKey] = useState(0);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [revealed, setRevealed] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const submitted = useRef(false);

  const submit = () => {
    if (submitted.current) return;
    submitted.current = true;
    const items = questions.map((q) => ({ q, selected: answers[q.id] ?? null }));
    const correct = items.filter((i) => i.selected === i.q.answer).length;
    const skipped = items.filter((i) => i.selected == null).length;
const bySubject = subjectList.map((s) => {
  const subjectItems = items.filter((i) => i.q.subject === s);

  const correct = subjectItems.filter(
    (i) => i.selected === i.q.answer
  ).length;

  const skipped = subjectItems.filter(
    (i) => i.selected == null
  ).length;

  const wrong = subjectItems.length - correct - skipped;

  return {
    subject: s,
    total: subjectItems.length,
    correct,
    wrong,
    skipped,
    percentage: subjectItems.length
      ? Math.round((correct / subjectItems.length) * 100)
      : 0,
  };
}).filter((s) => s.total > 0);
const wrong = items.length - correct - skipped;

const byTopic = Object.values(
  items.reduce((groups, item) => {
    const subject = item.q.subject || 'General';
    const topic = item.q.topic || 'Uncategorised';
    const key = `${subject}::${topic}`;

    if (!groups[key]) {
      groups[key] = {
        subject,
        topic,
        total: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
      };
    }

    groups[key].total += 1;

    if (item.selected == null) {
      groups[key].skipped += 1;
    } else if (item.selected === item.q.answer) {
      groups[key].correct += 1;
    } else {
      groups[key].wrong += 1;
    }

    return groups;
  }, {})
).map((topic) => ({
  ...topic,
  percentage: Math.round(
    (topic.correct / topic.total) * 100
  ),
}));

const res = {
  title,
  exam,
  total: items.length,
  correct,
  wrong,
  skipped,
  secondsUsed: minutes * 60 - secondsLeft,
  bySubject,
  byTopic,
  items,
};
    addAttempt({
  id: `a${Date.now()}`,
  title,
  exam,
  date: new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }),
  completedAt: new Date().toISOString(),
  score: Math.round((correct / items.length) * 100),
  total: items.length,
  correct,
  wrong,
  skipped,
  minutes: Math.max(1, Math.round(res.secondsUsed / 60)),
  bySubject,
  byTopic,
});
    setResult(res);
  };

  useEffect(() => {
    if (result || questions.length === 0) return undefined;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [result, questions.length, runKey]);

  useEffect(() => { if (secondsLeft <= 0 && !result && questions.length) submit(); /* eslint-disable-next-line */ }, [secondsLeft]);

  const retake = () => {
    submitted.current = false; setResult(null); setAnswers({}); setFlagged({}); setRevealed({});
    setCurrent(0); setSecondsLeft(minutes * 60); setRunKey((k) => k + 1);
  };

if (mode === 'mock' && validatedSubjects.length === 0) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <EmptyState
        title="Invalid examination selection"
        description="Your selected subjects do not match the requirements for this examination. Please return and select your subjects again."
        action={
          <Button as={Link} to="/dashboard/mock-exams">
            Back to mock examinations
          </Button>
        }
      />
    </div>
  );
}

if (questions.length === 0) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <EmptyState
        title="No questions available"
        description="There are no questions for this examination selection yet."
        action={
          <Button as={Link} to="/dashboard/mock-exams">
            Back to mock examinations
          </Button>
        }
      />
    </div>
  );
}
  if (result) return <div className="min-h-screen bg-surface-soft"><div className="border-b border-line bg-white px-4 py-3"><Logo to="/dashboard" /></div><ResultView result={result} onRetake={retake} /></div>;

  const q = questions[current];
  const answeredCount = Object.keys(answers).length;
  const sel = answers[q.id];
  const low = secondsLeft <= 300;
  const unanswered = questions.length - answeredCount;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  const Palette = (
    <div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
        {questions.map((x, i) => (
          <button key={x.id} onClick={() => { setCurrent(i); setPaletteOpen(false); }} aria-label={`Go to question ${i + 1}`}
            className={cn('relative flex h-11 items-center justify-center rounded-md border text-sm font-semibold transition-colors',
              i === current ? 'border-navy bg-navy text-white' : answers[x.id] != null ? 'border-success bg-green-50 text-success' : 'border-line bg-white text-ink hover:bg-surface-blue')}>
            {i + 1}{flagged[x.id] && <Flag className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-warning text-warning" />}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
        <p className="flex items-center gap-2"><span className="h-3 w-3 rounded border border-success bg-green-50" />Answered ({answeredCount})</p>
        <p className="flex items-center gap-2"><span className="h-3 w-3 rounded border border-line bg-white" />Unanswered ({unanswered})</p>
        <p className="flex items-center gap-2"><Flag className="h-3 w-3 fill-warning text-warning" />Marked for review ({flaggedCount})</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-surface-soft">
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="min-w-0"><p className="truncate text-sm font-bold text-navy">{title}</p><p className="text-xs text-ink-muted">{exam} • {mode === 'mock' ? 'Mock examination' : 'Practice'}</p></div>
          <div className={cn('flex items-center gap-2 rounded-md px-3 py-2 text-base font-bold tabular-nums', low ? 'bg-danger text-white' : 'bg-navy text-white')} aria-live="off"><Clock className="h-5 w-5" />{formatTime(Math.max(0, secondsLeft))}</div>
          <Button size="sm" onClick={() => setConfirm(true)} className="hidden sm:inline-flex"><Send className="h-4 w-4" />Submit</Button>
          <button onClick={() => setPaletteOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-md border border-line lg:hidden" aria-label="Open question palette"><Menu className="h-5 w-5" /></button>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-3">
          <div className="mb-1 flex justify-between text-xs text-ink-muted"><span>Question {current + 1} of {questions.length}</span><span>{answeredCount} answered</span></div>
          <ProgressBar value={(answeredCount / questions.length) * 100} />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-5 px-4 py-5 lg:grid-cols-[1fr_300px]">
        <main>
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {subjectList.map((s) => { const idx = questions.findIndex((x) => x.subject === s); if (idx < 0) return null;
              return <button key={s} onClick={() => setCurrent(idx)} className={cn('min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold', q.subject === s ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink hover:bg-surface-blue')}>{s}</button>; })}
          </div>
          <Card className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">{q.subject} • {q.topic}</p>
              <button onClick={() => setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))}
                className={cn('flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 text-sm font-medium', flagged[q.id] ? 'border-warning bg-amber-50 text-amber-700' : 'border-line text-ink-muted hover:bg-surface-soft')}>
                <Flag className={cn('h-4 w-4', flagged[q.id] && 'fill-warning')} />{flagged[q.id] ? 'Marked' : 'Mark for review'}
              </button>
            </div>
            <h3 className="mt-3 text-lg leading-relaxed sm:text-xl"><span className="text-ink-muted">{current + 1}. </span>{q.text}</h3>
            <QuestionImage src={q.image} imageId={q.imageId} />
            <div className="mt-5 space-y-3" role="radiogroup" aria-label="Answer options">
              {q.options.map((o, i) => {
                const chosen = sel === i;
                const showRes = mode === 'practice' && revealed[q.id];
                return (
                  <button key={i} role="radio" aria-checked={chosen} onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                    className={cn('flex min-h-[52px] w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-left transition-colors',
                      showRes && i === q.answer ? 'border-success bg-green-50' : showRes && chosen ? 'border-danger bg-red-50' : chosen ? 'border-brand bg-brand-light' : 'border-line bg-white hover:border-brand/50 hover:bg-surface-soft')}>
                    <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold', chosen ? 'bg-brand text-white' : 'bg-surface-blue text-brand')}>{L[i]}</span>
                    <span className="text-base">{o}</span>
                  </button>
                );
              })}
            </div>
            {mode === 'practice' && (
              <div className="mt-4">
                <Button variant="ghost" size="sm" onClick={() => setRevealed((r) => ({ ...r, [q.id]: !r[q.id] }))}><Eye className="h-4 w-4" />{revealed[q.id] ? 'Hide' : 'Show'} answer & explanation</Button>
                {revealed[q.id] && <p className="mt-2 rounded-md bg-surface-soft p-3 text-sm"><strong>Answer: {L[q.answer]}.</strong> {q.explanation}</p>}
              </div>
            )}
          </Card>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}><ChevronLeft className="h-4 w-4" />Previous</Button>
            <Button variant="navy" className="sm:hidden" onClick={() => setConfirm(true)}><Send className="h-4 w-4" />Submit</Button>
            <Button disabled={current === questions.length - 1} onClick={() => setCurrent((c) => c + 1)}>Next<ChevronRight className="h-4 w-4" /></Button>
          </div>
        </main>
        <aside className="hidden lg:block"><Card className="sticky top-32"><h4 className="mb-3">Question palette</h4>{Palette}<Button className="mt-5 w-full" onClick={() => setConfirm(true)}><Send className="h-4 w-4" />Submit examination</Button></Card></aside>
      </div>

      {paletteOpen && (
        <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-navy/60" onClick={() => setPaletteOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-xl bg-white p-5">
            <div className="mb-3 flex items-center justify-between"><h4>Question palette</h4><button onClick={() => setPaletteOpen(false)} className="flex h-10 w-10 items-center justify-center" aria-label="Close"><X className="h-5 w-5" /></button></div>{Palette}
          </div>
        </div>
      )}
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={submit} title="Submit examination?" confirmLabel="Submit now"
        message={`You have answered ${answeredCount} of ${questions.length} questions${unanswered ? ` (${unanswered} unanswered)` : ''}${flaggedCount ? ` and ${flaggedCount} marked for review` : ''}. You cannot change answers after submitting.`} />
    </div>
  );
}
