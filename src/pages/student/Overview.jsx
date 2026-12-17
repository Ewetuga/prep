import { Link } from 'react-router-dom';
import { CheckCircle2, Target, Timer, Flame, ArrowRight, Play, Clock } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import StatCard from '../../components/cards/StatCard';
import ChartCard from '../../components/common/ChartCard';
import ScoreChart from '../../components/dashboard/ScoreChart';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import { studentStats, subjectProgress, recentActivity, mockScores } from '../../data/mock';
import { useAuth } from '../../context/AuthContext';
export default function Overview() {
    const { updateUser } = useAuth();
  const dot = { success: 'bg-success', warning: 'bg-warning', brand: 'bg-brand' };
  return (
    <div className="container-page">
      <DemoBanner />
            {/* TEMPORARY SUBSCRIPTION FEATURE PREVIEW */}
      <Card className="mb-6 border border-brand">
        <h4>Subscription Feature Testing</h4>
        <p className="mt-1 text-sm text-ink-muted">
          Temporarily switch between subscription features for testing.
          No payment will be processed.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            onClick={() =>
              updateUser({
                plan: 'monthly',
                previewPlan: true,
              })
            }
          >
            Preview Monthly
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              updateUser({
                plan: 'quarterly',
                previewPlan: true,
              })
            }
          >
            Preview Quarterly
          </Button>
        </div>
      </Card>
      <PageHeader title="Welcome back 👋" subtitle="Here is your preparation snapshot."
        actions={<><Button as={Link} to="/dashboard/practice" variant="secondary"><Play className="h-4 w-4" />Practise</Button><Button as={Link} to="/dashboard/mock-exams">Take a mock</Button></>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={CheckCircle2} label="Questions answered" value={studentStats.questionsAnswered} hint="This month" />
        <StatCard icon={Target} label="Average score" value={`${studentStats.avgScore}%`} hint="+6% vs last month" />
        <StatCard icon={Timer} label="Mocks taken" value={studentStats.mocksTaken} />
        <StatCard icon={Flame} label="Study streak" value={`${studentStats.streak} days`} />
      </div>

      <Card className="mt-6 flex flex-col gap-4 bg-navy text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge tone="brand" className="mb-2">Continue where you stopped</Badge>
          <h3 className="!text-white">JAMB UTME Full Mock 1</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-300"><Clock className="h-4 w-4" />English, Mathematics, Physics, Chemistry • 20 min</p>
        </div>
        <Button as={Link} to="/cbt/mock?exam=JAMB&title=JAMB%20UTME%20Full%20Mock%201&subjects=English,Mathematics,Physics,Chemistry&minutes=20" className="bg-white !text-navy hover:bg-slate-100">Start mock <ArrowRight className="h-4 w-4" /></Button>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><ChartCard title="Score progress" subtitle="Average mock/practice score per week"><ScoreChart data={mockScores} /></ChartCard></div>
        <Card>
          <h4>Recent activity</h4>
          <ul className="mt-4 space-y-4">
            {recentActivity.map((a) => (
              <li key={a.id} className="flex gap-3"><span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${dot[a.tone]}`} /><div><p className="text-sm font-medium text-navy">{a.text}</p><p className="text-xs text-ink-muted">{a.meta} • {a.when}</p></div></li>
            ))}
          </ul>
        </Card>
      </div>

      <h4 className="mb-3 mt-8">Your subjects</h4>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {subjectProgress.map((s) => (
          <Card key={s.subject}>
            <div className="flex items-center justify-between"><h4>{s.subject}</h4><span className="text-sm font-bold text-brand">{s.score}%</span></div>
            <ProgressBar value={(s.done / s.total) * 100} className="mt-3" />
            <p className="mt-2 text-xs text-ink-muted">{s.done} of {s.total} questions attempted</p>
            <Button as={Link} to={`/cbt/practice?exam=JAMB&title=${s.subject}%20Practice&subjects=${s.subject}&minutes=15`} variant="secondary" size="sm" className="mt-3 w-full">Practise {s.subject}</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
